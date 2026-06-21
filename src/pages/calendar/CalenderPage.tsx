import React, { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

// Layout UI elements
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

import { initialAvailabilitySlots, initialMeetingRequests } from '../../data/meetings';
import { AvailabilitySlot, MeetingRequest } from '../../types';

export const CalendarPage: React.FC = () => {
  // Sync Availability Slots state
  const [slots, setSlots] = useState<AvailabilitySlot[]>(() => {
    const saved = localStorage.getItem('nexus_slots');
    return saved ? JSON.parse(saved) : initialAvailabilitySlots;
  });

  // Sync Meeting Requests state
  const [meetings, setMeetings] = useState<MeetingRequest[]>(() => {
    const saved = localStorage.getItem('nexus_meetings');
    return saved ? JSON.parse(saved) : initialMeetingRequests;
  });

  // Persist states across system globally
  useEffect(() => {
    localStorage.setItem('nexus_slots', JSON.stringify(slots));
  }, [slots]);

  useEffect(() => {
    localStorage.setItem('nexus_meetings', JSON.stringify(meetings));
  }, [meetings]);


  // FEATURE 1: Add / Modify / Delete Availability Slots
  const handleDateSelect = (selectInfo: any) => {
    // Creating a crisp, non-blocking flow using HTML confirm
    const confirmCreation = window.confirm(
      `Mark this slot available?\nFrom: ${new Date(selectInfo.startStr).toLocaleString()}\nTo: ${new Date(selectInfo.endStr).toLocaleString()}`
    );
    
    if (confirmCreation) {
      const newSlot: AvailabilitySlot = {
        id: `slot-${Date.now()}`,
        userId: 'current-user', 
        start: selectInfo.startStr,
        end: selectInfo.endStr,
      };
      setSlots((prev) => [...prev, newSlot]);
    }
    selectInfo.view.calendar.unselect(); // clear selection highlighting
  };

  // Modifying/Deleting slots on click
  const handleEventClick = (clickInfo: any) => {
    // If user clicks on an availability slot, give option to remove it
    if (clickInfo.event.id.startsWith('slot-')) {
      const confirmRemove = window.confirm('Do you want to remove this availability slot?');
      if (confirmRemove) {
        setSlots((prev) => prev.filter((s) => s.id !== clickInfo.event.id));
        clickInfo.event.remove();
      }
    }
  };


  // FEATURE 2: Accept / Decline Meeting Requests
  const handleUpdateStatus = (id: string, status: 'accepted' | 'declined') => {
    setMeetings((prev) => 
      prev.map((m) => (m.id === id ? { ...m, status } : m))
    );
  };


  // FEATURE 3: Structural Mapping to FullCalendar Engine
  const calendarEvents = [
    // Visual map for open slots
    ...slots.map(s => ({
      id: s.id,
      title: '🟢 Open Availability Slot',
      start: s.start,
      end: s.end,
      backgroundColor: '#10B981',
      borderColor: '#059669',
      textColor: '#FFFFFF',
    })),
    // Visual map for confirmed meetings
    ...meetings.filter(m => m.status === 'accepted').map(m => ({
      id: m.id,
      title: `🤝 Confirmed: ${m.title}`,
      start: m.start,
      end: m.end,
      backgroundColor: '#2563EB',
      borderColor: '#1D4ED8',
      textColor: '#FFFFFF',
    }))
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">
      
      {/* Action Sidebar: Meeting Requests Board */}
      <div className="lg:col-span-1 space-y-4">
        <div className="border-b border-gray-100 pb-3">
          <h2 className="text-xl font-bold text-gray-900">Meeting Board</h2>
          <p className="text-xs text-gray-500 mt-1">Manage processing action requests</p>
        </div>
        
        <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-1">
          {meetings.filter(m => m.status === 'pending').length === 0 ? (
            <div className="text-center py-6 bg-gray-50 rounded-xl border border-dashed border-gray-200 p-4">
              <p className="text-sm font-medium text-gray-400">No actions pending</p>
              <p className="text-xs text-gray-400 mt-0.5">All incoming sync requests clear.</p>
            </div>
          ) : (
            meetings.filter(m => m.status === 'pending').map(req => (
              <Card key={req.id} className="p-4 border border-gray-200 bg-white shadow-sm rounded-xl">
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="warning" className="bg-amber-50 text-amber-700 border border-amber-200 text-[10px] px-2 py-0.5">
                    Pending Review
                  </Badge>
                </div>
                <h4 className="font-bold text-sm text-gray-900 leading-snug">{req.title}</h4>
                <p className="text-xs text-gray-600 mt-1">From: <span className="font-semibold">{req.senderName}</span></p>
                
                {req.notes && (
                  <p className="text-xs italic text-gray-500 bg-gray-50 p-2 rounded-lg mt-2 border border-gray-100">
                    "{req.notes}"
                  </p>
                )}
                
                {/* Micro Action Buttons Block */}
                <div className="grid grid-cols-2 gap-2 mt-4">
                  <Button 
                    size="sm" 
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs py-1.5 font-medium rounded-lg shadow-sm transition-colors"
                    onClick={() => handleUpdateStatus(req.id, 'accepted')}
                  >
                    Accept
                  </Button>
                  <Button 
                    size="sm" 
                    className="bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs py-1.5 font-medium rounded-lg transition-colors"
                    onClick={() => handleUpdateStatus(req.id, 'declined')}
                  >
                    Decline
                  </Button>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>

      {/* Main Interactive Interactive Calendar UI Area */}
      <div className="lg:col-span-3 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="mb-4 flex items-center justify-between bg-slate-50 p-2.5 rounded-lg border border-slate-100">
          <div className="flex items-center space-x-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-xs font-medium text-slate-600">
              <span className="font-bold text-slate-900">Developer Hint:</span> Drag/Click timeline fields to toggle availability. Click blocks to remove.
            </p>
          </div>
        </div>

        <div className="calendar-container-override">
          <FullCalendar
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            initialView="timeGridWeek"
            headerToolbar={{
              left: 'prev,next today',
              center: 'title',
              right: 'dayGridMonth,timeGridWeek,timeGridDay'
            }}
            editable={true}
            selectable={true}
            selectMirror={true}
            dayMaxEvents={true}
            weekends={true}
            events={calendarEvents}
            select={handleDateSelect}
            eventClick={handleEventClick}
            height="70vh"
          />
        </div>
      </div>
      
    </div>
  );
};