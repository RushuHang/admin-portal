import { useMemo, useState, useCallback, useEffect } from "react";
import PageHeader from "../../components/PageHeader";
import SettlementDetailsFilter from "../../components/SettlementDetailsFilter";
import { useListSessionsMutation } from "../../app/services/sessionApi";
import DataTable from "../../components/DataTable";
import ServerPager from "../../components/ServerPager";
import { formatDate } from "../../Utils/date";

type Session = {
  sessionId: string;
  sessionStartDate: string;
  sessionEndDate: string;
  sessionStatus: "COMPLETED" | "PREPARED" | "ACTIVE" | string;
};

export default function SettlementDetails() {
  const [active, setActive] = useState(false);
  const [listSessions] = useListSessionsMutation();

  // server-side paging (no total from backend)
  const [sessions, setSessions] = useState<Session[]>([]);
  const [page, setPage] = useState(1); // 1-based UI
  const [pageSize, setPageSize] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const columns = useMemo(
    () => [
      { header: "Session ID", accessor: "sessionId" as const },
      {
        header: "Start Date",
        render: (s: Session) => formatDate(s.sessionStartDate),
        className: "whitespace-nowrap",
      },
      {
        header: "End Date",
        render: (s: Session) => formatDate(s.sessionEndDate),
        className: "whitespace-nowrap",
      },
      {
        header: "Status",
        render: (s: Session) => <span>{s.sessionStatus}</span>,
      },
      {
        header: "Action",
        render: (s: Session) => (
          <button
            onClick={() => console.log("View session", s.sessionId)}
            className="text-blue-600 hover:underline"
          >
            View
          </button>
        ),
        className: "text-left",
      },
    ],
    []
  );

  const fetchSessions = useCallback(
    async (nextPage = page, nextPageSize = pageSize) => {
      setLoading(true);
      setError(null);
      try {
        // API is 0-based
        const res = await listSessions({
          page: nextPage - 1,
          size: nextPageSize,
        }).unwrap();

        const items: Session[] =
          (Array.isArray(res) && (res as Session[])) ||
          (Array.isArray(res?.items) && (res.items as Session[])) ||
          (Array.isArray(res?.data) && (res.data as Session[])) ||
          (Array.isArray(res?.content) && (res.content as Session[])) ||
          [];

        setSessions(items);
        setPage(nextPage);
        setPageSize(nextPageSize);
      } catch (e: any) {
        console.error("Failed to fetch sessions", e);
        setSessions([]);
        setError(e?.data?.message || "Failed to load sessions");
      } finally {
        setLoading(false);
      }
    },
    [listSessions, page, pageSize]
  );

  useEffect(() => {
    fetchSessions(1, pageSize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePagerChange = async (nextPage: number, nextSize: number) => {
    await fetchSessions(nextPage, nextSize);
  };

  const startIdx = (page - 1) * pageSize;

  return (
    <div className="py-4 px-2 space-y-6">
      <PageHeader
        title="Settlement Details"
        active={active}
        onToggleFilter={() => setActive(!active)}
      />
      {active && <SettlementDetailsFilter />}

      <div className="relative">
        {loading && (
          <div className="absolute inset-0 bg-white/70 grid place-items-center z-10">
            <span className="text-sm text-gray-600">Loading…</span>
          </div>
        )}

        {error ? (
          <div className="p-6 text-red-600">{error}</div>
        ) : (
          <>
            <DataTable
              data={sessions} // current page only
              columns={columns}
              startIndex={startIdx}
              emptyMessage="No sessions found."
              maxHeight="60vh"
            />

            <ServerPager
              page={page}
              pageSize={pageSize}
              pageDataLength={sessions.length}
              startIdx={startIdx}
              pageSizeOptions={[10, 20, 50, 100]}
              onChange={handlePagerChange}
            />
          </>
        )}
      </div>
    </div>
  );
}
