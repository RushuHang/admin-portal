import type { FC } from "react";
import { InfoField } from "../components/Info";
import type { Bank } from "../types/bank";

const BankNarration: FC<{ narrations: Bank["narrations"] }> = ({ narrations }) => {
  if (!narrations || narrations.length === 0) return null;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex items-center mb-4">
        <i className="pi pi-file-text text-blue-600 mr-2"></i>
        <h2 className="text-xl font-semibold text-gray-900">Transaction Narrations</h2>
        <span className="ml-2 bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
          {narrations.length} templates
        </span>
      </div>

      <div className="space-y-3">
        {narrations.map((narration) => (
          <div
            key={narration.id}
            className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors duration-200"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <InfoField
                label="Category"
                value={`${narration.categoryCode} - ${narration.categoryName}`}
              />
              <InfoField
                label="Transaction Type"
                value={`${narration.transactionTypeCode} - ${narration.transactionTypeName}`}
              />
              <InfoField label="Fee Narration" value={narration.feeNarration} />
              <InfoField label="Fund Flow" value={narration.fundFlow} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
              <InfoField label="Narration One" value={narration.narrationOne} />
              <InfoField label="Narration Two" value={narration.narrationTwo} />
              <InfoField label="Narration Three" value={narration.narrationThree} />
              <InfoField label="Narration Four" value={narration.narrationFour} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BankNarration;
