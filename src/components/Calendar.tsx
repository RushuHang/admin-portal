import type { EventClickArg, EventInput } from "@fullcalendar/core";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import { useEffect, useRef, useState } from "react";
import { SessionService } from "../services/sessionApi";
import type { Session } from "../types/session";

interface CalendarProps {
  selectedSessionId?: string | null;
  onSessionSelect?: (id: string) => void;
  // setActiveTab?: (tab: string) => void;
  setActiveTab?: (tab: "calendar" | "report") => void;
}

export const Calendar: React.FC<CalendarProps> = ({
  selectedSessionId,
  onSessionSelect,
  setActiveTab,
}) => {
  const [events, setEvents] = useState<EventInput[]>([]);
  const [dropdown, setDropdown] = useState<{ x: number; y: number; sessions: Session[] } | null>(null);
  const [currentView, setCurrentView] = useState<"month" | "week">("month");
  const [currentDate, setCurrentDate] = useState(new Date());
  const calendarRef = useRef<FullCalendar>(null);

  // Fetch sessions and group by time slot
  useEffect(() => {
    async function fetchSessions() {
      try {
        const sessions = await SessionService.fetchActiveSessions();

        // Group sessions by time slot
        const grouped: Record<string, Session[]> = {};
        sessions.forEach((s) => {
          const dateKey = s.sessionStartDate.split("T")[0];
          const slotKey = `${s.sessionStartDate}-${s.sessionEndDate || s.sessionStatus}`;
          const key = `${dateKey}-${slotKey}`;
          if (!grouped[key]) grouped[key] = [];
          grouped[key].push(s);
        });

        const mapped: EventInput[] = Object.values(grouped).map((group) => {
          const first = group[0];
          const startTime = new Date(first.sessionStartDate).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
          const endTime = first.sessionEndDate
            ? new Date(first.sessionEndDate).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
            : "";

          return {
            title: `${startTime} - ${endTime}`,
            start: first.sessionStartDate,
            end: first.sessionEndDate,
            allDay: false,
            backgroundColor: getStatusColor(first.sessionStatus),
            borderColor: getStatusColor(first.sessionStatus),
            extendedProps: { sessions: group },
          };
        });

        setEvents(mapped);
      } catch (err) {
        console.error("Failed to fetch sessions:", err);
      }
    }

    fetchSessions();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "PREPARED":
        return "#3b82f6";
      case "RUNNING":
        return "#10b981";
      case "CLOSED":
        return "#6b7280";
      default:
        return "#f59e0b";
    }
  };

  const navigateCalendar = (direction: "prev" | "next") => {
    const newDate = new Date(currentDate);
    if (currentView === "month") {
      newDate.setMonth(currentDate.getMonth() + (direction === "next" ? 1 : -1));
    } else {
      newDate.setDate(currentDate.getDate() + (direction === "next" ? 7 : -7));
    }
    setCurrentDate(newDate);
  };

  const handleEventClick = (clickInfo: EventClickArg) => {
    const { clientX, clientY } = clickInfo.jsEvent;
    const sessions = clickInfo.event.extendedProps.sessions as Session[];
    if (sessions.length > 1) {
      setDropdown({ x: clientX, y: clientY, sessions });
    } else {
      const sessionId = String(sessions[0].sessionId);
      onSessionSelect?.(sessionId);
      setActiveTab?.("report");
      setDropdown(null);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm relative">
      {/* Calendar Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigateCalendar("prev")}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Previous"
          >
            <i className="pi pi-chevron-left text-gray-700 text-base"></i>
          </button>

          <button
            onClick={() => setCurrentDate(new Date())}
            className="px-3 py-1 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded transition-colors"
          >
            Today
          </button>

          <button
            onClick={() => navigateCalendar("next")}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Next"
          >
            <i className="pi pi-chevron-right text-gray-700 text-base"></i>
          </button>
        </div>

        <h2 className="text-xl font-semibold text-gray-900">
          {currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </h2>

        <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setCurrentView("month")}
            className={`px-3 py-1 text-sm font-medium rounded transition-colors ${
              currentView === "month"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Month
          </button>
          <button
            onClick={() => setCurrentView("week")}
            className={`px-3 py-1 text-sm font-medium rounded transition-colors ${
              currentView === "week"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Week
          </button>
        </div>
      </div>

      {/* Calendar */}
      <div className="p-4">
        <FullCalendar
          ref={calendarRef}
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView={currentView === "month" ? "dayGridMonth" : "timeGridWeek"}
          events={events}
          eventClick={handleEventClick}
          headerToolbar={false}
          height="auto"
          dayMaxEvents={3}
          moreLinkClick="popover"
          eventDidMount={(info) => {
            const sessions = info.event.extendedProps.sessions as Session[];
            if (selectedSessionId && sessions.some((s) => String(s.sessionId) === selectedSessionId)) {
              info.el.classList.add("ring-2", "ring-blue-400", "ring-offset-1");
            }
          }}
        />
      </div>

      {/* Dropdown for multiple sessions */}
      {dropdown && (
        <div
          className="absolute bg-white shadow-lg border rounded p-2 z-50"
          style={{ top: dropdown.y, left: dropdown.x }}
        >
          {dropdown.sessions.map((s) => (
            <button
              key={s.sessionId}
              className="block w-full text-left px-2 py-1 hover:bg-gray-100"
              onClick={() => {
                const sessionId = String(s.sessionId);
                onSessionSelect?.(sessionId);
                setActiveTab?.("report");
                setDropdown(null);
              }}
            >
              Session {s.sessionId} ({s.sessionStatus})
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
