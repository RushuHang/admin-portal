import axios from "axios";
import type {userVerifyPayload,userVerifySuccessResponse,userVerifyFailedResponse} from "../types/userVerify";

const API_BASE_URL = import.meta.env.VITE_API_URL_AUTH;


export const userVerify = async(payload:userVerifyPayload): Promise<userVerifySuccessResponse> =>{
  try {
    const response = await axios.post<userVerifySuccessResponse>(
      `${API_BASE_URL}/auth/verify`,
      payload,
      {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      }
    );
    return response.data;
} catch (error: any) {
    const apiError: userVerifyFailedResponse = error.response?.data || {
      success: false,
      message: error.message || "An unexpected error occurred",
      localDateTime: new Date().toISOString(),
    };
    throw apiError;
  }
}