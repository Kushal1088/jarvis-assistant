import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const api = {
  /**
   * Verify backend connection and database connectivity.
   */
  checkHealth: async () => {
    try {
      const response = await apiClient.get('/health');
      return response.data;
    } catch (error) {
      console.error("Health check api call failed:", error);
      throw error;
    }
  },

  /**
   * Get all past sessions.
   */
  getSessions: async () => {
    const response = await apiClient.get('/sessions');
    return response.data;
  },

  /**
   * Start a new chat session manually.
   */
  createSession: async (title = "New Chat") => {
    const response = await apiClient.post('/sessions', { title });
    return response.data;
  },

  /**
   * Retrieve all messages belonging to a session.
   */
  getSessionMessages: async (sessionId) => {
    const response = await apiClient.get(`/sessions/${sessionId}`);
    return response.data;
  },

  /**
   * Delete a chat session.
   */
  deleteSession: async (sessionId) => {
    const response = await apiClient.delete(`/sessions/${sessionId}`);
    return response.data;
  },

  /**
   * Post command text to execute.
   */
  sendCommand: async (command, sessionId = null) => {
    const response = await apiClient.post('/command', {
      command,
      session_id: sessionId
    });
    return response.data;
  }
};
