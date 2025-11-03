import { useState } from "react";
import { useForm } from "react-hook-form";
import Button from "../../components/Button";
import Loader from "../../components/Loader";
import Pagination from "../../components/Pagination";
import { getBankStatements } from "../../services/bankStatementApi";
import type { BankStatement, FilterBankStatement } from "../../types/BankStatement";

export default function BankStatementPage() {
  const [statements, setStatements] = useState<BankStatement[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [noData, setNoData] = useState(false);
  const [searched, setSearched] = useState(false);

  const { register, handleSubmit, reset } = useForm<FilterBankStatement>({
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
            <label className="block text-sm font-medium text-gray-700 mb-1">From Date *</label>
            <input
              type="date"
              {...register("fromDate")}
              className="w-full h-10 px-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>

          {/* To Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">To Date *</label>
            <input
              type="date"
              {...register("toDate")}
              className="w-full h-10 px-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>

          {/* Bank */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Bank *</label>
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
            </select>
          </div>

          {/* Account Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Account Number *</label>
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
              <Pagination data={statements} initialPageSize={10}>
                {(pagedStatements, startIdx) => (
                  <div className="overflow-x-auto">
                    <table className="min-w-full border border-gray-200 text-sm text-gray-700">
                      <thead className="bg-gray-100 text-gray-700 uppercase">
                        <tr>
                          <th className="py-2 px-4 border text-center">S.N</th>
                          {/* <th className="py-2 px-4 border text-left">AC. NUMBER</th>
                          <th className="py-2 px-4 border text-right">AMOUNT</th> */}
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
                            {/* <td className="py-2 px-4 border text-left">{s.accountNumber}</td> */}
                            {/* <td className="py-2 px-4 border text-right">
                              {Number(s.amount).toLocaleString()}
                            </td> */}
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
