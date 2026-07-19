import BaseProvider from "./base.provider.js";

const openAIProvider = new BaseProvider(

    process.env.OPENAI_MODEL || "openai/gpt-oss-20b:free",
    ["openai/gpt-oss-20b:free"]

);

export default openAIProvider;
