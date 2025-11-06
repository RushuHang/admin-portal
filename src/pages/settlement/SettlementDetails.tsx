import { useMemo, useState, useCallback, useEffect } from "react";
import PageHeader from "../../components/PageHeader";
import SettlementDetailsFilter from "../../components/SettlementDetailsFilter";
import { useListSessionsMutation } from "../../app/services/sessionApi";
import DataTable from "../../components/DataTable";
import ServerPager from "../../components/ServerPager";
import { formatDate } from "../../Utils/date";
import SettlementView from "./ViewSettlementDetailById";

type Session = {
  sessionId: string;
  sessionStartDate: string;
  sessionEndDate: string;
  sessionStatus: "PREPARED" | "ACTIVE" | "CALCULATED" | string;
};

type SessionFilters = {
  sessionId?: string[];
  sessionDate?: string;
  status?: "ACTIVE" | "CALCULATED" | "PREPARED" | string;
};

export default function SettlementDetails() {
  const [active, setActive] = useState(false);
  const [listSessions] = useListSessionsMutation();

  const [sessions, setSessions] = useState<Session[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<SessionFilters>({});
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(
    null
  );

  // ✅ minimal: toggle function
  const toggleSelect = (id: string) =>
    setSelectedSessionId((prev) => (prev === id ? null : id));

  const columns = useMemo(
    () => [
      {
        header: "S.N.",
        render: (_: Session, _i: number, startIndex?: number) =>
          (startIndex ?? 0) + _i + 1,
        className: "w-[60px] text-center",
      },
      { header: "SESSION ID", accessor: "sessionId" as const },
      {
        header: "START DATE",
        render: (s: Session) => formatDate(s.sessionStartDate),
        className: "whitespace-nowrap",
      },
      {
        header: "END DATE",
        render: (s: Session) => formatDate(s.sessionEndDate),
        className: "whitespace-nowrap",
      },
      {
        header: "STATUS",
        render: (s: Session) => <span>{s.sessionStatus}</span>,
      },
      {
        header: "ACTION",
        render: (s: Session) => {
          if (s.sessionStatus === "ACTIVE") return null;

          const isOpen = selectedSessionId === String(s.sessionId);
          const label = isOpen ? "Hide" : "View";

          if (s.sessionStatus === "PREPARED")
            return (
              <>
                <button
                  onClick={() => toggleSelect(String(s.sessionId))}
                  className="text-blue-600 hover:underline mr-2"
                >
                  {label}
                </button>
                <button
                  onClick={() => console.log("Calculate clicked", s.sessionId)}
                  className="text-green-600 hover:underline"
                >
                  Calculate
                </button>
              </>
            );

          if (s.sessionStatus === "CALCULATED")
            return (
              <button
                onClick={() => toggleSelect(String(s.sessionId))}
                className="text-blue-600 hover:underline"
              >
                {label}
              </button>
            );

          return null;
        },
        className: "text-left",
      },
    ],
    [selectedSessionId] // ✅ minimal: so the label updates
  );

  const fetchSessions = useCallback(
    async (
      nextPage = page,
      nextPageSize = pageSize,
      nextFilters: SessionFilters = filters
    ) => {
      setLoading(true);
      setError(null);
      try {
        const res = await listSessions({
          page: nextPage - 1,
          size: nextPageSize,
          filters: nextFilters,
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
    [listSessions, page, pageSize, filters]
  );

  useEffect(() => {
    fetchSessions(1, pageSize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePagerChange = async (nextPage: number, nextSize: number) => {
    await fetchSessions(nextPage, nextSize, filters);
  };

  const handleApplyFilters = (payload: SessionFilters) => {
    setFilters(payload);
    fetchSessions(1, pageSize, payload);
    setSelectedSessionId(null);
  };

  const handleClearFilters = () => {
    setFilters({});
    fetchSessions(1, pageSize, {});
    setSelectedSessionId(null);
  };

  const startIdx = (page - 1) * pageSize;

  // Index of selected row to split the table
  const selectedIdx =
    selectedSessionId != null
      ? sessions.findIndex(
          (s) => String(s.sessionId) === String(selectedSessionId)
        )
      : -1;

  return (
    <div className="py-4 px-2 space-y-6">
      <PageHeader
        title="Settlement Details"
        active={active}
        onToggleFilter={() => setActive(!active)}
      />

      {active && (
        <SettlementDetailsFilter
          onApply={handleApplyFilters}
          onClear={handleClearFilters}
          defaultValues={filters}
        />
      )}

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
            {selectedIdx === -1 ? (
              <DataTable
                data={sessions}
                columns={columns}
                startIndex={startIdx}
                emptyMessage="No sessions found."
                maxHeight="60vh"
              />
            ) : (
              <>
                {/* Top table — WITH header */}
                <DataTable
                  data={sessions.slice(0, selectedIdx + 1)}
                  columns={columns}
                  startIndex={startIdx}
                  emptyMessage="No sessions found."
                  maxHeight="60vh"
                />

                {/* Inline settlement view */}
                <div className="mt-2 mb-4 border rounded-lg bg-white">
                  <SettlementView id={selectedSessionId!} />
                </div>

                {/* Bottom table — NO header */}
                <DataTable
                  data={sessions.slice(selectedIdx + 1)}
                  columns={columns}
                  startIndex={startIdx + selectedIdx + 1}
                  emptyMessage=""
                  maxHeight="60vh"
                  hideHeader
                />
              </>
            )}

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
