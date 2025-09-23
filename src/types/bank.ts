export interface Bank {
  id: number;
  bankCode: string;
  bankName: string;
  commissionAccountNumber: string;
  defaultBranchCode: string;
  status: "ACTIVE" | "INACTIVE";
  swiftCode: string;
  accountValidationPassword: string;
  accountValidationUrl: string;
  accountValidationUsername: string;
  paymentProcessor: string;
  accountPaymentEnabled: boolean;
  mobilePaymentEnabled: boolean;
  accounts?: BankAccount[];
  narrations?: BankNarration[];
}

export interface BankAccount {
  id: number;
  bankId?:number;
  accountNumber: string;
  accountName: string;
  accountType: string;
  branchCode:string;
  currency: string;
  status: "ACTIVE" | "INACTIVE";
}

export interface BankNarration {
  id: number;
  bankId?: number;
  categoryCode: string;
  categoryName: string;
  transactionTypeCode: string;
  transactionTypeName: string;
  feeNarration: string;
  fundFlow: "SOURCE" | "DESTINATION";
  narrationOne: string;
  narrationTwo: string;
  narrationThree: string;
  narrationFour: string;
  narrationOneLength: number;
  narrationTwoLength: number;
  narrationThreeLength: number;
  narrationFourLength: number;
  status: "ACTIVE" | "INACTIVE";
}

export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
  errorCode: string | null;
}

export type BankResponse = ApiEnvelope<Bank[]>;
