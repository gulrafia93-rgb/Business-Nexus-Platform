import { AvailabilitySlot, MeetingRequest } from '../types';

// Initial dummy data for slots
export const initialAvailabilitySlots: AvailabilitySlot[] = [
  {
    id: 'slot-1',
    userId: 'user-investor', // matches mock investor ids
    start: '2026-06-18T10:00:00Z',
    end: '2026-06-18T11:00:00Z',
  },
  {
    id: 'slot-2',
    userId: 'user-investor',
    start: '2026-06-19T14:00:00Z',
    end: '2026-06-19T15:00:00Z',
  }
];

// Initial dummy data for incoming/outgoing meeting actions
export const initialMeetingRequests: MeetingRequest[] = [
  {
    id: 'meet-1',
    title: 'Seed Round Pitch Presentation',
    senderId: 'user-entrepreneur',
    senderName: 'Alex Riverway (TechStart)',
    senderRole: 'entrepreneur',
    receiverId: 'user-investor',
    start: '2026-06-20T09:00:00Z',
    end: '2026-06-20T10:00:00Z',
    status: 'pending',
    notes: 'Would love to discuss our Q2 traction and metrics.'
  }
];