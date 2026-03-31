import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ThumbsUp, Clock, MapPin, Plus, Send } from 'lucide-react';
import { regions } from '../../data/areas';
import { getDashboardData, type AreaIssue } from '../../data/mockDashboard';

export function AreaIssuesPage() {
  const { regionId, localAreaId } = useParams();
  const region = regions.find(r => r.id === regionId);
  const localArea = region?.localAreas.find(a => a.id === localAreaId);
  const areaName = localArea?.name || 'Area';
  const data = getDashboardData(areaName);

  const [issues, setIssues] = useState<AreaIssue[]>(data.areaIssues);
  const [showNew, setShowNew] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newCategory, setNewCategory] = useState('Infrastructure');
  const [filter, setFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'recent' | 'votes'>('votes');

  const categories = ['Infrastructure', 'Drainage', 'Traffic', 'Noise', 'Health Hazard', 'Other'];
  const statuses = ['All', 'reported', 'acknowledged', 'in_progress', 'resolved'];
  const statusLabels: Record<string, string> = { reported: 'Reported', acknowledged: 'Acknowledged', in_progress: 'In Progress', resolved: 'Resolved' };
  const statusColors: Record<string, string> = {
    reported: 'bg-amber-500/15 text-amber-400',
    acknowledged: 'bg-sky-500/15 text-sky-400',
    in_progress: 'bg-blue-500/15 text-blue-400',
    resolved: 'bg-emerald-500/15 text-emerald-400',
  };

  let filtered = filter === 'All' ? issues : issues.filter(i => i.status === filter);
  if (sortBy === 'votes') filtered = [...filtered].sort((a, b) => b.upvotes - a.upvotes);

  const handleSubmit = () => {
    if (!newTitle.trim() || !newDesc.trim()) return;
    const issue: AreaIssue = {
      id: `ai${Date.now()}`,
      title: newTitle,
      description: newDesc,
      location: newLocation || areaName,
      category: newCategory,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      status: 'reported',
      upvotes: 1,
      userVoted: true,
    };
    setIssues([issue, ...issues]);
    setNewTitle(''); setNewDesc(''); setNewLocation('');
    setShowNew(false);
  };

  const handleUpvote = (id: string) => {
    setIssues(issues.map(i => {
      if (i.id !== id) return i;
      return i.userVoted
        ? { ...i, upvotes: i.upvotes - 1, userVoted: false }
        : { ...i, upvotes: i.upvotes + 1, userVoted: true };
    }));
  };

  return (
    <div className="p-4 md:p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-white">Area-Specific Issues</h1>
          <p className="text-sm text-white/40 mt-0.5">Report and upvote local problems. Issues with more support get prioritized.</p>
        </div>
        <button onClick={() => setShowNew(true)} className="bg-pink-600 hover:bg-pink-500 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium transition-colors">
          <Plus className="w-4 h-4" /> Report Issue
        </button>
      </div>

      {showNew && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowNew(false)} />
          <div className="relative glass rounded-2xl p-6 w-full max-w-lg bg-[#1a2332]">
            <h3 className="text-lg font-semibold text-white mb-4">Report Area Issue</h3>
            <select value={newCategory} onChange={e => setNewCategory(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white mb-3 focus:outline-none">
              {categories.map(c => <option key={c} value={c} className="bg-[#1a2332]">{c}</option>)}
            </select>
            <input value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="Issue title..."
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/20 mb-3 focus:outline-none" />
            <textarea value={newDesc} onChange={e => setNewDesc(e.target.value)} placeholder="Describe the issue..." rows={3}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/20 mb-3 focus:outline-none resize-none" />
            <input value={newLocation} onChange={e => setNewLocation(e.target.value)} placeholder="Exact location..."
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/20 mb-4 focus:outline-none" />
            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowNew(false)} className="text-white/40 hover:text-white text-sm px-4 py-2">Cancel</button>
              <button onClick={handleSubmit} className="bg-pink-600 hover:bg-pink-500 text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2">
                <Send className="w-4 h-4" /> Submit
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2 mb-5">
        {statuses.map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`text-xs px-3 py-1.5 rounded-full capitalize transition-colors ${filter === s ? 'bg-blue-600 text-white' : 'bg-white/5 text-white/40'}`}>
            {s === 'in_progress' ? 'In Progress' : s}
          </button>
        ))}
        <div className="ml-auto flex gap-1">
          {(['votes', 'recent'] as const).map(s => (
            <button key={s} onClick={() => setSortBy(s)}
              className={`text-[10px] px-2 py-1 rounded capitalize transition-colors ${sortBy === s ? 'bg-white/10 text-white/60' : 'text-white/25'}`}>
              {s === 'votes' ? 'Most Voted' : 'Recent'}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {filtered.map(issue => (
          <div key={issue.id} className="glass rounded-xl p-4">
            <div className="flex items-start gap-3">
              <button onClick={() => handleUpvote(issue.id)}
                className={`flex flex-col items-center min-w-[44px] rounded-lg py-2 transition-colors ${
                  issue.userVoted ? 'bg-blue-600/20 text-blue-400' : 'bg-white/5 text-white/25 hover:text-white/50'
                }`}>
                <ThumbsUp className="w-4 h-4" />
                <span className="text-sm font-bold mt-0.5">{issue.upvotes}</span>
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm font-medium text-white/85">{issue.title}</h3>
                  <span className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${statusColors[issue.status]}`}>
                    {statusLabels[issue.status]}
                  </span>
                </div>
                <p className="text-xs text-white/35 line-clamp-2 mb-1.5">{issue.description}</p>
                <div className="flex items-center gap-3 text-[10px] text-white/25">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {issue.location}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {issue.date}</span>
                  <span className="bg-white/5 px-1.5 py-0.5 rounded">{issue.category}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
