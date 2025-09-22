// import { useState } from "react";
// import { Calendar } from "../components/Calendar";

// const Session = () => {
//     const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
    
//     return (
//         <>
//             <Calendar
//               selectedSessionId={selectedSessionId}
//               onSessionSelect={(id: string) => setSelectedSessionId(id)} />
//         </>
//     )
// }

// export default Session

import { useState } from "react";
import { Calendar } from "../components/Calendar";
import TransactionReport from "./TransactionReport";

const Session = () => {
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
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
          onSessionSelect={(sessionId) => {
            setSelectedSessionId(sessionId);
            setActiveTab("report"); // 🔀 Auto-switch to report
          }}
          setActiveTab={setActiveTab} // optional, for internal calendar clicks
        />
      )}

      {activeTab === "report" && (
        <TransactionReport selectedSessionId={selectedSessionId} />
      )}
    </div>
  );
};

export default Session;
