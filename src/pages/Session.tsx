import { useState } from "react";
import { Calendar } from "../components/Calendar";
import TransactionReport from "./TransactionReport";

const Session = () => {
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const [selectedFromDate, setSelectedFromDate] = useState<string | null>(null);
  const [selectedToDate, setSelectedToDate] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"calendar" | "report">("calendar");

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-4 border-b">
        <button
          className={`pb-2 ${activeTab === "calendar" ? "border-b-2 border-blue-600 font-semibold" : ""}`}
          onClick={() => setActiveTab("calendar")}
        >
          Session Calendar
        </button>
        <button
          className={`pb-2 ${activeTab === "report" ? "border-b-2 border-blue-600 font-semibold" : ""}`}
          onClick={() => setActiveTab("report")}
        >
          Transaction Report
        </button>
      </div>

      {/* Views */}
      {activeTab === "calendar" && (
        <Calendar
          selectedSessionId={selectedSessionId}
          onSessionSelect={(sessionId, fromDate, toDate) => {
            setSelectedSessionId(sessionId);
            setSelectedFromDate(fromDate);
            setSelectedToDate(toDate);
            setActiveTab("report"); // Auto-switch to report
          }}
          setActiveTab={setActiveTab}
        />
      )}

      {activeTab === "report" && (
        <TransactionReport
          selectedSessionId={selectedSessionId}
          selectedFromDate={selectedFromDate}
          selectedToDate={selectedToDate}
        />
      )}
    </div>
  );
};

export default Session;
