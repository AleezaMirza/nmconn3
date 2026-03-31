import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ThumbsUp, Clock, MapPin, Plus, Send } from 'lucide-react';
import { regions } from '../../data/areas';
import { getDashboardData, type Concern } from '../../data/mockDashboard';

export function ConcernsPage() {
  const { regionId, localAreaId } = useParams();
  const region = regions.find(r => r.id === regionId);
  const localArea = region?.localAreas.find(a => a.id === localAreaId);
  const areaName = localArea?.name || 'Area';
  const data = getDashboardData(areaName);

  const [concerns, setConcerns] = useState<Concern[]>(data.concerns);
  const [showNew, setShowNew] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newCategory, setNewCategory] = useState('Infrastructure');
  const [filter, setFilter] = useState('All');

  const categories = ['Infrastructure', 'Sanitation', 'Roads', 'Water', 'Safety', 'Other'];
  const statuses = ['All', 'open', 'in_progress', 'resolved'];

  const filtered = filter === 'All' ? concerns : concerns.filter(c => c.status === filter);

  const handleSubmit = () => {
    if (!newTitle.trim() || !newDesc.trim()) return;
    const concern: Concern = {
      id: `c${Date.now()}`,
      title: newTitle,
      description: newDesc,
      location: newLocation || areaName,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      status: 'open',
      category: newCategory,
      upvotes: 0,
      userVoted: false,
    };
    setConcerns([concern, ...concerns]);
    setNewTitle(''); setNewDesc(''); setNewLocation('');
    setShowNew(false);
  };

  const handleUpvote = (id: string) => {
    setConcerns(concerns.map(c => {
      if (c.id !== id) return c;
      return c.userVoted
        ? { ...c, upvotes: c.upvotes - 1, userVoted: false }
        : { ...c, upvotes: c.upvotes + 1, userVoted: true };
    }));
  };

  const statusColors: Record<string, { badge: string; dot: string }> = {
    open: { badge: 'bg-amber-500/15 text-amber-400', dot: 'bg-amber-400' },
    in_progress: { badge: 'bg-blue-500/15 text-blue-400', dot: 'bg-blue-400' },
    resolved: { badge: 'bg-emerald-500/15 text-emerald-400', dot: 'bg-emerald-400' },
  };

  const statusLabel: Record<string, string> = { open: 'Open', in_progress: 'In Progress', resolved: 'Resolved' };

  return (
    <div className="p-4 md:p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-white">Raise Concerns</h1>
          <p className="text-sm text-white/40 mt-0.5">Report issues and track their resolution</p>
        </div>
        <button onClick={() => setShowNew(true)} className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium transition-colors">
          <Plus className="w-4 h-4" /> Report Issue
        </button>
      </div>

      {/* New Concern Modal */}
      {showNew && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowNew(false)} />
          <div className="relative glass rounded-2xl p-6 w-full max-w-lg bg-[#1a2332]">
            <h3 className="text-lg font-semibold text-white mb-4">Report a Concern</h3>
            <select value={newCategory} onChange={e => setNewCategory(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white mb-3 focus:outline-none">
              {categories.map(c => <option key={c} value={c} className="bg-[#1a2332]">{c}</option>)}
            </select>
            <input value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="Issue title..."
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/20 mb-3 focus:outline-none" />
            <textarea value={newDesc} onChange={e => setNewDesc(e.target.value)} placeholder="Describe the issue in detail..." rows={3}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/20 mb-3 focus:outline-none resize-none" />
            <input value={newLocation} onChange={e => setNewLocation(e.target.value)} placeholder="Exact location..."
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/20 mb-4 focus:outline-none" />
            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowNew(false)} className="text-white/40 hover:text-white text-sm px-4 py-2">Cancel</button>
              <button onClick={handleSubmit} className="bg-red-600 hover:bg-red-500 text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2">
                <Send className="w-4 h-4" /> Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Status filter */}
      <div className="flex gap-2 mb-5">
        {statuses.map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`text-xs px-3 py-1.5 rounded-full capitalize transition-colors ${filter === s ? 'bg-blue-600 text-white' : 'bg-white/5 text-white/40 hover:text-white/60'}`}>
            {s === 'in_progress' ? 'In Progress' : s}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {filtered.map(concern => {
          const sc = statusColors[concern.status];
          return (
            <div key={concern.id} className="glass rounded-xl p-4 transition-all hover:border-white/10">
              <div className="flex items-start gap-3">
                <button
                  onClick={() => handleUpvote(concern.id)}
                  className={`flex flex-col items-center min-w-[40px] rounded-lg py-1.5 transition-colors ${
                    concern.userVoted ? 'bg-blue-600/20 text-blue-400' : 'bg-white/5 text-white/25 hover:text-white/50'
                  }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span className="text-xs font-bold mt-0.5">{concern.upvotes}</span>
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-medium text-white/85">{concern.title}</h3>
                    <span className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${sc.badge}`}>
                      {statusLabel[concern.status]}
                    </span>
                  </div>
                  <p className="text-xs text-white/35 line-clamp-2 mb-1.5">{concern.description}</p>
                  <div className="flex items-center gap-3 text-[10px] text-white/25">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {concern.location}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {concern.date}</span>
                    <span className="bg-white/5 px-1.5 py-0.5 rounded">{concern.category}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
