export interface ChargeProfile {
  id: number;
  highValue: number;
  lowValue: number;
  maxAmount: number;
  minAmount: number;
  value: number;
  chargeCode: string;
  chargeName: string;
  chargeDescription: string;
  chargeType: "FIXED" | "PERCENTAGE" | "RANGE" | string;
  currency: string;
  status: "ACTIVE" | "INACTIVE";
  createdDate: string;
}

export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
  errorCode: string | null;
}

export type ChargeProfileResponse = ApiEnvelope<ChargeProfile[]>;
