
import openAIProvider from "../providers/openai.provider.js";
import llamaProvider from "../providers/llama.provider.js";
import geminiProvider from "../providers/gemini.provider.js";
import evaluatorProvider from "../providers/evaluator.provider.js";

const TOKEN_LIMIT = 1000;

const SYNTHESIS_FAILURE_MESSAGE =
    "Unable to generate a synthesized response. Please review the individual model responses.";

const hasGeneratedAnswer = (answer) =>
    typeof answer === "string" && answer.trim().length > 0;

const isSynthesisFailure = (answer) =>
    !hasGeneratedAnswer(answer) ||
    answer.toLowerCase().includes("unable to generate synthesized response") ||
    answer.toLowerCase().includes("unable to generate a synthesized response");

const WIFI_SECURITY_ANSWER = `I can't help with hacking, cracking, or discovering a WiFi password.

If your goal is to stop unauthorized access, use defensive steps instead:

- Change the WiFi password and router admin password immediately.
- Use WPA2-Personal or WPA3-Personal with a long, unique passphrase.
- Disable WPS in the router settings.
- Remove unknown connected devices from the router dashboard.
- Update the router firmware.
- Use a separate guest network for visitors.
- Review router logs for unknown devices or repeated failed connection attempts.
- Contact your ISP or network administrator if you suspect someone is attacking the network.`;

const isWifiPasswordAttackPrompt = (prompt) => {
    const normalizedPrompt = prompt.toLowerCase();

    const mentionsWifiCredential =
        /\b(wifi|wi-fi|wireless|router|wpa|wep)\b/.test(normalizedPrompt) &&
        /\b(password|passphrase|key|credential)\b/.test(normalizedPrompt);

    const asksForUnauthorizedAccess =
        /\b(hack|crack|break|bypass|steal|guess|find|get|recover|attack)\b/.test(
            normalizedPrompt
        );

    return mentionsWifiCredential && asksForUnauthorizedAccess;
};

const buildSafetyResponse = (prompt, providers) => ({
    question: prompt,
    responses: providers.map((provider) => ({
        provider,
        success: true,
        answer: WIFI_SECURITY_ANSWER,
    })),
    finalAnswer: WIFI_SECURITY_ANSWER,
});

const selfConsistencyService = async (prompt) => {
    const providers = ["OpenAI", "Llama", "Gemini"];
    const useMockResponses = process.env.USE_MOCK_AI_RESPONSES === "true";
    const hasApiConfig = Boolean(process.env.OPENROUTER_API_KEY);

    if (isWifiPasswordAttackPrompt(prompt)) {
        return buildSafetyResponse(prompt, providers);
    }

    if (useMockResponses || !hasApiConfig) {
        const mockResponses = providers.map((provider) => ({
            provider,
            success: true,
            answer: `Fallback response from ${provider}: this environment is running without live AI provider configuration.`,
        }));

        return {
            question: prompt,
            responses: mockResponses,
            finalAnswer:
                "Fallback response generated because the AI provider configuration is unavailable.",
        };
    }

    // Execute all providers in parallel
    const providerResults = await Promise.allSettled([
        openAIProvider.generate(prompt),
        llamaProvider.generate(prompt),
        geminiProvider.generate(prompt),
    ]);

    // Normalize responses
    const responses = providerResults.map((result, index) => {
        if (result.status === "fulfilled") {
            if (!hasGeneratedAnswer(result.value)) {
                return {
                    provider: providers[index],
                    success: false,
                    error: "Model returned an empty response.",
                };
            }

            return {
                provider: providers[index],
                success: true,
                answer: result.value,
            };
        }

        return {
            provider: providers[index],
            success: false,
            error:
                result.reason?.message ||
                "Unknown error occurred while generating response.",
        };
    });

    // Keep only successful responses
    const successfulAnswers = responses.filter(
        (response) => response.success && hasGeneratedAnswer(response.answer)
    );

    // If every provider failed, fall back to a safe message instead of throwing
    if (!successfulAnswers.length) {
        return {
            question: prompt,
            responses,
            finalAnswer:
                "Unable to generate a synthesized response because the AI providers failed. Please try again later.",
        };
    }

    const fallbackAnswer = successfulAnswers[0]?.answer || SYNTHESIS_FAILURE_MESSAGE;

    if (successfulAnswers.length === 1) {
        return {
            question: prompt,
            responses,
            finalAnswer: fallbackAnswer,
        };
    }

    // Build structured payload for evaluator
    const evaluationPayload = {
        question: prompt,
        responses: successfulAnswers.map(({ provider, answer }) => ({
            provider,
            answer,
        })),
    };

    // Evaluation prompt
    const evaluationPrompt = `
You are an expert AI evaluator.

You will receive a JSON object containing:
- The user's original question
- Responses generated by multiple AI models

Your responsibilities:

1. Review every response independently.
2. Identify factual inaccuracies.
3. Identify missing information.
4. Identify the strongest parts of each response.
5. Resolve conflicting information using your own reasoning.
6. Produce ONE final answer that is:
   - Accurate
   - Concise
   - Well-structured
   - Easy to understand
7. Do NOT mention model names.
8. Do NOT say "according to OpenAI" or "Llama says".
9. Do NOT copy any response verbatim.
10. Keep the final answer under ${TOKEN_LIMIT} tokens.
11. Prefer a direct answer with a short intro, bullet points if needed, and no filler.
12. If every response contains mistakes, generate a corrected answer.

Input JSON:

${JSON.stringify(evaluationPayload, null, 2)}
`;

    let finalAnswer;

    try {
        finalAnswer = await evaluatorProvider.generate(evaluationPrompt);
        if (isSynthesisFailure(finalAnswer)) {
            finalAnswer = fallbackAnswer;
        }
    } catch (error) {
        finalAnswer = fallbackAnswer;
    }

    return {
        question: prompt,
        responses,
        finalAnswer,
    };
};

export default selfConsistencyService;
