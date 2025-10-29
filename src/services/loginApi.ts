import axios from "axios";
import type { loginPayload, loginSuccessResponse, loginFailedResponse } from "../types/login"; 

// Configure your base URL
const API_BASE_URL = import.meta.env.VITE_API_URL_AUTH;

/**
 * Logs a user in by sending username and password to the backend.
 * @param payload - username & password
 */
export const login = async (
  payload: loginPayload
): Promise<loginSuccessResponse> => {
  try {
    const response = await axios.post<loginSuccessResponse>(
      `${API_BASE_URL}/auth/login`,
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
    // Extract backend error if available
    const apiError: loginFailedResponse = error.response?.data || {
      success: false,
      message: error.message || "An unexpected error occurred",
      localDateTime: new Date().toISOString(),
    };
    throw apiError;
  }
};
