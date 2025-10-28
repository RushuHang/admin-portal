export interface Session {
  sessionId: string | number;
  sessionStatus: "PREPARED" | "RUNNING" | "CLOSED" | string;
  sessionStartDate: string;
  sessionEndDate: string;
}

export interface SessionApiResponse {
  success: boolean;
  message: string;
  data?: Session[]
  errorCode?: string | null;
}

export interface Transaction {
    transactionId: number;
    transactionDate: string;
    clientRequestUniqueId: string;
    creditBankAccountNumber: string;
    debitBankAccountNumber: string;
    currency: string;
    transactionAmount: number;
    feeAmount: number | null;
    customerRemarks: string | null;
    paymentStatus: 'PENDING' | 'SUCCESS' | 'FAILED';
    sessionId: string | null;
    paymentProcessor: string | null;
    payerMobileNumber: string | null;
    paymentInstrumentType: string | null;
    creditorBankName: string;
    creditorBankCode: string | number;
    debtorBankName: string;
    debtorBankCode: string | number;
    memberName: string | null;
    memberCode: string | null;
    categoryName: string | null;
    categoryCode: string | null;
}

export interface CalendarEvent {
  id: string;
  title: string;
  start:string | Date;
  end:string | Date;
  backgroundColor?: string;
  borderColor?: string;
  textColor?: string;
  extendedProps?: {
    sessionId: string;
    status: string;
  };
}

export interface TimeSlot {
  id: string;
  label: string;
  startHour: number;
  endHour: number;
}