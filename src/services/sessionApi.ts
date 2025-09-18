import type { AxiosResponse } from 'axios';
import api from '../lib/api';
import type { Session, SessionApiResponse } from '../types/session';

export class SessionService {
  // 🔹 GET: list all sessions
  static async fetchSessions(): Promise<Session[]> {
    try {
      const response: AxiosResponse<SessionApiResponse> = await api.get('/sessions/list');
      
      if (response.data.success) {
        return response.data.data || [];
      }
      throw new Error(response.data.message || 'Failed to fetch sessions');
    } catch (error) {
      console.error('Error fetching sessions:', error);
      throw error;
    }
  }

  // 🔹 POST: create a session
  static async createSession(sessionData: Partial<Session>): Promise<Session> {
    try {
      const response: AxiosResponse<{ data: Session }> = await api.post(
        '/sessions/create', 
        sessionData
      );
      return response.data.data;
    } catch (error) {
      console.error('Error creating session:', error);
      throw error;
    }
  }

  // 🔹 PUT: update a session
  static async updateSession(sessionId: string, updates: Partial<Session>): Promise<Session> {
    try {
      const response: AxiosResponse<{ data: Session }> = await api.put(
        `/sessions/${sessionId}`,
        updates
      );
      return response.data.data;
    } catch (error) {
      console.error('Error updating session:', error);
      throw error;
    }
  }

  // 🔹 DELETE: cancel a session
  static async cancelSession(sessionId: string): Promise<boolean> {
    try {
      const response: AxiosResponse<{ success: boolean }> = await api.delete(
        `/sessions/${sessionId}`
      );
      return response.data.success;
    } catch (error) {
      console.error('Error cancelling session:', error);
      throw error;
    }
  }
}