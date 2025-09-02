export interface Bank {
  id: number;
  bankCode: string;
  bankName: string;
  commissionAccountNumber: string;
  defaultBranchCode: string;
  status: "ACTIVE" | "INACTIVE" | string;
  swiftCode: string;
  accountValidationPassword: string;
  accountValidationUrl: string;
  accountValidationUsername: string;
  paymentProcessor: string;
  accountPaymentEnabled: boolean;
  mobilePaymentEnabled: boolean;
}

export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
  errorCode: string | null;
}

export type BankResponse = ApiEnvelope<Bank[]>;
