import type { AxiosResponse } from "axios";
import sessionApi from "../lib/SessionApi";
import type { Session, SessionApiResponse } from "../types/session";

export class SessionService {
  // GET: list all sessions
  static async fetchSessions(): Promise<Session[]> {
    try {
      const response: AxiosResponse<SessionApiResponse> = await sessionApi.get("/sessions/list");

      if (response.data.success) {
        return response.data.data || [];
      }
      throw new Error(response.data.message || "Failed to fetch sessions");
    } catch (error: any) {
      if (error.response) {
        console.error(" Backend error:", error.response.status, error.response.data);
      } else if (error.request) {
        console.error(" No response from backend:", error.request);
      } else {
        console.error(" Setup error:", error.message);
      }
      throw error;
    }
  }

  // GET: paginated sessions
  static async fetchSessionsPaginated(page = 0, size = 10): Promise<SessionApiResponse> {
    try {
      const response: AxiosResponse<SessionApiResponse> = await sessionApi.get("/sessions", {
        params: { page, size },
      });
      return response.data;
    } catch (error: any) {
      console.error(" Error fetching paginated sessions:", error);
      throw error;
    }
  }
}
