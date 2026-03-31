import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { CalendarCheck, Clock, MapPin, Check, X, Plus } from 'lucide-react';
import { regions } from '../../data/areas';
import { getDashboardData, type Appointment, type AppointmentSlot } from '../../data/mockDashboard';

export function AppointmentsPage() {
  const { regionId, localAreaId } = useParams();
  const region = regions.find(r => r.id === regionId);
  const localArea = region?.localAreas.find(a => a.id === localAreaId);
  const areaName = localArea?.name || 'Area';
  const data = getDashboardData(areaName);

  const [appointments, setAppointments] = useState<Appointment[]>(data.appointments);
  const [slots, setSlots] = useState<AppointmentSlot[]>(data.appointmentSlots);
  const [selectedSlot, setSelectedSlot] = useState<AppointmentSlot | null>(null);
  const [topic, setTopic] = useState('');
  const [tab, setTab] = useState<'upcoming' | 'book'>('upcoming');

  const handleBook = () => {
    if (!selectedSlot || !topic.trim()) return;
    const newAppt: Appointment = {
      id: `a${Date.now()}`,
      date: selectedSlot.date,
      time: selectedSlot.time,
      with: 'Mr. Najeeb Mulla',
      topic,
      status: 'pending',
      location: `NMConnect Office, ${areaName}`,
    };
    setAppointments([newAppt, ...appointments]);
    setSlots(slots.map(s => s.id === selectedSlot.id ? { ...s, available: false } : s));
    setSelectedSlot(null);
    setTopic('');
    setTab('upcoming');
  };

  const handleCancel = (id: string) => {
    setAppointments(appointments.map(a => a.id === id ? { ...a, status: 'cancelled' } : a));
  };

  const statusColors: Record<string, string> = {
    confirmed: 'bg-emerald-500/15 text-emerald-400',
    pending: 'bg-amber-500/15 text-amber-400',
    completed: 'bg-blue-500/15 text-blue-400',
    cancelled: 'bg-red-500/15 text-red-400',
  };

  const availableSlots = slots.filter(s => s.available);
  const slotsByDate = availableSlots.reduce<Record<string, AppointmentSlot[]>>((acc, slot) => {
    if (!acc[slot.date]) acc[slot.date] = [];
    acc[slot.date].push(slot);
    return acc;
  }, {});

  return (
    <div className="p-4 md:p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-white">Appointments</h1>
          <p className="text-sm text-white/40 mt-0.5">Schedule meetings with Team Najeeb Mulla</p>
        </div>
        <button
          onClick={() => setTab('book')}
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium transition-colors"
        >
          <Plus className="w-4 h-4" /> Book Appointment
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-5">
        {(['upcoming', 'book'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`text-sm px-4 py-2 rounded-lg font-medium transition-colors ${
              tab === t ? 'bg-emerald-600 text-white' : 'bg-white/5 text-white/40 hover:text-white/60'
            }`}
          >
            {t === 'upcoming' ? 'My Appointments' : 'Book New'}
          </button>
        ))}
      </div>

      {tab === 'upcoming' && (
        <div className="space-y-3">
          {appointments.map(appt => (
            <div key={appt.id} className="glass rounded-xl p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-blue-600/20 flex items-center justify-center shrink-0">
                    <CalendarCheck className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-white/85">{appt.topic}</h3>
                    <p className="text-xs text-white/40 mt-1 flex items-center gap-3">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {appt.date}, {appt.time}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {appt.location}</span>
                    </p>
                    <p className="text-xs text-white/30 mt-1">With: {appt.with}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] px-2 py-1 rounded-full font-medium capitalize ${statusColors[appt.status]}`}>
                    {appt.status}
                  </span>
                  {(appt.status === 'confirmed' || appt.status === 'pending') && (
                    <button
                      onClick={() => handleCancel(appt.id)}
                      className="text-white/20 hover:text-red-400 transition-colors p-1"
                      title="Cancel"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
          {appointments.length === 0 && (
            <div className="glass rounded-xl p-8 text-center">
              <p className="text-sm text-white/30">No appointments yet. Book your first appointment!</p>
            </div>
          )}
        </div>
      )}

      {tab === 'book' && (
        <div>
          <div className="glass rounded-xl p-5 mb-4">
            <h3 className="text-sm font-semibold text-white/70 mb-1">Meeting Topic</h3>
            <input
              value={topic}
              onChange={e => setTopic(e.target.value)}
              placeholder="What would you like to discuss?"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/40"
            />
          </div>

          <h3 className="text-sm font-semibold text-white/50 mb-3">Available Slots</h3>
          {Object.entries(slotsByDate).map(([date, dateSlots]) => (
            <div key={date} className="mb-4">
              <p className="text-xs font-medium text-white/40 mb-2">{date}</p>
              <div className="flex flex-wrap gap-2">
                {dateSlots.map(slot => (
                  <button
                    key={slot.id}
                    onClick={() => setSelectedSlot(slot)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      selectedSlot?.id === slot.id
                        ? 'bg-emerald-600 text-white ring-2 ring-emerald-400/50'
                        : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/70'
                    }`}
                  >
                    {slot.time}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {selectedSlot && topic.trim() && (
            <div className="glass rounded-xl p-4 mt-4 border border-blue-500/20">
              <p className="text-sm text-white/60 mb-3">
                <strong className="text-white/80">Confirm Booking:</strong> {selectedSlot.date} at {selectedSlot.time}
              </p>
              <p className="text-xs text-white/40 mb-3">Topic: {topic}</p>
              <button
                onClick={handleBook}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
              >
                <Check className="w-4 h-4" /> Confirm Appointment
              </button>
            </div>
          )}

          {availableSlots.length === 0 && (
            <div className="glass rounded-xl p-8 text-center">
              <p className="text-sm text-white/30">No available slots at the moment. Please check back later.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
