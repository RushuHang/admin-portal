import type { EventClickArg, EventInput } from "@fullcalendar/core";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import { Button } from "primereact/button";
import { useEffect, useRef, useState } from "react";
import { SessionService } from "../services/sessionApi";
import type { Session } from "../types/session";

interface CalendarProps {
  selectedSessionId?: string | null;
  onSessionSelect?: (id: string, fromDate: string, toDate: string) => void;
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
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Fetch sessions
  useEffect(() => {
    async function fetchSessions() {
      try {
        const sessions = await SessionService.fetchAllSessions();

        const mapped: EventInput[] = sessions.map((s) => {
          const start = new Date(s.sessionStartDate);
          const end = s.sessionEndDate ? new Date(s.sessionEndDate) : null;
          const safeEnd = end && end >= start ? end : new Date(start.getTime() + 60 * 60 * 1000);

          return {
            id: s.sessionId.toString(),
            title: `${start.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} - ${
              safeEnd ? safeEnd.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : ""
            }`,
            start,
            end: safeEnd,
            allDay: false,
            backgroundColor: getStatusColor(s.sessionStatus),
            borderColor: getStatusColor(s.sessionStatus),
            extendedProps: { sessions: [s] },
          };
        });

        setEvents(mapped);
      } catch (err) {
        console.error("Failed to fetch sessions:", err);
      }
    }

    fetchSessions();
  }, []);

  // 🔹 Sync FullCalendar view when currentView changes
  useEffect(() => {
    const api = calendarRef.current?.getApi();
    if (api) {
      api.changeView(currentView === "month" ? "dayGridMonth" : "timeGridWeek");
    }
  }, [currentView]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdown && dropdownRef.current) {
        const target = event.target as HTMLElement;
        if (!dropdownRef.current.contains(target)) {
          setDropdown(null);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdown]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "CALCULATED":
        return "#3b82f6";
      case "ACTIVE":
        return "#10b981";
      default:
        return "#3b82f6";
    }
  };

  const navigateCalendar = (direction: "prev" | "next" | "today") => {
    const api = calendarRef.current?.getApi();
    if (api) {
      if (direction === "prev") api.prev();
      if (direction === "next") api.next();
      if (direction === "today") api.today();
    }

    if (direction === "today") {
    setCurrentDate(new Date());
    return;
    }
  

    const newDate = new Date(currentDate);
    if (currentView === "month") {
      newDate.setMonth(currentDate.getMonth() + (direction === "next" ? 1 : -1));
    } else {
      newDate.setDate(currentDate.getDate() + (direction === "next" ? 7 : -7));
    }
    setCurrentDate(newDate);
  };

  const handleEventClick = (clickInfo: EventClickArg) => {
    clickInfo.jsEvent.preventDefault();

    const rect = clickInfo.el.getBoundingClientRect();
    const sessions = clickInfo.event.extendedProps.sessions as Session[];

    const dropdownWidth = 280;
    const dropdownHeight = Math.min(sessions.length * 60 + 20, 300);
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    let x = rect.left + window.scrollX;
    let y = rect.bottom + window.scrollY;

    if (x + dropdownWidth > viewportWidth) {
      x = rect.right + window.scrollX - dropdownWidth;
    }

    if (y + dropdownHeight > viewportHeight + window.scrollY) {
      y = rect.top + window.scrollY - dropdownHeight;
    }

    setDropdown({ x, y, sessions });
  };

  const handleSessionSelect = (session: Session) => {
    const sessionId = String(session.sessionId);
    const fromDate = session.sessionStartDate.split("T")[0];
    const toDate = session.sessionEndDate ? session.sessionEndDate.split("T")[0] : fromDate;
    onSessionSelect?.(sessionId, fromDate, toDate);
    setActiveTab?.("report");
    setDropdown(null);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm relative">
      {/* Header Controls */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center space-x-4">
          <Button
            icon="pi pi-chevron-left"
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Previous"
            onClick={() => navigateCalendar("prev")}
          />
          <button
            onClick={() => navigateCalendar("today")}
            className="px-3 py-1 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded transition-colors"
          >
            Today
          </button>
          <Button
            icon="pi pi-chevron-right"
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Next"
            onClick={() => navigateCalendar("next")}
          />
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
          initialView="dayGridMonth"
          events={events}
          eventClick={handleEventClick}
          headerToolbar={false}
          height="auto"
          dayMaxEvents={false}
          moreLinkClick="popover"
          eventDisplay="block"
          eventContent={(arg) => {
            const sessions = arg.event.extendedProps.sessions as Session[];
            const first = sessions[0];
            const start = new Date(first.sessionStartDate);
            const end = first.sessionEndDate ? new Date(first.sessionEndDate) : null;

            const startTime = start.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
            const endTime = end ? end.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "";

            let displayText;
            if (first.sessionStatus === "ACTIVE" && !end) {
              displayText = `${startTime} - ACTIVE`;
            } else {
              displayText = `${startTime} - ${endTime}`;
            }

            return {
              html: `
                <div class="text-xs font-medium cursor-pointer p-1 rounded">
                  <div class="truncate">${displayText}</div>
                  ${sessions.length > 1 ? `<div class="text-xs opacity-75">${sessions.length} sessions</div>` : ""}
                </div>
              `,
            };
          }}
          eventDidMount={(info) => {
            const sessions = info.event.extendedProps.sessions as Session[];
            if (selectedSessionId && sessions.some((s) => String(s.sessionId) === selectedSessionId)) {
              info.el.classList.add("ring-2", "ring-blue-400", "ring-offset-1");
            }
            info.el.style.cursor = "pointer";
            info.el.classList.add("hover:opacity-80", "transition-opacity");
          }}
        />
      </div>

      {/* Dropdown */}
      {dropdown && (
        <div
          ref={dropdownRef}
          className="absolute bg-white shadow-xl border border-gray-200 rounded-xl p-3 z-50 min-w-[280px] max-w-[320px]"
          style={{
            top: dropdown.y,
            left: dropdown.x,
            maxHeight: "300px",
            overflowY: "auto",
          }}
        >
          <div className="space-y-2">
            {dropdown.sessions.map((session) => {
              const startTime = new Date(session.sessionStartDate).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              });
              const endTime = session.sessionEndDate
                ? new Date(session.sessionEndDate).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                : null;

              let timeDisplay;
              if (session.sessionStatus === "ACTIVE" && !session.sessionEndDate) {
                timeDisplay = `${startTime} - ACTIVE`;
              } else {
                timeDisplay = `${startTime}${endTime ? ` - ${endTime}` : ""}`;
              }

              return (
                <button
                  key={session.sessionId}
                  className={`w-full p-3 transition-all duration-200 text-left hover:shadow-md ${
                    String(session.sessionId) === selectedSessionId
                      ? "border-blue-300 bg-blue-50 shadow-sm"
                      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                  onClick={() => handleSessionSelect(session)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-900">Session {session.sessionId}</span>
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        session.sessionStatus === "ACTIVE"
                          ? "bg-green-100 text-green-700"
                          : session.sessionStatus === "CALCULATED"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {session.sessionStatus}
                    </span>
                  </div>
                  <div className="flex items-center text-xs text-gray-600">
                    <svg
                      className="w-3 h-3 mr-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span>{timeDisplay}</span>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="absolute -top-2 left-4 w-4 h-4 bg-white border-t border-l border-gray-200 transform rotate-45"></div>
        </div>
      )}
    </div>
  );
};
