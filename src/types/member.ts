export interface Member {
  created: string;
  accountValidationEnabled: boolean;
  allowedPaymentCategory: string;
  allowedPaymentTypes: string;
  chargeCategory: string;
  fundTransferEnabled: boolean;
  isDebitBypass: boolean;
  memberAddress: string;
  memberCode: string;
  memberContactNumber: string | number;
  memberName: string;
  status: "ACTIVE" | "INACTIVE" ;
  twoStepPaymentEnabled: boolean;
  isAccountPaymentEnabled: boolean;
  isMobilePaymentEnabled: boolean;
  maskValidationResponse: string;
  isTechnicalMember: boolean | null;
}

export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
  errorCode: string | null;
}

export type MemberResponse = ApiEnvelope<Member[]>;

//Filter Member
// export type MemberFilterValues = Partial<{
//   memberName: string;
//   memberCode: string;
//   status: "ACTIVE" | "INACTIVE" | "";
//   accountPaymentEnabled: boolean | "";
//   mobilePaymentEnabled: boolean | "";
// }>;
export type MemberFilterValues = {
  memberName?: string;
  memberCode?: string;
  status?: "" | "ACTIVE" | "INACTIVE";
  chargeCategory?: string;
  allowedPaymentTypes?: string;
};


//Member View Transaction
export interface MemberTransaction {
  transactionId: number;
    transactionDate: string;
    clientRequestUniqueId: string;
    creditBankAccountNumber: string;
    debitBankAccountNumber: string;
    currency: string;
    transactionAmount: number;
    feeAmount: number | null;
    customerRemarks: string | null;
    paymentStatus: "PENDING" | "SUCCESS" | "FAILED" | string;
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
    categoryCode: string | null
}

export type MemberDetailResponse = ApiEnvelope<MemberTransaction[]>;
