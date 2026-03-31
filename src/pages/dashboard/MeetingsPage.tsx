import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Clock, MapPin, Users, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';
import { regions } from '../../data/areas';
import { getDashboardData, type Meeting } from '../../data/mockDashboard';

export function MeetingsPage() {
  const { regionId, localAreaId } = useParams();
  const region = regions.find(r => r.id === regionId);
  const localArea = region?.localAreas.find(a => a.id === localAreaId);
  const areaName = localArea?.name || 'Area';
  const data = getDashboardData(areaName);

  const [meetings] = useState<Meeting[]>(data.meetings);
  const [expandedId, setExpandedId] = useState<string | null>(meetings[0]?.id || null);
  const [tab, setTab] = useState<'upcoming' | 'completed'>('upcoming');
  const [rsvp, setRsvp] = useState<Set<string>>(new Set());

  const filtered = meetings.filter(m => m.status === tab);

  const handleRsvp = (id: string) => {
    setRsvp(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  return (
    <div className="p-4 md:p-6 animate-fade-in">
      <div className="mb-5">
        <h1 className="text-xl font-bold text-white">Community Meetings</h1>
        <p className="text-sm text-white/40 mt-0.5">Stay informed about ward meetings and community decisions</p>
      </div>

      <div className="flex gap-2 mb-5">
        {(['upcoming', 'completed'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`text-sm px-4 py-2 rounded-lg font-medium capitalize transition-colors ${tab === t ? 'bg-emerald-600 text-white' : 'bg-white/5 text-white/40'}`}>
            {t} ({meetings.filter(m => m.status === t).length})
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map(meeting => {
          const isExpanded = expandedId === meeting.id;
          return (
            <div key={meeting.id} className="glass rounded-2xl overflow-hidden">
              <button
                onClick={() => setExpandedId(isExpanded ? null : meeting.id)}
                className="w-full p-5 text-left flex items-center gap-4 hover:bg-white/[0.02] transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex flex-col items-center justify-center shrink-0">
                  <span className="text-[9px] text-blue-400 uppercase">{meeting.date.split(' ')[1]?.slice(0, 3)}</span>
                  <span className="text-lg font-bold text-white">{meeting.date.split(' ')[0]}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-white/90">{meeting.title}</h3>
                  <div className="flex items-center gap-3 text-[10px] text-white/30 mt-1">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {meeting.time}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {meeting.location}</span>
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {meeting.attendees} attending</span>
                  </div>
                </div>
                <div className="text-white/20">
                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              {isExpanded && (
                <div className="px-5 pb-5 animate-fade-in">
                  <div className="border-t border-white/5 pt-4">
                    <h4 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-3">Agenda</h4>
                    <div className="space-y-2">
                      {meeting.agenda.map((item, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <span className="w-5 h-5 rounded-full bg-blue-600/20 text-blue-400 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <p className="text-sm text-white/60">{item}</p>
                        </div>
                      ))}
                    </div>

                    {meeting.status === 'upcoming' && (
                      <button
                        onClick={() => handleRsvp(meeting.id)}
                        className={`mt-4 px-5 py-2 rounded-xl text-sm font-medium transition-colors ${
                          rsvp.has(meeting.id)
                            ? 'bg-emerald-700 text-white'
                            : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                        }`}
                      >
                        {rsvp.has(meeting.id) ? (
                          <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> RSVP Confirmed</span>
                        ) : 'RSVP - I\'ll Attend'}
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
