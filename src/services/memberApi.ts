import api from "../lib/api";
import type { Member, MemberDetailResponse, MemberFilterValues, MemberResponse, MemberTransaction } from "../types/member";

export async function getMembers(): Promise<Member[]> {
  const res = await api.post<MemberResponse>("/smartpay/member", {});
  return res.data.data;
}

export async function getMemberFilter(filters: MemberFilterValues): Promise<Member[]> {
  const res = await api.post<MemberResponse>("/smartpay/member", filters);
  return res.data.data;
}

export async function getMemberByCode(
  memberCode: string
): Promise<MemberTransaction[]> {
  const res = await api.get<MemberDetailResponse>(`/smartpay/member/${memberCode}`);
  return res.data.data;
}