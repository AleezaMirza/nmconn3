import { useParams } from 'react-router-dom';
import { TrendingUp, TrendingDown, Users, MessageSquare, AlertTriangle, BarChart3, CalendarDays, Heart } from 'lucide-react';
import { regions } from '../../data/areas';
import { getDashboardData } from '../../data/mockDashboard';

export function AnalyticsPage() {
  const { regionId, localAreaId } = useParams();
  const region = regions.find(r => r.id === regionId);
  const localArea = region?.localAreas.find(a => a.id === localAreaId);
  const areaName = localArea?.name || 'Area';
  const data = getDashboardData(areaName);

  const metrics = [
    { label: 'Total Residents', value: '2,847', change: '+12%', up: true, icon: Users },
    { label: 'Forum Posts', value: data.forumPosts.length.toString(), change: '+8%', up: true, icon: MessageSquare },
    { label: 'Open Concerns', value: data.concerns.filter(c => c.status !== 'resolved').length.toString(), change: '-15%', up: false, icon: AlertTriangle },
    { label: 'Poll Participation', value: '78%', change: '+5%', up: true, icon: BarChart3 },
    { label: 'Events This Month', value: data.activities.length.toString(), change: '+3', up: true, icon: CalendarDays },
    { label: 'Donations (₹)', value: '₹4.2L', change: '+22%', up: true, icon: Heart },
  ];

  const concernsByStatus = {
    open: data.concerns.filter(c => c.status === 'open').length,
    in_progress: data.concerns.filter(c => c.status === 'in_progress').length,
    resolved: data.concerns.filter(c => c.status === 'resolved').length,
  };
  const totalConcerns = data.concerns.length;

  const projectProgress = data.devProjects.map(p => ({
    name: p.title.length > 25 ? p.title.slice(0, 25) + '...' : p.title,
    progress: p.progress,
  }));

  return (
    <div className="p-5 md:p-6 animate-fade-in">
      <div className="mb-5">
        <h1 className="text-xl font-semibold text-white">Analytics</h1>
        <p className="text-sm text-white/40 mt-0.5">Community engagement and activity metrics for {areaName}</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {metrics.map((metric) => (
          <div key={metric.label} className="bg-white/[0.02] border border-white/5 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <metric.icon className="w-4 h-4 text-white/30" />
              <span className={`text-[10px] font-medium flex items-center gap-0.5 ${metric.up ? 'text-emerald-400' : 'text-amber-400'}`}>
                {metric.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {metric.change}
              </span>
            </div>
            <p className="text-xl font-bold text-white">{metric.value}</p>
            <p className="text-[10px] text-white/40 mt-0.5">{metric.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Concerns Breakdown */}
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-5">
          <h3 className="text-sm font-medium text-white/70 mb-4">Concerns Status</h3>
          <div className="space-y-3">
            {[
              { label: 'Open', value: concernsByStatus.open, color: 'bg-amber-500' },
              { label: 'In Progress', value: concernsByStatus.in_progress, color: 'bg-blue-500' },
              { label: 'Resolved', value: concernsByStatus.resolved, color: 'bg-emerald-500' },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-white/60">{item.label}</span>
                  <span className="text-sm font-medium text-white/80">{item.value}</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${totalConcerns > 0 ? (item.value / totalConcerns) * 100 : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-white/5">
            <p className="text-xs text-white/30">Resolution Rate</p>
            <p className="text-2xl font-bold text-emerald-400">
              {totalConcerns > 0 ? Math.round((concernsByStatus.resolved / totalConcerns) * 100) : 0}%
            </p>
          </div>
        </div>

        {/* Project Progress */}
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-5">
          <h3 className="text-sm font-medium text-white/70 mb-4">Project Progress</h3>
          <div className="space-y-4">
            {projectProgress.map((project) => (
              <div key={project.name}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-white/60 truncate">{project.name}</span>
                  <span className="text-sm font-medium text-emerald-400">{project.progress}%</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${project.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Engagement */}
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-5">
          <h3 className="text-sm font-medium text-white/70 mb-4">Activity Engagement</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-white">{data.activities.filter(a => a.status === 'upcoming').length}</p>
              <p className="text-[10px] text-white/40">Upcoming</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{data.activities.filter(a => a.status === 'ongoing').length}</p>
              <p className="text-[10px] text-white/40">Ongoing</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{data.activities.filter(a => a.status === 'completed').length}</p>
              <p className="text-[10px] text-white/40">Completed</p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-white/5">
            <p className="text-xs text-white/30">Avg. Attendance</p>
            <p className="text-2xl font-bold text-blue-400">
              {Math.round(data.activities.reduce((sum, a) => sum + (a.attendees || 0), 0) / data.activities.length || 0)}
            </p>
          </div>
        </div>

        {/* Poll Insights */}
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-5">
          <h3 className="text-sm font-medium text-white/70 mb-4">Poll Insights</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-emerald-500/10 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-emerald-400">{data.polls.filter(p => p.status === 'active').length}</p>
              <p className="text-[10px] text-white/40">Active Polls</p>
            </div>
            <div className="bg-blue-500/10 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-blue-400">{data.polls.reduce((sum, p) => sum + p.totalVotes, 0)}</p>
              <p className="text-[10px] text-white/40">Total Votes</p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-white/5">
            <p className="text-xs text-white/30">Avg. Votes per Poll</p>
            <p className="text-2xl font-bold text-purple-400">
              {Math.round(data.polls.reduce((sum, p) => sum + p.totalVotes, 0) / data.polls.length || 0)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
