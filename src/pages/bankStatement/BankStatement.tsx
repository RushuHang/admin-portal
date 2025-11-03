import { useState } from "react";
import { useForm } from "react-hook-form";
import * as XLSX from "xlsx";
import Button from "../../components/Button";
import Loader from "../../components/Loader";
import Pagination from "../../components/Pagination";
import { getBankStatements } from "../../services/bankStatementApi";
import type { BankStatement, FilterBankStatement } from "../../types/bankStatement";

export default function BankStatementPage() {
  const [statements, setStatements] = useState<BankStatement[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [noData, setNoData] = useState(false);
  const [searched, setSearched] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [showExport, setShowExport] = useState(false);

  const { register, handleSubmit, reset, getValues } = useForm<FilterBankStatement>({
    defaultValues: {
      bank: "",
      accountNumber: "",
      fromDate: "",
      toDate: "",
    },
  });

  const onSubmit = async (data: FilterBankStatement) => {
    setError(false);
    setNoData(false);
    setLoading(true);
    setSearched(true);

    try {
      const result = await getBankStatements(data);

      if (result && result.length > 0) {
        setStatements(result);
        setNoData(false);
      } else {
        setStatements([]);
        setNoData(true);
      }
    } catch (err) {
      console.error("Error fetching bank statement:", err);
      setError(true);
      setStatements([]);
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    reset();
    setStatements([]);
    setNoData(false);
    setSearched(false);
  };

  const filteredStatements = statements.filter((s) =>
    Object.values(s).some((val) =>
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const exportFileName = () => {
    const { fromDate, toDate } = getValues();
    return `BankStatement_${fromDate || "from"}_${toDate || "to"}`;
  };

  const exportCSV = () => {
    const csv = [
      ["S.N", "MODE", "DESC1", "DESC2", "DESC3", "DATE"],
      ...(filteredStatements.length > 0 ? filteredStatements : statements).map(
        (s, i) => [
          i + 1,
          s.mode,
          s.desc1,
          s.desc2,
          s.desc3,
          s.date,
        ]
      ),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${exportFileName()}.csv`;
    link.click();
  };

  const exportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(
      (filteredStatements.length > 0 ? filteredStatements : statements).map(
        (s, i) => ({
          SN: i + 1,
          MODE: s.mode,
          DESC1: s.desc1,
          DESC2: s.desc2,
          DESC3: s.desc3,
          DATE: s.date,
        })
      )
    );
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Bank Statement");
    XLSX.writeFile(wb, `${exportFileName()}.xlsx`);
  };

  return (
    <div className="py-4 px-2 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-800">Bank Statement</h1>
      </div>

      {/* Filter Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="rounded-xl bg-white p-6 shadow-md space-y-6 border border-gray-100"
      >
        <h2 className="text-lg font-semibold text-gray-700 border-b pb-2">
          Search Bank Statement
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {/* From Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              From Date *
            </label>
            <input
              type="date"
              {...register("fromDate")}
              className="w-full h-10 px-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>

          {/* To Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              To Date *
            </label>
            <input
              type="date"
              {...register("toDate")}
              className="w-full h-10 px-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>

          {/* Bank */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Bank *
            </label>
            <select
              {...register("bank")}
              className="w-full h-10 px-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            >
              <option value="">Select a bank</option>
              <option value="13059000">ICFC Finance Limited</option>
              <option value="12099000">Green Development Bank Limited</option>
              <option value="11019000">Global IME Bank Limited</option>
              <option value="11026000">Prabhu Bank Limited</option>
              <option value="11006000">Himalayan Bank Limited</option>
              <option value="11012000">NIC ASIA Bank Limited</option>
              <option value="11025000">NMB Bank Limited</option>
              <option value="12075000">Lumbini Bikas Bank Limited</option>
              <option value="11016000">Laxmi Sunrise Bank Limited</option>
              <option value="11009000">Everest Bank Limited</option>
              <option value="12056000">Kamana Sewa Bikash Bank Limited</option>
            </select>
          </div>

          {/* Account Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Account Number *
            </label>
            <input
              type="text"
              {...register("accountNumber")}
              placeholder="Enter account number"
              className="w-full h-10 px-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline" size="md" onClick={clearFilters}>
            Clear
          </Button>
          <Button type="submit" variant="primary" size="md">
            Get Statement
          </Button>
        </div>
      </form>

      {/* Results Section */}
      {searched && (
        <div className="bg-white shadow-md rounded-lg border border-gray-100 p-4">
          {/* Loading Progress Bar */}
          {loading && (
            <div className="h-1 w-full bg-blue-200 rounded-full overflow-hidden mb-3">
              <div className="h-full bg-blue-600 animate-pulse w-1/2"></div>
            </div>
          )}

          {loading ? (
            <div className="py-10 text-center">
              <Loader />
            </div>
          ) : error ? (
            <div className="py-10 text-center text-red-600 font-medium">
              Failed to load bank statements. Please try again.
            </div>
          ) : noData ? (
            <div className="py-10 text-center text-gray-500 italic">
              No statements found for your filter.
            </div>
          ) : (
            statements.length > 0 && (
              <Pagination data={filteredStatements} initialPageSize={pageSize}>
                {(pagedStatements, startIdx) => (
                  <div className="overflow-x-auto">
                    {/* Search + Rows + Export Controls */}
                    <div className="flex flex-wrap justify-between items-center mb-4 gap-3">
                      {/* Search */}
                      <div className="relative flex-1 min-w-[220px] max-w-sm">
                        <i className="pi pi-search absolute left-3 top-2.5 text-gray-400"></i>
                        <input
                          type="text"
                          placeholder="Search table..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                      </div>

                      {/* Rows + Export */}
                      <div className="flex items-center gap-3 relative">
                        <div className="flex items-center gap-2">
                          <label className="text-sm text-gray-600">Rows:</label>
                          <select
                            value={pageSize}
                            onChange={(e) => setPageSize(Number(e.target.value))}
                            className="border border-gray-300 rounded-md px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                          >
                            <option value={10}>10</option>
                            <option value={25}>25</option>
                            <option value={50}>50</option>
                            <option value={100}>100</option>
                            <option value={statements.length}>All</option>
                          </select>
                        </div>

                        {/* Export Dropdown */}
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => setShowExport((prev) => !prev)}
                            className="bg-blue-600 text-white px-4 py-2 rounded-md shadow hover:bg-blue-700 transition flex items-center gap-2"
                          >
                            Export <i className="pi pi-angle-down text-sm"></i>
                          </button>

                          {showExport && (
                            <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                              <button
                                onClick={exportCSV}
                                className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                              >
                                Export CSV
                              </button>
                              <button
                                onClick={exportExcel}
                                className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                              >
                                Export Excel
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Table */}
                    <table className="min-w-full border border-gray-200 text-sm text-gray-700">
                      <thead className="bg-gray-100 text-gray-700 uppercase">
                        <tr>
                          <th className="py-2 px-4 border text-center">S.N</th>
                          <th className="py-2 px-4 border text-center">MODE</th>
                          <th className="py-2 px-4 border text-left">DESC1</th>
                          <th className="py-2 px-4 border text-left">DESC2</th>
                          <th className="py-2 px-4 border text-left">DESC3</th>
                          <th className="py-2 px-4 border text-center">DATE</th>
                        </tr>
                      </thead>
                      <tbody>
                        {pagedStatements.map((s, i) => (
                          <tr key={s.id} className="hover:bg-gray-50">
                            <td className="py-2 px-4 border text-center">{startIdx + i + 1}</td>
                            <td className="py-2 px-4 border text-center font-semibold">
                              {s.mode === "CREDIT" ? (
                                <span className="text-green-600">C</span>
                              ) : (
                                <span className="text-red-600">D</span>
                              )}
                            </td>
                            <td className="py-2 px-4 border">{s.desc1}</td>
                            <td className="py-2 px-4 border">{s.desc2}</td>
                            <td className="py-2 px-4 border">{s.desc3}</td>
                            <td className="py-2 px-4 border text-center whitespace-nowrap">
                              {s.date}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </Pagination>
            )
          )}
        </div>
      )}
    </div>
  );
}
