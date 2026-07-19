import asyncHandler from "../utils/asyncHandler.js";

import ApiError from "../utils/ApiError.js";

import ApiResponse from "../utils/ApiResponse.js";

import selfConsistencyService from "../services/selfConsistency.service.js";

export const askQuestion = asyncHandler(async (req, res) => {

    const { prompt } = req.body;

    if (!prompt) {

        throw new ApiError(400, "Prompt is required");

    }

    const result = await selfConsistencyService(prompt);

    return res.status(200).json(

        new ApiResponse(

            200,

            result,

            "Answer generated successfully"

        )

    );

});