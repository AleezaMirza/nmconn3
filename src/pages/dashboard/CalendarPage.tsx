import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Clock, MapPin } from 'lucide-react';
import { regions } from '../../data/areas';
import { getDashboardData } from '../../data/mockDashboard';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function CalendarPage() {
  const { regionId, localAreaId } = useParams();
  const region = regions.find(r => r.id === regionId);
  const localArea = region?.localAreas.find(a => a.id === localAreaId);
  const areaName = localArea?.name || 'Area';
  const data = getDashboardData(areaName);

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  // Combine activities and meetings for calendar events
  const events = [
    ...data.activities.map(a => ({ ...a, type: 'activity' as const })),
    ...data.meetings.map(m => ({ ...m, type: 'meeting' as const })),
  ];

  const getEventsForDay = (day: number) => {
    return events.filter(e => {
      const dateStr = e.date;
      const dayNum = parseInt(dateStr.split(' ')[0]);
      const monthStr = dateStr.split(' ')[1]?.toLowerCase();
      const monthIndex = MONTHS.findIndex(m => m.toLowerCase().startsWith(monthStr?.slice(0, 3) || ''));
      return dayNum === day && monthIndex === month;
    });
  };

  const selectedEvents = selectedDate ? getEventsForDay(selectedDate.getDate()) : [];

  return (
    <div className="p-5 md:p-6 animate-fade-in">
      <div className="mb-5">
        <h1 className="text-xl font-semibold text-white">Calendar</h1>
        <p className="text-sm text-white/40 mt-0.5">View all scheduled activities and meetings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Calendar */}
        <div className="lg:col-span-2 bg-white/[0.02] border border-white/5 rounded-xl p-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium text-white">{MONTHS[month]} {year}</h2>
            <div className="flex gap-1">
              <button onClick={prevMonth} className="p-2 rounded-lg hover:bg-white/5 text-white/40 hover:text-white/70 transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button onClick={nextMonth} className="p-2 rounded-lg hover:bg-white/5 text-white/40 hover:text-white/70 transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Days header */}
          <div className="grid grid-cols-7 mb-2">
            {DAYS.map(day => (
              <div key={day} className="text-center text-xs text-white/30 py-2">{day}</div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square" />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const dayEvents = getEventsForDay(day);
              const isToday = new Date().getDate() === day && new Date().getMonth() === month && new Date().getFullYear() === year;
              const isSelected = selectedDate?.getDate() === day && selectedDate?.getMonth() === month;

              return (
                <button
                  key={day}
                  onClick={() => setSelectedDate(new Date(year, month, day))}
                  className={`aspect-square rounded-lg flex flex-col items-center justify-center relative transition-colors ${
                    isSelected ? 'bg-emerald-600 text-white' :
                    isToday ? 'bg-emerald-500/20 text-emerald-400' :
                    'hover:bg-white/5 text-white/60'
                  }`}
                >
                  <span className="text-sm">{day}</span>
                  {dayEvents.length > 0 && (
                    <div className="flex gap-0.5 mt-0.5">
                      {dayEvents.slice(0, 3).map((e, ei) => (
                        <div key={ei} className={`w-1 h-1 rounded-full ${e.type === 'activity' ? 'bg-emerald-400' : 'bg-blue-400'}`} />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/5">
            <div className="flex items-center gap-2 text-xs text-white/40">
              <div className="w-2 h-2 rounded-full bg-emerald-400" /> Activities
            </div>
            <div className="flex items-center gap-2 text-xs text-white/40">
              <div className="w-2 h-2 rounded-full bg-blue-400" /> Meetings
            </div>
          </div>
        </div>

        {/* Selected day events */}
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4">
          <h3 className="text-sm font-medium text-white/70 mb-3">
            {selectedDate ? `${MONTHS[selectedDate.getMonth()]} ${selectedDate.getDate()}, ${selectedDate.getFullYear()}` : 'Select a date'}
          </h3>
          
          {selectedDate && selectedEvents.length === 0 && (
            <p className="text-sm text-white/30">No events scheduled</p>
          )}

          <div className="space-y-3">
            {selectedEvents.map((event, i) => (
              <div key={i} className={`p-3 rounded-lg ${event.type === 'activity' ? 'bg-emerald-500/10' : 'bg-blue-500/10'}`}>
                <p className={`text-[10px] font-medium uppercase ${event.type === 'activity' ? 'text-emerald-400' : 'text-blue-400'}`}>
                  {event.type}
                </p>
                <p className="text-sm text-white/80 mt-1">{event.title}</p>
                <div className="flex items-center gap-3 mt-2 text-[11px] text-white/40">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {event.time}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {event.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
