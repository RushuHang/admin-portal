import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import { useEffect, useState } from "react";
import { SessionService } from "../services/sessionApi";
import type { Session } from "../types/session";

import type { EventClickArg, EventContentArg, EventInput } from "@fullcalendar/core";

interface SessionCalendarProps {
    selectedSessionId?: string | null;
    onSessionSelect?: (id: string) => void;
}

export const Calendar: React.FC<SessionCalendarProps> = ({
    selectedSessionId,
    onSessionSelect,
}) => {
    const [events, setEvents] = useState<EventInput[]>([]);
    const [currentView, setCurrentView] = useState<'month' | 'week'>('month');
    const [currentDate, setCurrentDate] = useState(new Date());

    // Fetch sessions and map to calendar events
    useEffect(() => {
        async function fetchSessions() {
            try {
                const sessions = await SessionService.fetchSessions();

                const mapped = sessions.map((session: Session): EventInput => {
                    const startDate = new Date(session.sessionStartDate);
                    const endDate = new Date(session.sessionEndDate);

                    // Format time for display
                    const startTime = startDate.toLocaleTimeString('en-US', {
                        hour: 'numeric',
                        minute: '2-digit',
                        hour12: true
                    });
                    const endTime = endDate.toLocaleTimeString('en-US', {
                        hour: 'numeric',
                        minute: '2-digit',
                        hour12: true
                    });

                    return {
                        id: String(session.sessionId),
                        title: `${startTime} - ${endTime}`,
                        start: session.sessionStartDate,
                        end: session.sessionEndDate,
                        extendedProps: {
                            sessionId: session.sessionId,
                            status: session.sessionStatus,
                            fullTitle: `Session ${session.sessionId}`
                        },
                        backgroundColor: getStatusColor(session.sessionStatus),
                        borderColor: getStatusColor(session.sessionStatus),
                        textColor: '#ffffff',
                        classNames: ['session-event']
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
            case 'PREPARED': return '#3b82f6'; // Blue
            case 'RUNNING': return '#10b981'; // Green
            case 'CLOSED': return '#6b7280'; // Gray
            default: return '#f59e0b'; // Orange
        }
    };

    const handleEventClick = (clickInfo: EventClickArg) => {
        const sessionId = clickInfo.event.extendedProps.sessionId as string;
        onSessionSelect?.(sessionId);
    };

    const renderEventContent = (eventInfo: EventContentArg) => {
        return (
            <div className="p-1 text-xs font-medium truncate">
                {eventInfo.event.title}
            </div>
        );
    };

    const navigateCalendar = (direction: 'prev' | 'next') => {
        const newDate = new Date(currentDate);
        if (currentView === 'month') {
            newDate.setMonth(currentDate.getMonth() + (direction === 'next' ? 1 : -1));
        } else {
            newDate.setDate(currentDate.getDate() + (direction === 'next' ? 7 : -7));
        }
        setCurrentDate(newDate);
    };

    return (
        <div className="bg-white rounded-lg shadow-sm">
            {/* Calendar Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <div className="flex items-center space-x-4">
                    <button
                        onClick={() => navigateCalendar('prev')}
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
                        onClick={() => navigateCalendar('next')}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        aria-label="Next"
                    >
                        <i className="pi pi-chevron-right text-gray-700 text-base"></i>
                    </button>
                </div>

                <h2 className="text-xl font-semibold text-gray-900">
                    {currentDate.toLocaleDateString('en-US', { 
                        month: 'long', 
                        year: 'numeric' 
                    })}
                </h2>

                <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
                    <button
                        onClick={() => setCurrentView('month')}
                        className={`px-3 py-1 text-sm font-medium rounded transition-colors ${
                            currentView === 'month'
                                ? 'bg-white text-gray-900 shadow-sm'
                                : 'text-gray-600 hover:text-gray-900'
                        }`}
                    >
                        Month
                    </button>
                    <button
                        onClick={() => setCurrentView('week')}
                        className={`px-3 py-1 text-sm font-medium rounded transition-colors ${
                            currentView === 'week'
                                ? 'bg-white text-gray-900 shadow-sm'
                                : 'text-gray-600 hover:text-gray-900'
                        }`}
                    >
                        Week
                    </button>
                </div>
            </div>

            {/* Calendar */}
            <div className="p-4">
                <FullCalendar
                    plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                    initialView={currentView === 'month' ? 'dayGridMonth' : 'timeGridWeek'}
                    events={events}
                    eventContent={renderEventContent}
                    eventClick={handleEventClick}
                    headerToolbar={false}
                    height="auto"
                    dayMaxEvents={3}
                    moreLinkClick="popover"
                    eventDidMount={(info) => {
                        if (info.event.extendedProps.sessionId === selectedSessionId) {
                            info.el.classList.add('ring-2', 'ring-blue-400', 'ring-offset-1');
                        }
                    }}
                    dayHeaderFormat={{ weekday: 'short' }}
                    eventDisplay="block"
                    displayEventTime={false}
                    eventBackgroundColor="transparent"
                    eventBorderColor="transparent"
                />
            </div>

            {/* Selected Session Info */}
            {selectedSessionId && (
                <div className="px-4 pb-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-blue-800">
                                Selected Session: #{selectedSessionId}
                            </span>
                            <button
                                onClick={() => onSessionSelect?.('')}
                                className="text-blue-600 hover:text-blue-800 text-sm"
                            >
                                Clear Selection
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
