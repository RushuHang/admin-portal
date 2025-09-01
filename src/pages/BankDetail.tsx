import Pagination from "../components/Pagination";

interface Bank {
  Bank_Code: string;
  Bank_Name: string;
  Commission_Account_No: string;
  Default_Branch_Code: string;
  Status: "Active" | "Inactive";
  Swift_Code: string;
  Payment_Processor: string;
  Account_Payment_Enable: boolean;
  Mobile_Payment_Enable: boolean;
  Account_Validation_URL: string;
  Account_Validation_User: string;
  Account_Validation_Password: string;
}

const statusClasses: Record<string, string> = {
  Active: "bg-green-100 text-green-700",
  Inactive: "bg-red-100 text-red-700",
};

const bankData: Bank[] = [
  {
    Bank_Code: "B001",
    Bank_Name: "Everest Bank",
    Commission_Account_No: "123-456-789",
    Default_Branch_Code: "EB001",
    Status: "Active",
    Swift_Code: "EBENPKKA",
    Payment_Processor: "Visa",
    Account_Payment_Enable: true,
    Mobile_Payment_Enable: false,
    Account_Validation_URL: "https://api.everestbank.com/validate",
    Account_Validation_User: "user1",
    Account_Validation_Password: "pass1",
  },
  {
    Bank_Code: "B002",
    Bank_Name: "Nabil Bank",
    Commission_Account_No: "987-654-321",
    Default_Branch_Code: "NB002",
    Status: "Inactive",
    Swift_Code: "NABILPKA",
    Payment_Processor: "MasterCard",
    Account_Payment_Enable: true,
    Mobile_Payment_Enable: true,
    Account_Validation_URL: "https://api.nabilbank.com/validate",
    Account_Validation_User: "user2",
    Account_Validation_Password: "pass2",
  },

];

export default function BankDetail() {
  const yesNo = (val: boolean) => (val ? "Yes" : "No");

  return (
    <div className="p-6">
      <Pagination data={bankData} initialPageSize={5}>
        {(pagedBanks, startIdx) => (
          <div className="relative mt-5 max-h-[400px] overflow-y-auto">
            <table className="min-w-full border bg-white border-gray-200 shadow-sm rounded-lg border-separate border-spacing-0">
              <thead className="text-gray-700 uppercase text-sm whitespace-nowrap">
                <tr>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0 z-10 text-center w-[50px]">S.N.</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Bank Code</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Bank Name</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Commission Account No.</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Default Branch Code</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Status</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Swift Code</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Payment Processor</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Account Payment Enabled</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Mobile Payment Enabled</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Account Validation URL</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Account Validation User</th>
                  <th className="px-4 py-2 bg-gray-200 sticky top-0">Account Validation Password</th>
                  <th className="px-4 py-2 sticky right-0 top-0 bg-gray-200 z-40 w-[160px] min-w-[160px] shadow-[inset_8px_0_8px_-8px_rgba(0,0,0,0.1)]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm">
                {pagedBanks.map((bank, i) => (
                  <tr key={bank.Bank_Code} className="hover:bg-gray-50">
                    <td className="px-4 py-2 border-b border-gray-200 text-center">{startIdx + i + 1}</td>
                    <td className="px-4 py-2 border-b border-gray-200">{bank.Bank_Code}</td>
                    <td className="px-4 py-2 border-b border-gray-200 ">{bank.Bank_Name}</td>
                    <td className="px-4 py-2 border-b border-gray-200">{bank.Commission_Account_No}</td>
                    <td className="px-4 py-2 border-b border-gray-200">{bank.Default_Branch_Code}</td>
                    <td className="px-4 py-2 border-b border-gray-200">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClasses[bank.Status]}`}>
                        {bank.Status}
                      </span>
                    </td>
                    <td className="px-4 py-2 border-b border-gray-200">{bank.Swift_Code}</td>
                    <td className="px-4 py-2 border-b border-gray-200">{bank.Payment_Processor}</td>
                    <td className="px-4 py-2 border-b border-gray-200">{yesNo(bank.Account_Payment_Enable)}</td>
                    <td className="px-4 py-2 border-b border-gray-200">{yesNo(bank.Mobile_Payment_Enable)}</td>
                    <td className="px-4 py-2 border-b border-gray-200">{bank.Account_Validation_URL}</td>
                    <td className="px-4 py-2 border-b border-gray-200">{bank.Account_Validation_User}</td>
                    <td className="px-4 py-2 border-b border-gray-200">{bank.Account_Validation_Password}</td>
                    <td className="px-4 py-2 border-b border-gray-200 text-center sticky right-0 z-10 w-[160px] min-w-[160px] bg-white">
                        <i className="pi pi-ellipsis-v text-[15px] text-gray-800"></i>
                      </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Pagination>
    </div>
  );
}
