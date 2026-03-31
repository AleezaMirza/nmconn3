import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Clock, MapPin, Users } from 'lucide-react';
import { regions } from '../../data/areas';
import { getDashboardData, type Activity } from '../../data/mockDashboard';

export function ActivitiesPage() {
  const { regionId, localAreaId } = useParams();
  const region = regions.find(r => r.id === regionId);
  const localArea = region?.localAreas.find(a => a.id === localAreaId);
  const areaName = localArea?.name || 'Area';
  const data = getDashboardData(areaName);

  const [activities] = useState<Activity[]>(data.activities);
  const [filter, setFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [registered, setRegistered] = useState<Set<string>>(new Set());

  const categories = ['All', ...new Set(activities.map(a => a.category))];
  const statuses = ['All', 'upcoming', 'ongoing', 'completed'];

  const filtered = activities.filter(a =>
    (filter === 'All' || a.category === filter) &&
    (statusFilter === 'All' || a.status === statusFilter)
  );

  const handleRegister = (id: string) => {
    setRegistered(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const statusColors: Record<string, string> = {
    upcoming: 'bg-sky-500/15 text-sky-400',
    ongoing: 'bg-amber-500/15 text-amber-400',
    completed: 'bg-emerald-500/15 text-emerald-400',
  };

  if (selectedActivity) {
    const a = selectedActivity;
    return (
      <div className="p-4 md:p-6 animate-fade-in">
        <button onClick={() => setSelectedActivity(null)} className="text-sm text-blue-400 hover:text-blue-300 mb-4">
          ← Back to Activities
        </button>
        <div className="glass rounded-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600/30 to-purple-600/20 p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">{a.icon}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium capitalize ${statusColors[a.status]}`}>{a.status}</span>
            </div>
            <h1 className="text-2xl font-bold text-white">{a.title}</h1>
          </div>
          <div className="p-6">
            <p className="text-sm text-white/60 leading-relaxed mb-6">{a.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="glass rounded-lg p-3">
                <p className="text-[10px] text-white/30 mb-1">Date & Time</p>
                <p className="text-sm text-white/70 flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {a.date}, {a.time}</p>
              </div>
              <div className="glass rounded-lg p-3">
                <p className="text-[10px] text-white/30 mb-1">Location</p>
                <p className="text-sm text-white/70 flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {a.location}</p>
              </div>
              <div className="glass rounded-lg p-3">
                <p className="text-[10px] text-white/30 mb-1">Attendees</p>
                <p className="text-sm text-white/70 flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {a.attendees || 0} registered</p>
              </div>
            </div>
            {a.status !== 'completed' && (
              <button
                onClick={() => handleRegister(a.id)}
                className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  registered.has(a.id)
                    ? 'bg-emerald-700 text-white'
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                }`}
              >
                {registered.has(a.id) ? '✓ Registered' : 'Register Now'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 animate-fade-in">
      <div className="mb-5">
        <h1 className="text-xl font-bold text-white">Activities & Events</h1>
        <p className="text-sm text-white/40 mt-0.5">Discover and participate in community programs</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-2">
        {categories.map(cat => (
          <button key={cat} onClick={() => setFilter(cat)}
            className={`text-xs px-3 py-1.5 rounded-full transition-colors ${filter === cat ? 'bg-emerald-600 text-white' : 'bg-white/5 text-white/40 hover:text-white/60'}`}
          >{cat}</button>
        ))}
      </div>
      <div className="flex gap-2 mb-5">
        {statuses.map(s => (
          <button key={s} onClick={() => setStatusFilter(s)}
            className={`text-[10px] px-2.5 py-1 rounded-full capitalize transition-colors ${statusFilter === s ? 'bg-white/15 text-white/80' : 'bg-white/5 text-white/30'}`}
          >{s}</button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.map(activity => (
          <button
            key={activity.id}
            onClick={() => setSelectedActivity(activity)}
            className="glass glass-hover rounded-xl p-4 text-left transition-all duration-200 hover:scale-[1.005]"
          >
            <div className="flex items-start gap-3">
              <div className="text-2xl shrink-0">{activity.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm font-medium text-white/85 truncate">{activity.title}</h3>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium capitalize shrink-0 ${statusColors[activity.status]}`}>{activity.status}</span>
                </div>
                <p className="text-xs text-white/35 line-clamp-2 mb-2">{activity.description}</p>
                <div className="flex items-center gap-3 text-[10px] text-white/25">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {activity.date}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {activity.location}</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
