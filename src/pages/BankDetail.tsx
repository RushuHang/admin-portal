import { Button } from 'primereact/button';
import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { Tag } from "primereact/tag";
import { useEffect, useState } from "react";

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
}

export default function BankDetail() {
    const [banks, setBanks] = useState<Bank[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const paginatorLeft = <Button type="button" icon="pi pi-refresh" text />;
    const paginatorRight = <Button type="button" icon="pi pi-download" text />;

    // ✅ Status Template with badge
    const statusTemplate = (rowData: Bank) => {
        return (
            <Tag
                value={rowData.Status}
                severity={rowData.Status === "Active" ? "success" : "danger"}
            />
        );
    };

    // ✅ Yes/No Template for boolean values
    const yesNoTemplate = (value: boolean) => (value ? "Yes" : "No");
    useEffect(() => {
        const fetchBanks = async () => {
            try {
                const res = await axios.get<Bank[]>("/api/banks");
                setBanks(res.data);
            } catch (err) {
                setBanks([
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
                    },
                    {
                        Bank_Code: "B003",
                        Bank_Name: "Standard Chartered",
                        Commission_Account_No: "111-222-333",
                        Default_Branch_Code: "SCB001",
                        Status: "Active",
                        Swift_Code: "SCBLPKKA",
                        Payment_Processor: "MasterCard",
                        Account_Payment_Enable: false,
                        Mobile_Payment_Enable: true,
                    },
                    {
                        Bank_Code: "B004",
                        Bank_Name: "Global IME Bank",
                        Commission_Account_No: "444-555-666",
                        Default_Branch_Code: "GIB001",
                        Status: "Active",
                        Swift_Code: "GLIMNPKA",
                        Payment_Processor: "Visa",
                        Account_Payment_Enable: true,
                        Mobile_Payment_Enable: true,
                    },
                    {
                        Bank_Code: "B005",
                        Bank_Name: "Himalayan Bank",
                        Commission_Account_No: "777-888-999",
                        Default_Branch_Code: "HBL001",
                        Status: "Inactive",
                        Swift_Code: "HIMANPKA",
                        Payment_Processor: "UnionPay",
                        Account_Payment_Enable: true,
                        Mobile_Payment_Enable: false,
                    },
                    {
                        Bank_Code: "B006",
                        Bank_Name: "Nepal Investment Bank",
                        Commission_Account_No: "222-333-444",
                        Default_Branch_Code: "NIB001",
                        Status: "Active",
                        Swift_Code: "NIBLNPKA",
                        Payment_Processor: "Visa",
                        Account_Payment_Enable: false,
                        Mobile_Payment_Enable: true,
                    },


                ]);
            }
            setLoading(false); // 👈 move here
        };

        fetchBanks();
    }, []);



    return (
        <div className=" font-normal bg-[var(--surface-ground)] text-[var(--text-color)] p-4 antialiased">
            <div className="bg-[var(--surface-card)] p-8 rounded-[10px] mb-4">
            <h2 className="mb-3">Bank List</h2>
            <DataTable value={banks} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]} tableStyle={{ minWidth: '50rem' }}
                paginatorTemplate="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
                currentPageReportTemplate="{first} to {last} of {totalRecords}" paginatorLeft={paginatorLeft} paginatorRight={paginatorRight} responsiveLayout="scroll">
                <Column field="Bank_Code" header="Bank_Code" style={{ minWidth: "150px" }} />
                <Column field="Bank_Name" header="Bank_Name" style={{ minWidth: "200px" }} />
                <Column
                    field="Commission_Account_No"
                    header="Commission Account No."
                    style={{ minWidth: "220px" }}
                />
                <Column
                    field="Default_Branch_Code"
                    header="Default Branch Code"
                    style={{ minWidth: "200px" }}
                />
                <Column
                    field="Status"
                    header="Status"
                    body={statusTemplate}
                    style={{ minWidth: "150px" }}
                />
                <Column field="Swift_Code" header="Swift_Code" style={{ minWidth: "200px" }} />
                <Column
                    field="Payment_Processor"
                    header="Payment_Processor"
                    style={{ minWidth: "200px" }}
                />
                <Column
                    field="Account_Payment_Enable"
                    header="Account_Payment_Enable"
                    body={(rowData: Bank) => yesNoTemplate(rowData.Account_Payment_Enable)}
                    style={{ minWidth: "220px" }}
                />
                <Column
                    field="Mobile_Payment_Enable"
                    header="Mobile_Payment_Enable"
                    body={(rowData: Bank) => yesNoTemplate(rowData.Mobile_Payment_Enable)}
                    style={{ minWidth: "220px" }}
                />
            </DataTable>
        </div>
        </div>
    );
}
