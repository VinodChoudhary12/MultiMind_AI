import BaseProvider from "./base.provider.js";

const evaluatorProvider = new BaseProvider(

    process.env.EVALUATOR_MODEL || "openai/gpt-oss-20b:free",
    [
        "openai/gpt-oss-20b:free",
        "google/gemma-4-26b-a4b-it:free",
    ]

);

export default evaluatorProvider;
