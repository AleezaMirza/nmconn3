import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ThumbsUp, Plus, Send, CheckCircle2, Clock, Eye, Sparkles } from 'lucide-react';
import { regions } from '../../data/areas';
import { getDashboardData, type Suggestion } from '../../data/mockDashboard';

export function SuggestionsPage() {
  const { regionId, localAreaId } = useParams();
  const region = regions.find(r => r.id === regionId);
  const localArea = region?.localAreas.find(a => a.id === localAreaId);
  const areaName = localArea?.name || 'Area';
  const data = getDashboardData(areaName);

  const [suggestions, setSuggestions] = useState<Suggestion[]>(data.suggestions);
  const [showNew, setShowNew] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [filter, setFilter] = useState('All');

  const statuses = ['All', 'submitted', 'under_review', 'approved', 'implemented'];
  const statusLabels: Record<string, string> = { submitted: 'Submitted', under_review: 'Under Review', approved: 'Approved', implemented: 'Implemented' };
  const statusColors: Record<string, string> = {
    submitted: 'bg-white/10 text-white/40',
    under_review: 'bg-amber-500/15 text-amber-400',
    approved: 'bg-blue-500/15 text-blue-400',
    implemented: 'bg-emerald-500/15 text-emerald-400',
  };
  const statusIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    submitted: Clock,
    under_review: Eye,
    approved: CheckCircle2,
    implemented: Sparkles,
  };

  const filtered = filter === 'All' ? suggestions : suggestions.filter(s => s.status === filter);
  const sorted = [...filtered].sort((a, b) => b.votes - a.votes);

  const handleSubmit = () => {
    if (!newTitle.trim() || !newDesc.trim()) return;
    const suggestion: Suggestion = {
      id: `sg${Date.now()}`,
      title: newTitle,
      description: newDesc,
      author: 'You',
      authorInitials: 'YU',
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      votes: 1,
      status: 'submitted',
      userVoted: true,
    };
    setSuggestions([suggestion, ...suggestions]);
    setNewTitle(''); setNewDesc('');
    setShowNew(false);
  };

  const handleVote = (id: string) => {
    setSuggestions(suggestions.map(s => {
      if (s.id !== id) return s;
      return s.userVoted
        ? { ...s, votes: s.votes - 1, userVoted: false }
        : { ...s, votes: s.votes + 1, userVoted: true };
    }));
  };

  return (
    <div className="p-4 md:p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-white">Suggestions & Future Plans</h1>
          <p className="text-sm text-white/40 mt-0.5">Submit ideas, vote on initiatives, and shape the future of your community</p>
        </div>
        <button onClick={() => setShowNew(true)} className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium transition-colors">
          <Plus className="w-4 h-4" /> New Suggestion
        </button>
      </div>

      {showNew && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowNew(false)} />
          <div className="relative glass rounded-2xl p-6 w-full max-w-lg bg-[#1a2332]">
            <h3 className="text-lg font-semibold text-white mb-4">Submit a Suggestion</h3>
            <input value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="Your idea in a sentence..."
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/20 mb-3 focus:outline-none" />
            <textarea value={newDesc} onChange={e => setNewDesc(e.target.value)} placeholder="Describe your suggestion in detail. Why is it needed? How will it benefit the community?" rows={4}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/20 mb-4 focus:outline-none resize-none" />
            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowNew(false)} className="text-white/40 hover:text-white text-sm px-4 py-2">Cancel</button>
              <button onClick={handleSubmit} className="bg-emerald-600 hover:bg-emerald-500 text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2">
                <Send className="w-4 h-4" /> Submit
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
        {statuses.map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`text-xs px-3 py-1.5 rounded-full whitespace-nowrap capitalize transition-colors ${filter === s ? 'bg-emerald-600 text-white' : 'bg-white/5 text-white/40'}`}>
            {s === 'under_review' ? 'Under Review' : s}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {sorted.map(suggestion => {
          const StatusIcon = statusIcons[suggestion.status];
          return (
            <div key={suggestion.id} className="glass rounded-xl p-4">
              <div className="flex items-start gap-3">
                <button onClick={() => handleVote(suggestion.id)}
                  className={`flex flex-col items-center min-w-[44px] rounded-lg py-2 transition-colors ${
                    suggestion.userVoted ? 'bg-emerald-600/20 text-emerald-400' : 'bg-white/5 text-white/25 hover:text-white/50'
                  }`}>
                  <ThumbsUp className="w-4 h-4" />
                  <span className="text-sm font-bold mt-0.5">{suggestion.votes}</span>
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-medium text-white/85">{suggestion.title}</h3>
                    <span className={`text-[9px] px-2 py-0.5 rounded-full font-medium flex items-center gap-1 shrink-0 ${statusColors[suggestion.status]}`}>
                      {StatusIcon && <StatusIcon className="w-3 h-3" />}
                      {statusLabels[suggestion.status]}
                    </span>
                  </div>
                  <p className="text-xs text-white/35 line-clamp-2 mb-1.5">{suggestion.description}</p>
                  <p className="text-[10px] text-white/25">
                    <span className="inline-flex items-center gap-1">
                      <span className="w-4 h-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-[7px] font-bold">{suggestion.authorInitials}</span>
                      {suggestion.author}
                    </span>
                    <span className="mx-2">·</span>
                    {suggestion.date}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
