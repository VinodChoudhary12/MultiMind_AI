import axiosInstance from "@/lib/axios";
import type {
  ApiResponse,
  GenerateAnswerData,
  GenerateAnswerRequest,
} from "@/types/ai";

const BASE_URL = "/ai";

export const aiService = {
  async generateAnswer(
    payload: GenerateAnswerRequest,
  ): Promise<ApiResponse<GenerateAnswerData>> {
    const { data } = await axiosInstance.post<ApiResponse<GenerateAnswerData>>(
      `${BASE_URL}/generate`,
      payload,
    );

    return data;
  },
};
