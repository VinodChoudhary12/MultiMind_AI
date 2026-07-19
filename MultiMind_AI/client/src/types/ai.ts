import type { AIProvider } from "@/constants/providers";

export interface GenerateAnswerRequest {
  prompt: string;
}

export interface ModelResponse {
  provider: AIProvider;
  success: boolean;
  answer?: string;
  error?: string;
}

export interface GenerateAnswerData {
  question: string;
  responses: ModelResponse[];
  finalAnswer: string;
}

export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
}
