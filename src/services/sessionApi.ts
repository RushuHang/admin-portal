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

static async fetchAllSessions(size = 500): Promise<Session[]> {
  try {
    let allSessions: Session[] = [];
    let page = 0;
    let hasMore = true;

    while (hasMore) {
      const response: AxiosResponse<SessionApiResponse> = await sessionApi.get("/sessions", {
        params: { page, size },
      });

      if (response.data.success) {
        const data = response.data.data || [];
        allSessions = [...allSessions, ...data];
        hasMore = data.length === size; // if full page, there might be more
        page++;
      } else {
        throw new Error(response.data.message || "Failed to fetch sessions");
      }
    }

    return allSessions;
  } catch (err) {
    console.error("Error fetching all sessions:", err);
    throw err;
  }
}

}
