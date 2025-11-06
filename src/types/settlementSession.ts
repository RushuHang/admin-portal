export type Session = {
  sessionId: string;
  sessionStartDate: string;
  sessionEndDate: string;
  sessionStatus: "COMPLETED" | "PREPARED" | "ACTIVE" | string;
};
