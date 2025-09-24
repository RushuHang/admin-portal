import type { AxiosResponse } from "axios";
import sessionApi from "../lib/SessionApi";
import type { Session, SessionApiResponse } from "../types/session";

export class SessionService {
  // POST: list specific sessions by IDs
  static async fetchSessionsByIds(ids: string[]): Promise<Session[]> {
    try {
      const response: AxiosResponse<SessionApiResponse> = await sessionApi.post("/sessions/list", {
        sessionId: ids,
      });

      if (response.data.success) {
        return response.data.data || [];
      }
      throw new Error(response.data.message || "Failed to fetch sessions by IDs");
    } catch (err) {
      console.error("Error fetching sessions by IDs:", err);
      throw err;
    }
  }

  // GET: all active sessions
  static async fetchActiveSessions(): Promise<Session[]> {
    try {
      const response: AxiosResponse<SessionApiResponse> = await sessionApi.get("/sessions",
        // {params: { page, size },}
      );
      if (response.data.success) {
        return response.data.data || [];
      }
      throw new Error(response.data.message || "Failed to fetch active sessions");
    } catch (err) {
      console.error("Error fetching active sessions:", err);
      throw err;
    }
  }

  // GET: paginated sessions
  static async fetchSessionsPaginated(page = 0, size = 1000): Promise<Session[]> {
    try {
      const response: AxiosResponse<SessionApiResponse> = await sessionApi.get("/sessions", {
        params: { page, size },
      });
      if (response.data.success) {
        return response.data.data || [];
      }
      throw new Error(response.data.message || "Failed to fetch paginated sessions");
    } catch (err) {
      console.error("Error fetching paginated sessions:", err);
      throw err;
    }
  }
}
