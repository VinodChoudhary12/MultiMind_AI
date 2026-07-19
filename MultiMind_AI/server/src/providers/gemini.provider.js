import BaseProvider from "./base.provider.js";

const geminiProvider = new BaseProvider(

    process.env.GEMINI_MODEL || "google/gemma-4-26b-a4b-it:free",
    [
        "google/gemma-4-26b-a4b-it:free",
        "google/gemma-4-31b-it:free",
        "google/gemini-2.5-flash-lite",
    ]

);

export default geminiProvider;
