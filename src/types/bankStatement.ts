export interface FilterBankStatement{
    fromDate?: string;
    toDate?: string;
    accountNumber: number | string;
    bank: string;
}

export interface BankStatement{
    id:string;
    transactionId: number;
    date:string;
    desc1: string;
    desc2: string;
    desc3: string;
    mode: "DEBIT" | "CREDIT";
}