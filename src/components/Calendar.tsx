import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import { addHours, format, parse, startOfDay } from 'date-fns';
import React, { useEffect, useState } from 'react';
import type { CalendarEvent, Session } from '../types/session';
import { TIME_SLOTS, getStatusColor } from '../utils/timeSlots';

interface SessionCalendarProps {
    selectedSessionId?: string;
    onSessionSelect?: (id: string) => void;
}

export const Calendar: React.FC<SessionCalendarProps> = ({ selectedSessionId }) => {
    const [sessions, setSessions] = useState<Session[]>([]);
    const [events, setEvents] = useState<CalendarEvent[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');

    // convert sessions -> calendar events
    useEffect(() => {
        if (sessions.length > 0) {
            const calendarEvents = convertSessionsToEvents(sessions);
            setEvents(calendarEvents);
        }
    }, [sessions]);

    const convertSessionsToEvents = (sessions: Session[]): CalendarEvent[] => {
        return sessions.map(session => {
            const sessionDate = parse(session.sessionStartDate, 'M/d/yy, h:mm a', new Date());
            const colors = getStatusColor(session.sessionStatus);
            const endDate = addHours(sessionDate, 1);

            return {
                id: session.sessionId,
                title: `${session.sessionId} - ${session.sessionStatus}`,
                start: sessionDate,
                end: endDate,
                backgroundColor: colors.bg,
                borderColor: colors.border,
                textColor: colors.text,
                extendedProps: {
                    sessionId: session.sessionId,
                    status: session.sessionStatus
                }
            };
        });
    };

    const handleDateSelect = (selectInfo: any) => {
        setSelectedDate(selectInfo.start);
        setShowCreateModal(true);
    };

    const handleEventClick = (clickInfo: any) => {
        const sessionId = clickInfo.event.extendedProps.sessionId;
        onSessionSelect?.(sessionId); 
        const status = clickInfo.event.extendedProps.status;
        console.log(`Session ${sessionId} clicked - Status: ${status}`);
    };

    const handleCreateSession = async () => {
        if (!selectedDate || !selectedTimeSlot) {
            alert('Please select a date and time slot');
            return;
        }

        const timeSlot = TIME_SLOTS.find(slot => slot.id === selectedTimeSlot);
        if (!timeSlot) return;

        try {
            const sessionDate = startOfDay(selectedDate);
            sessionDate.setHours(timeSlot.startHour, 0, 0, 0);

            const newSessionData = {
                sessionStartDate: format(sessionDate, 'M/d/yy, h:mm a'),
                sessionStatus: 'PREPARED' as const
            };

            const mockSession: Session = {
                sessionId: `${Date.now()}`,
                sessionStatus: 'PREPARED',
                sessionStartDate: newSessionData.sessionStartDate
            };

            setSessions(prev => [...prev, mockSession]);
            setShowCreateModal(false);
            setSelectedDate(null);
            setSelectedTimeSlot('');
        } catch (error) {
            console.error('Failed to create session:', error);
            alert('Failed to create session');
        }
    };

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center h-64 space-y-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                <p className="text-gray-600">Loading sessions...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                
                <div className="flex space-x-3">
                    <button
                        disabled={isLoading}
                        className="inline-flex items-center px-4 py-2 border border-gray-300 text-gray-700 bg-white rounded-lg hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
                    >
                        <i className={`pi pi-refresh w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                        Refresh
                    </button>
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                        <i className="pi pi-plus w-4 h-4 mr-2" />
                        New Session
                    </button>
                </div>
            </div>

            {/* Calendar */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
                <FullCalendar
                    plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
                    initialView="dayGridMonth"
                    headerToolbar={{
                        left: 'prev,next today',
                        center: 'title',
                        right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek'
                    }}
                    events={events}
                    selectable={true}
                    selectMirror={true}
                    dayMaxEvents={3}
                    moreLinkClick="popover"
                    weekends={true}
                    select={handleDateSelect}
                    eventClick={handleEventClick}
                    eventDisplay="block"
                    height="auto"
                    slotMinTime="08:00:00"
                    slotMaxTime="23:00:00"
                    businessHours={{
                        startTime: '09:00',
                        endTime: '21:00'
                    }}
                    eventTimeFormat={{
                        hour: '2-digit',
                        minute: '2-digit',
                        hour12: true
                    }}
                    displayEventTime={true}
                    eventClassNames="session-event"
                    className="fc-custom"
                />
            </div>

            {/* Create Session Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-96 max-w-90vw">
                        <h3 className="text-lg font-semibold mb-4">Create New Session</h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Selected Date
                                </label>
                                <input
                                    type="text"
                                    value={selectedDate ? format(selectedDate, 'PPP') : ''}
                                    readOnly
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Time Slot
                                </label>
                                <select
                                    value={selectedTimeSlot}
                                    onChange={(e) => setSelectedTimeSlot(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                >
                                    <option value="">Select a time slot</option>
                                    {TIME_SLOTS.map(slot => (
                                        <option key={slot.id} value={slot.id}>
                                            {slot.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="flex justify-end space-x-4 mt-6">
                            <button
                                onClick={() => {
                                    setShowCreateModal(false);
                                    setSelectedDate(null);
                                    setSelectedTimeSlot('');
                                }}
                                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleCreateSession}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                            >
                                Create Session
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Selected Session Highlight */}
            {selectedSessionId && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-blue-800 font-medium">
                                Selected Session: {selectedSessionId}
                            </p>
                            {sessions.find(s => s.sessionId === selectedSessionId) && (
                                <p className="text-blue-600 text-sm mt-1">
                                    Status: {sessions.find(s => s.sessionId === selectedSessionId)?.sessionStatus} |
                                    Date: {sessions.find(s => s.sessionId === selectedSessionId)?.sessionStartDate}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
