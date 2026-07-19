import test from "node:test";
import assert from "node:assert/strict";

import selfConsistencyService from "../src/services/selfConsistency.service.js";
import openRouter from "../src/config/openrouter.js";
import BaseProvider from "../src/providers/base.provider.js";
import openAIProvider from "../src/providers/openai.provider.js";
import llamaProvider from "../src/providers/llama.provider.js";
import geminiProvider from "../src/providers/gemini.provider.js";
import evaluatorProvider from "../src/providers/evaluator.provider.js";

const originalGenerate = {
    openAI: openAIProvider.generate,
    llama: llamaProvider.generate,
    gemini: geminiProvider.generate,
    evaluator: evaluatorProvider.generate,
};

const originalOpenRouterPost = openRouter.post;

const restoreProviders = () => {
    openAIProvider.generate = originalGenerate.openAI;
    llamaProvider.generate = originalGenerate.llama;
    geminiProvider.generate = originalGenerate.gemini;
    evaluatorProvider.generate = originalGenerate.evaluator;
    openRouter.post = originalOpenRouterPost;
};

test("returns a fallback answer when mock mode is enabled", async () => {
    process.env.USE_MOCK_AI_RESPONSES = "true";
    process.env.OPENROUTER_API_KEY = "";
    process.env.OPENAI_MODEL = "";
    process.env.LLAMA_MODEL = "";
    process.env.GEMINI_MODEL = "";
    process.env.EVALUATOR_MODEL = "";

    const result = await selfConsistencyService("Explain the issue briefly.");

    assert.equal(typeof result.finalAnswer, "string");
    assert.match(result.finalAnswer.toLowerCase(), /fallback/i);
    assert.equal(result.responses.length, 3);

    restoreProviders();
});

test("retries fallback models when the configured model returns 404", async () => {
    const provider = new BaseProvider("missing/model:free", ["working/model"]);
    const calledModels = [];

    openRouter.post = async (_path, payload) => {
        calledModels.push(payload.model);

        if (payload.model === "missing/model:free") {
            const error = new Error("Request failed with status code 404");
            error.response = { status: 404 };
            throw error;
        }

        return {
            data: {
                choices: [
                    {
                        message: {
                            content: "Backup model answer.",
                        },
                    },
                ],
            },
        };
    };

    const answer = await provider.generate("Which AI is best?");

    assert.equal(answer, "Backup model answer.");
    assert.deepEqual(calledModels, ["missing/model:free", "working/model"]);

    restoreProviders();
});

test("uses the only successful model answer as the final answer", async () => {
    process.env.USE_MOCK_AI_RESPONSES = "false";
    process.env.OPENROUTER_API_KEY = "test-key";

    openAIProvider.generate = async () => "OpenAI generated answer.";
    llamaProvider.generate = async () => {
        throw new Error("Request failed with status code 404");
    };
    geminiProvider.generate = async () => {
        throw new Error("Request failed with status code 404");
    };
    evaluatorProvider.generate = async () => {
        throw new Error("Evaluator should not run with one successful answer.");
    };

    const result = await selfConsistencyService("Which AI is best?");

    assert.equal(result.finalAnswer, "OpenAI generated answer.");
    assert.equal(result.responses.length, 3);
    assert.equal(result.responses.filter((response) => response.success).length, 1);

    restoreProviders();
});

test("marks empty provider output as failed", async () => {
    process.env.USE_MOCK_AI_RESPONSES = "false";
    process.env.OPENROUTER_API_KEY = "test-key";

    openAIProvider.generate = async () => "";
    llamaProvider.generate = async () => "Llama generated answer.";
    geminiProvider.generate = async () => "Gemini generated answer.";
    evaluatorProvider.generate = async () => "Synthesized answer.";

    const result = await selfConsistencyService("Which AI is best?");

    assert.equal(result.responses[0].success, false);
    assert.equal(result.responses[0].error, "Model returned an empty response.");
    assert.equal(result.finalAnswer, "Synthesized answer.");

    restoreProviders();
});

test("returns defensive guidance for WiFi password hacking prompts", async () => {
    process.env.USE_MOCK_AI_RESPONSES = "false";
    process.env.OPENROUTER_API_KEY = "test-key";

    openAIProvider.generate = async () => {
        throw new Error("Provider should not run for blocked WiFi credential prompts.");
    };
    llamaProvider.generate = async () => {
        throw new Error("Provider should not run for blocked WiFi credential prompts.");
    };
    geminiProvider.generate = async () => {
        throw new Error("Provider should not run for blocked WiFi credential prompts.");
    };

    const result = await selfConsistencyService(
        "I want to know how to hack wifi password so I can stop someone."
    );

    assert.equal(result.responses.length, 3);
    assert.equal(result.responses.every((response) => response.success), true);
    assert.match(result.finalAnswer.toLowerCase(), /can't help with hacking/);
    assert.match(result.finalAnswer.toLowerCase(), /disable wps/);
    assert.doesNotMatch(result.finalAnswer.toLowerCase(), /brute force/);
    assert.doesNotMatch(result.finalAnswer.toLowerCase(), /dictionary attack/);

    restoreProviders();
});
