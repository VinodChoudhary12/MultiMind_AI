import openRouter from "../config/openrouter.js";

class BaseProvider {

    constructor(model, fallbackModels = []) {

        this.models = [...new Set([model, ...fallbackModels].filter(Boolean))];
        this.model = this.models[0];

    }

    async generate(prompt) {
        let lastError;

        for (const model of this.models) {
            try {
                if (process.env.DEBUG_AI === "true") {
                    console.log(`[AI DEBUG] model=${model} max_tokens=200`);
                }

                const response = await openRouter.post("/chat/completions", {
                    model,
                    max_tokens: 200,
                    messages: [
                        {
                            role: "system",
                            content:
                                "Do not provide instructions for hacking, credential theft, password cracking, unauthorized access, or evading security. If a user asks for those, refuse briefly and give defensive, legal security guidance only.",
                        },
                        {
                            role: "user",
                            content: prompt,
                        },
                    ],
                });

                this.model = model;

                const rawContent = response?.data?.choices?.[0]?.message?.content;
                const fallbackText = response?.data?.choices?.[0]?.text || "";

                return typeof rawContent === "string"
                    ? rawContent
                    : typeof fallbackText === "string"
                        ? fallbackText
                        : "";
            } catch (error) {
                lastError = error;

                if (error?.response?.status !== 404) {
                    throw error;
                }
            }
        }

        throw lastError;
    }

}

export default BaseProvider;
