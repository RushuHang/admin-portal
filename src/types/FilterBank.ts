export interface FilterBank {
  fromDate?: string;
  toDate?: string;
  id?: number;
  bankCode?: string;
  bankName?: string;
  commissionAccountNumber?: string;
  defaultBranchCode?: string;
  status?: "ACTIVE" | "INACTIVE";
  swiftCode?: string;
  accountValidationPassword?: string;
  accountValidationUrl?: string;
  accountValidationUsername?: string;
  paymentProcessor?: string;
  accountPaymentEnabled?: boolean | string;
  mobilePaymentEnabled?: boolean | string;
}
