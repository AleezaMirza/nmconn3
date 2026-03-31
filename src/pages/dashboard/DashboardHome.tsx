import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle, CalendarDays, BarChart3, ArrowRight,
  Clock, TrendingUp, Plus,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { regions } from '../../data/areas';
import { getDashboardData } from '../../data/mockDashboard';

export function DashboardHome() {
  const { regionId, localAreaId } = useParams();
  const { user } = useAuth();
  const region = regions.find(r => r.id === regionId);
  const localArea = region?.localAreas.find(a => a.id === localAreaId);
  const areaName = localArea?.name || 'Area';
  const data = getDashboardData(areaName);

  const basePath = `/area/${regionId}/${localAreaId}`;

  const activeConcerns = data.concerns.filter(c => c.status !== 'resolved').length;
  const upcomingActivities = data.activities.filter(a => a.status === 'upcoming').length;
  const activePolls = data.polls.filter(p => p.status === 'active').length;
  const projectsInProgress = data.devProjects.filter(d => d.status === 'in_progress').length;

  const stats = [
    { label: 'Concerns', value: activeConcerns, icon: AlertTriangle, color: 'text-amber-400', bg: 'bg-amber-500/10', path: 'concerns' },
    { label: 'Activities', value: upcomingActivities, icon: CalendarDays, color: 'text-emerald-400', bg: 'bg-emerald-500/10', path: 'activities' },
    { label: 'Polls', value: activePolls, icon: BarChart3, color: 'text-blue-400', bg: 'bg-blue-500/10', path: 'polls' },
    { label: 'Projects', value: projectsInProgress, icon: TrendingUp, color: 'text-purple-400', bg: 'bg-purple-500/10', path: 'development' },
  ];

  return (
    <div className="p-5 md:p-6 space-y-5 animate-fade-in max-w-6xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">
            Welcome, {user?.name?.split(' ')[0] || 'User'}
          </h1>
          <p className="text-sm text-white/40 mt-0.5">{areaName} Community Dashboard</p>
        </div>
        <Link
          to={`${basePath}/concerns`}
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" /> Report Issue
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            to={`${basePath}/${stat.path}`}
            className={`${stat.bg} rounded-xl p-4 hover:scale-[1.02] transition-transform cursor-pointer`}
          >
            <div className="flex items-center justify-between mb-2">
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
              <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
            </div>
            <p className="text-xs text-white/50">{stat.label}</p>
          </Link>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Column - Activities & Projects */}
        <div className="lg:col-span-2 space-y-4">
          {/* Upcoming Activities */}
          <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-white/70">Upcoming</h3>
              <Link to={`${basePath}/activities`} className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
                All <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-2">
              {data.activities.filter(a => a.status === 'upcoming').slice(0, 4).map((activity) => (
                <Link to={`${basePath}/activities`} key={activity.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors group">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex flex-col items-center justify-center shrink-0">
                    <span className="text-[8px] text-emerald-400 uppercase font-medium">{activity.date.split(' ')[1]?.slice(0, 3)}</span>
                    <span className="text-sm font-bold text-white">{activity.date.split(' ')[0]}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white/80 truncate group-hover:text-white">{activity.title}</p>
                    <p className="text-[11px] text-white/30 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {activity.time}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Projects Progress */}
          <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-white/70">Projects</h3>
              <Link to={`${basePath}/development`} className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
                All <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-3">
              {data.devProjects.filter(d => d.status === 'in_progress').slice(0, 3).map((project) => (
                <div key={project.id}>
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm text-white/70 truncate">{project.title}</p>
                    <span className="text-xs font-medium text-emerald-400">{project.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-emerald-500" style={{ width: `${project.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Recent Activity Feed */}
        <div className="space-y-4">
          {/* Recent Forum */}
          <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-white/70">Discussions</h3>
              <Link to={`${basePath}/forum`} className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
                All <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-2">
              {data.forumPosts.slice(0, 3).map((post) => (
                <Link to={`${basePath}/forum`} key={post.id} className="block p-2 rounded-lg hover:bg-white/5 transition-colors group">
                  <p className="text-sm text-white/70 truncate group-hover:text-white">{post.title}</p>
                  <p className="text-[10px] text-white/30 mt-0.5">{post.author}</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Active Poll */}
          {data.polls.filter(p => p.status === 'active')[0] && (
            <Link to={`${basePath}/polls`} className="block bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 hover:bg-emerald-500/15 transition-colors">
              <p className="text-[10px] text-emerald-400 font-medium mb-1">ACTIVE POLL</p>
              <p className="text-sm text-white/80 mb-2">{data.polls.filter(p => p.status === 'active')[0].question}</p>
              <span className="text-xs text-emerald-400">Vote now →</span>
            </Link>
          )}

          {/* Recent Concerns */}
          <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-white/70">Concerns</h3>
              <Link to={`${basePath}/concerns`} className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
                All <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-2">
              {data.concerns.slice(0, 3).map((concern) => (
                <div key={concern.id} className="flex items-center justify-between p-2 rounded-lg">
                  <p className="text-sm text-white/60 truncate flex-1">{concern.title}</p>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded font-medium shrink-0 ml-2 ${
                    concern.status === 'resolved' ? 'bg-emerald-500/15 text-emerald-400' :
                    concern.status === 'in_progress' ? 'bg-blue-500/15 text-blue-400' :
                    'bg-amber-500/15 text-amber-400'
                  }`}>
                    {concern.status === 'in_progress' ? 'WIP' : concern.status === 'resolved' ? 'Done' : 'Open'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
