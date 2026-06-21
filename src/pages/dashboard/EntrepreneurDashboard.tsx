import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Calendar, Users, Briefcase, TrendingUp, Clock, User } from 'lucide-react';
import { initialMeetingRequests } from '../../data/meetings';
import { MeetingRequest } from '../../types';

export const EntrepreneurDashboard: React.FC = () => {
  const { user } = useAuth();
  const [meetings, setMeetings] = useState<MeetingRequest[]>([]);

  // Local Storage se live meetings data fetch karna
  useEffect(() => {
    const savedMeetings = localStorage.getItem('nexus_meetings');
    if (savedMeetings) {
      setMeetings(JSON.parse(savedMeetings));
    } else {
      // Agar local storage khali hai toh initial data set karein
      setMeetings(initialMeetingRequests);
      localStorage.setItem('nexus_meetings', JSON.stringify(initialMeetingRequests));
    }
  }, []);

  // Sirf confirmed ('accepted') meetings ko filter karna
  const confirmedMeetings = meetings.filter(m => m.status === 'accepted');
  
  // Pending collaborations requests count
  const pendingCount = meetings.filter(m => m.status === 'pending').length;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome, {user?.name || 'Sarah Johnson'}</h1>
        <p className="text-sm text-gray-500">Here's what's happening with your startup today</p>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-amber-50 rounded-lg text-amber-600">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Pending Requests</p>
            <h3 className="text-2xl font-bold text-gray-900">{pendingCount}</h3>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-emerald-50 rounded-lg text-emerald-600">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Connections</p>
            <h3 className="text-2xl font-bold text-gray-900">24</h3>
          </div>
        </div>

        {/* Dynamic Counter Card */}
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Upcoming Meetings</p>
            <h3 className="text-2xl font-bold text-gray-900">{confirmedMeetings.length}</h3>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-purple-50 rounded-lg text-purple-600">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Profile Views</p>
            <h3 className="text-2xl font-bold text-gray-900">142</h3>
          </div>
        </div>
      </div>

      {/* Main Sections: Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Content & Schedules */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Confirmed Meetings Display Section */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <Calendar size={18} className="text-blue-600" /> Confirmed Schedule
              </h3>
              <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full">
                Live Sync
              </span>
            </div>

            {confirmedMeetings.length === 0 ? (
              <div className="text-center py-8 border border-dashed border-gray-200 rounded-xl bg-gray-50">
                <p className="text-sm text-gray-400">No confirmed meetings found.</p>
                <p className="text-xs text-gray-400 mt-1">Accept requests from the Meeting Board inside Calendar page.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {confirmedMeetings.map(meeting => (
                  <div 
                    key={meeting.id} 
                    className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-slate-50 border border-gray-100 rounded-xl hover:shadow-sm transition-shadow"
                  >
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-gray-900">{meeting.title}</h4>
                      <p className="text-xs text-gray-500 flex items-center gap-1">
                        <User size={13} /> Pitching with: <span className="font-medium text-gray-700">{meeting.senderName}</span>
                      </p>
                      {meeting.notes && (
                        <p className="text-xs italic text-gray-400 mt-1 max-w-md">"{meeting.notes}"</p>
                      )}
                    </div>
                    <div className="mt-3 sm:mt-0 text-left sm:text-right">
                      <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-md border border-emerald-100 inline-block">
                        📅 {new Date(meeting.start).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                      </span>
                      <span className="text-xs font-medium text-gray-500 block mt-1">
                        ⏰ {new Date(meeting.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Place your existing Collaboration Requests here */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm opacity-60">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Other Components</h3>
            <p className="text-xs text-gray-400">Your existing feeds and dynamic elements will remain structural here.</p>
          </div>

        </div>

        {/* Right Column: Sidebar Feeds */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-bold text-gray-900 text-base mb-4">Recommended Investors</h3>
            <p className="text-xs text-gray-400">Michael Rodriguez and other system profiles.</p>
          </div>
        </div>

      </div>
    </div>
  );
};