import api from "../lib/api";
import type { ChargeProfileResponse } from "../types/charge";
import type { FilterCharge } from "../types/FilterCharge";

// Get all charge profiles
export async function getChargeProfiles() {
  const res = await api.post<ChargeProfileResponse>("/smartpay/charge", {});
  return res.data;
}

// Get filtered charge profiles
export async function filterChargeProfiles(filters: FilterCharge) {
  const res = await api.post<ChargeProfileResponse>("/smartpay/charge", filters);
  return res.data;
}

// Get charge profile by chargeCode
export async function getChargeByCode(chargeCode: string) {
  const res = await api.get<ChargeProfileResponse>(`/smartpay/charge/${chargeCode}`);
  return res.data;
}
