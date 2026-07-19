import BaseProvider from "./base.provider.js";

const llamaProvider = new BaseProvider(

    process.env.LLAMA_MODEL || "meta-llama/llama-3.3-70b-instruct",
    [
        "meta-llama/llama-3.3-70b-instruct",
        "meta-llama/llama-3.1-8b-instruct",
    ]

);

export default llamaProvider;
