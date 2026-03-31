import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Clock, CheckCircle2 } from 'lucide-react';
import { regions } from '../../data/areas';
import { getDashboardData, type Poll } from '../../data/mockDashboard';

export function PollsPage() {
  const { regionId, localAreaId } = useParams();
  const region = regions.find(r => r.id === regionId);
  const localArea = region?.localAreas.find(a => a.id === localAreaId);
  const areaName = localArea?.name || 'Area';
  const data = getDashboardData(areaName);

  const [polls, setPolls] = useState<Poll[]>(data.polls);
  const [tab, setTab] = useState<'active' | 'ended'>('active');

  const filtered = polls.filter(p => p.status === tab);

  const handleVote = (pollId: string, optionId: string) => {
    setPolls(polls.map(p => {
      if (p.id !== pollId || p.userVoted) return p;
      return {
        ...p,
        userVoted: optionId,
        totalVotes: p.totalVotes + 1,
        options: p.options.map(o => o.id === optionId ? { ...o, votes: o.votes + 1 } : o),
      };
    }));
  };

  return (
    <div className="p-4 md:p-6 animate-fade-in">
      <div className="mb-5">
        <h1 className="text-xl font-bold text-white">Opinion Polls</h1>
        <p className="text-sm text-white/40 mt-0.5">Your opinion matters! Vote on community decisions</p>
      </div>

      <div className="flex gap-2 mb-5">
        {(['active', 'ended'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`text-sm px-4 py-2 rounded-lg font-medium capitalize transition-colors ${tab === t ? 'bg-emerald-600 text-white' : 'bg-white/5 text-white/40'}`}>
            {t} ({polls.filter(p => p.status === t).length})
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map(poll => {
          const hasVoted = poll.userVoted !== null && poll.userVoted !== undefined;
          const showResults = hasVoted || poll.status === 'ended';

          return (
            <div key={poll.id} className="glass rounded-2xl p-5">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-sm font-semibold text-white/90">{poll.question}</h3>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium shrink-0 ml-3 ${
                  poll.status === 'active' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-white/10 text-white/30'
                }`}>
                  {poll.status === 'active' ? 'Active' : 'Ended'}
                </span>
              </div>

              <p className="text-[11px] text-white/30 mb-4 flex items-center gap-2">
                <Clock className="w-3 h-3" />
                {poll.totalVotes} votes · {poll.status === 'active' ? `Ends ${poll.endDate}` : `Ended ${poll.endDate}`}
              </p>

              <div className="space-y-2">
                {poll.options.map(option => {
                  const pct = poll.totalVotes > 0 ? Math.round((option.votes / poll.totalVotes) * 100) : 0;
                  const isSelected = poll.userVoted === option.id;

                  return (
                    <button
                      key={option.id}
                      onClick={() => !showResults && poll.status === 'active' && handleVote(poll.id, option.id)}
                      disabled={showResults || poll.status === 'ended'}
                      className={`w-full text-left relative rounded-xl overflow-hidden transition-all ${
                        showResults ? '' : 'hover:bg-white/10 cursor-pointer'
                      } ${isSelected ? 'ring-1 ring-blue-400/40' : ''}`}
                    >
                      {showResults && (
                        <div
                          className={`absolute inset-0 ${isSelected ? 'bg-emerald-600/20' : 'bg-white/5'} transition-all duration-500`}
                          style={{ width: `${pct}%` }}
                        />
                      )}
                      <div className="relative flex items-center justify-between px-4 py-3">
                        <div className="flex items-center gap-2">
                          {!showResults && (
                            <div className="w-4 h-4 rounded-full border-2 border-white/20 shrink-0" />
                          )}
                          {showResults && isSelected && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          )}
                          <span className={`text-sm ${isSelected ? 'text-emerald-400 font-medium' : 'text-white/60'}`}>
                            {option.text}
                          </span>
                        </div>
                        {showResults && (
                          <span className={`text-xs font-bold ${isSelected ? 'text-emerald-400' : 'text-white/30'}`}>
                            {pct}%
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {!showResults && poll.status === 'active' && (
                <p className="text-[10px] text-white/20 mt-3">Click an option to cast your vote</p>
              )}
              {hasVoted && (
                <p className="text-[10px] text-emerald-400/60 mt-3 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> You have voted in this poll
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
