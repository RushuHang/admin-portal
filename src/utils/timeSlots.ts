import type { TimeSlot } from '../types/session';

export const TIME_SLOTS: TimeSlot[] = [
  { id: 'morning', label: '09:00 - 12:00', startHour: 9, endHour: 12 },
  { id: 'afternoon', label: '12:00 - 15:00', startHour: 12, endHour: 15 },
  { id: 'evening', label: '15:00 - 18:00', startHour: 15, endHour: 18 },
  { id: 'night', label: '18:00 - 21:00', startHour: 18, endHour: 21 }
];

export const getTimeSlotForHour = (hour: number): TimeSlot | null => {
  return TIME_SLOTS.find(slot => hour >= slot.startHour && hour < slot.endHour) || null;
};

export const getStatusColor = (status: string): { bg: string; border: string; text: string } => {
  switch (status) {
    case 'PREPARED':
      return { bg: '#e0f2fe', border: '#0284c7', text: '#0c4a6e' };
    case 'ACTIVE':
      return { bg: '#dcfce7', border: '#16a34a', text: '#14532d' };
    case 'COMPLETED':
      return { bg: '#f3e8ff', border: '#9333ea', text: '#581c87' };
    case 'CANCELLED':
      return { bg: '#fee2e2', border: '#dc2626', text: '#7f1d1d' };
    default:
      return { bg: '#f1f5f9', border: '#64748b', text: '#334155' };
  }
};