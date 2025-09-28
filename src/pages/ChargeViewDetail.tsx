import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { InfoCard, InfoRow } from "../components/Info";
import Loader from "../components/Loader";
import { getChargeByCode } from "../services/chargeApi";
import type { ChargeProfile } from "../types/charge";

const statusClasses: Record<string, string> = {
  ACTIVE: "bg-green-100 text-green-700 border-green-200",
  INACTIVE: "bg-red-100 text-red-700 border-red-200",
};

const statusIcons: Record<string, React.ReactNode> = {
  ACTIVE: <i className="pi pi-check-circle text-green-600 text-sm"></i>,
  INACTIVE: <i className="pi pi-times-circle text-red-600 text-sm"></i>,
};

export default function ChargeViewDetail() {
  const { chargeCode } = useParams<{ chargeCode: string }>();
  const navigate = useNavigate();
  const [charge, setCharge] = useState<ChargeProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCharge() {
      if (!chargeCode) {
        setError("Charge code not provided");
        setLoading(false);
        return;
      }

      try {
        const res = await getChargeByCode(chargeCode);
        if (res.data && res.data.length > 0) {
          setCharge(res.data[0]);
        } else {
          setError("Charge not found");
        }
      } catch (err) {
        console.error("Failed to fetch charge:", err);
        setError("Failed to load charge details");
      } finally {
        setLoading(false);
      }
    }

    fetchCharge();
  }, [chargeCode]);

  if (loading) {
    return 
    <Loader/>
  }

  if (error || !charge) {
    return (
      <div className="p-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-blue-600 hover:text-blue-700 mb-6 transition-colors duration-200"
        >
          <i className="pi pi-arrow-left mr-2"></i>
          Back to Charges
        </button>
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <i className="pi pi-times-circle text-red-500 text-5xl mb-4"></i>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Charge Not Found
          </h1>
          <p className="text-gray-600 mb-6">
            {error || "The requested charge could not be found."}
          </p>
          <Link
            to="/config/charge-profile"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
          >
            <i className="pi pi-eye mr-2"></i>
            View All Charges
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-primary-blue hover:text-secondary mb-4 transition-colors duration-200"
          >
            <i className="pi pi-arrow-left mr-2"></i>
            Back to Charge List
          </button>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {charge.chargeName}
              </h1>
              <div className="flex items-center mt-2">
                <span className="text-lg text-gray-600 mr-4">
                  Code: {charge.chargeCode}
                </span>
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${
                    statusClasses[charge.status] ||
                    "bg-gray-100 text-gray-700 border-gray-200"
                  }`}
                >
                  {statusIcons[charge.status]}
                  <span className="ml-1">{charge.status}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <InfoCard
            title="Charge Information"
            icon={<i className="pi pi-wallet text-blue-600"></i>}
          >
            <div className="space-y-1">
              <InfoRow label="Charge Name" value={charge.chargeName} />
              <InfoRow label="Charge Description" value={charge.chargeDescription} />
              <InfoRow label="Charge Type" value={charge.chargeType} />
              <InfoRow label="Currency" value={charge.currency} />
            </div>
          </InfoCard>

          <InfoCard
            title="Charge Limits"
            icon={<i className="pi pi-sliders-h text-blue-600"></i>}
          >
            <div className="space-y-1">
              <InfoRow label="Low Value" value={charge.lowValue?.toString()} />
              <InfoRow label="High Value" value={charge.highValue?.toString()} />
              <InfoRow label="Min Amount" value={charge.minAmount?.toString()} />
              <InfoRow label="Max Amount" value={charge.maxAmount?.toString()} />
              <InfoRow label="Value" value={charge.value?.toString()} />
            </div>
          </InfoCard>
        </div>

        {/* Created Date */}
        <div className="mt-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h4 className="font-medium text-gray-900 mb-2">Created Date</h4>
            <p className="text-sm text-gray-600">
              {new Date(charge.createdDate).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
