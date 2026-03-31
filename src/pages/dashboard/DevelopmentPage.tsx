import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Clock, MapPin, Building2 } from 'lucide-react';
import { regions } from '../../data/areas';
import { getDashboardData, type DevProject } from '../../data/mockDashboard';

export function DevelopmentPage() {
  const { regionId, localAreaId } = useParams();
  const region = regions.find(r => r.id === regionId);
  const localArea = region?.localAreas.find(a => a.id === localAreaId);
  const areaName = localArea?.name || 'Area';
  const data = getDashboardData(areaName);

  const [projects] = useState<DevProject[]>(data.devProjects);
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<DevProject | null>(null);

  const statuses = ['All', 'in_progress', 'planning', 'completed'];
  const statusLabels: Record<string, string> = { planning: 'Planning', in_progress: 'In Progress', completed: 'Completed' };
  const statusColors: Record<string, string> = {
    planning: 'bg-amber-500/15 text-amber-400',
    in_progress: 'bg-blue-500/15 text-blue-400',
    completed: 'bg-emerald-500/15 text-emerald-400',
  };

  const filtered = filter === 'All' ? projects : projects.filter(p => p.status === filter);

  const progressColor = (pct: number) => pct >= 75 ? 'bg-emerald-500' : pct >= 40 ? 'bg-blue-500' : 'bg-amber-500';
  const progressTextColor = (pct: number) => pct >= 75 ? 'text-emerald-400' : pct >= 40 ? 'text-blue-400' : 'text-amber-400';

  if (selectedProject) {
    const p = selectedProject;
    return (
      <div className="p-4 md:p-6 animate-fade-in">
        <button onClick={() => setSelectedProject(null)} className="text-sm text-blue-400 hover:text-blue-300 mb-4">
          ← Back to Projects
        </button>
        <div className="glass rounded-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-cyan-600/20 to-blue-600/20 p-6">
            <div className="flex items-center gap-2 mb-2">
              <Building2 className="w-5 h-5 text-cyan-400" />
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${statusColors[p.status]}`}>{statusLabels[p.status]}</span>
            </div>
            <h1 className="text-2xl font-bold text-white">{p.title}</h1>
          </div>
          <div className="p-6">
            <p className="text-sm text-white/60 leading-relaxed mb-6">{p.description}</p>

            {/* Progress */}
            <div className="glass rounded-xl p-4 mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-white/40">Progress</span>
                <span className={`text-lg font-bold ${progressTextColor(p.progress)}`}>{p.progress}%</span>
              </div>
              <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all duration-700 ${progressColor(p.progress)}`} style={{ width: `${p.progress}%` }} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              <div className="glass rounded-lg p-3">
                <p className="text-[10px] text-white/30 mb-1">Budget</p>
                <p className="text-sm font-semibold text-white/80">{p.budget}</p>
              </div>
              <div className="glass rounded-lg p-3">
                <p className="text-[10px] text-white/30 mb-1">Location</p>
                <p className="text-sm text-white/70 flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {p.location}</p>
              </div>
              <div className="glass rounded-lg p-3">
                <p className="text-[10px] text-white/30 mb-1">Timeline</p>
                <p className="text-sm text-white/70 flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {p.startDate} → {p.expectedCompletion}</p>
              </div>
              {p.contractor && (
                <div className="glass rounded-lg p-3">
                  <p className="text-[10px] text-white/30 mb-1">Contractor</p>
                  <p className="text-sm text-white/70">{p.contractor}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 animate-fade-in">
      <div className="mb-5">
        <h1 className="text-xl font-bold text-white">Development Updates</h1>
        <p className="text-sm text-white/40 mt-0.5">Track infrastructure projects, budgets, and timelines</p>
      </div>

      <div className="flex gap-2 mb-5">
        {statuses.map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`text-xs px-3 py-1.5 rounded-full capitalize transition-colors ${filter === s ? 'bg-emerald-600 text-white' : 'bg-white/5 text-white/40'}`}>
            {s === 'in_progress' ? 'In Progress' : s}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map(project => (
          <button
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="w-full glass glass-hover rounded-xl p-4 text-left transition-all hover:scale-[1.003]"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm font-medium text-white/85 truncate">{project.title}</h3>
                  <span className={`text-[9px] px-2 py-0.5 rounded-full font-medium shrink-0 ${statusColors[project.status]}`}>
                    {statusLabels[project.status]}
                  </span>
                </div>
                <p className="text-xs text-white/35 line-clamp-1">{project.description}</p>
              </div>
              <span className={`text-base font-bold shrink-0 ml-3 ${progressTextColor(project.progress)}`}>{project.progress}%</span>
            </div>
            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden mb-2">
              <div className={`h-full rounded-full transition-all duration-500 ${progressColor(project.progress)}`} style={{ width: `${project.progress}%` }} />
            </div>
            <div className="flex items-center gap-3 text-[10px] text-white/25">
              <span>{project.budget}</span>
              <span>·</span>
              <span>{project.location}</span>
              <span>·</span>
              <span>Expected: {project.expectedCompletion}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
