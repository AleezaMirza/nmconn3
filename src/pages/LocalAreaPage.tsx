import { useTranslation } from 'react-i18next';
import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import {
  ArrowLeft, MapPin, Calendar, Trophy, Building2, MessageSquare,
  CalendarCheck, AlertTriangle, BarChart3, MessageCircle, Users,
  Lightbulb, ChevronDown, ChevronUp, Clock, CheckCircle2, Loader2,
} from 'lucide-react';
import { regions } from '../data/areas';
import { getAreaServices } from '../data/activities';
import type { AreaService, ActivityItem } from '../types';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Calendar, Trophy, Building2, MessageSquare, CalendarCheck,
  AlertTriangle, BarChart3, MessageCircle, Users, MapPin, Lightbulb,
};

const statusConfig: Record<string, { label: string; icon: React.ComponentType<{ className?: string }>; color: string }> = {
  upcoming: { label: 'Upcoming', icon: Clock, color: 'text-sky-400 bg-sky-500/10 border-sky-500/20' },
  ongoing: { label: 'Ongoing', icon: Loader2, color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
  completed: { label: 'Completed', icon: CheckCircle2, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
};

function ActivityCard({ activity }: { activity: ActivityItem }) {
  const status = activity.status ? statusConfig[activity.status] : null;
  const StatusIcon = status?.icon;

  return (
    <div className="glass glass-hover rounded-xl p-4 transition-all duration-200 hover:scale-[1.01]">
      <div className="flex items-start gap-3">
        <span className="text-xl mt-0.5 shrink-0">{activity.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h4 className="text-sm font-semibold text-white/90 leading-tight">{activity.title}</h4>
            {status && (
              <span className={`shrink-0 inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full border font-medium ${status.color}`}>
                {StatusIcon && <StatusIcon className="w-3 h-3" />}
                {status.label}
              </span>
            )}
          </div>
          <p className="text-xs text-white/40 mt-1.5 leading-relaxed">{activity.description}</p>
          {activity.date && (
            <p className="text-[11px] text-white/30 mt-2 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {activity.date}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function ServiceSection({ service, index }: { service: AreaService; index: number }) {
  const [expanded, setExpanded] = useState(index < 3);
  const Icon = iconMap[service.icon];
  const hasActivities = service.activities.length > 0;

  return (
    <div className={`animate-fade-in stagger-${Math.min(index + 1, 6)}`}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full glass glass-hover rounded-2xl p-5 transition-all duration-300 group text-left"
      >
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 shrink-0 rounded-xl ${service.color.bg} border ${service.color.border} flex items-center justify-center group-hover:scale-110 transition-transform`}>
            {Icon ? <Icon className={`w-5 h-5 ${service.color.icon}`} /> : <span className="text-lg">{service.icon}</span>}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-white/90 text-sm">{service.title}</h3>
              {service.comingSoon && (
                <span className="text-[10px] text-emerald-400/60 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/10 font-medium">
                  Coming Soon
                </span>
              )}
              {hasActivities && (
                <span className="text-[10px] text-white/30 bg-white/5 px-2 py-0.5 rounded-full">
                  {service.activities.length} activities
                </span>
              )}
            </div>
            <p className="text-xs text-white/40 mt-1 line-clamp-2">{service.description}</p>
          </div>
          <div className="shrink-0 text-white/20 group-hover:text-white/40 transition-colors">
            {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </div>
      </button>

      {expanded && hasActivities && (
        <div className="mt-2 ml-4 md:ml-6 space-y-2 animate-fade-in">
          {service.activities.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      )}

      {expanded && !hasActivities && !service.comingSoon && (
        <div className="mt-2 ml-4 md:ml-6 glass rounded-xl p-4 animate-fade-in">
          <p className="text-xs text-white/30 text-center">No activities scheduled yet. Check back soon!</p>
        </div>
      )}
    </div>
  );
}

export function LocalAreaPage() {
  const { t } = useTranslation();
  const { regionId, localAreaId } = useParams<{ regionId: string; localAreaId: string }>();

  const region = regions.find((r) => r.id === regionId);
  const localArea = region?.localAreas.find((a) => a.id === localAreaId);

  if (!region || !localArea) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-[#0f172a] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white/80 mb-4">Area not found</h1>
          <Link to="/" className="text-emerald-400 hover:underline">
            {t('common.back')}
          </Link>
        </div>
      </div>
    );
  }

  const services = getAreaServices(localArea.id);
  const areaSpecific = services.filter((s) => !s.comingSoon || s.activities.length > 0);
  const platformOnly = services.filter((s) => s.comingSoon && s.activities.length === 0);

  // Count total activities
  const totalActivities = services.reduce((sum, s) => sum + s.activities.length, 0);
  const ongoingCount = services.reduce((sum, s) => sum + s.activities.filter((a) => a.status === 'ongoing').length, 0);
  const upcomingCount = services.reduce((sum, s) => sum + s.activities.filter((a) => a.status === 'upcoming').length, 0);

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#0f172a] mesh-bg">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 via-teal-600/10 to-transparent" />
        <div className="absolute top-[-50%] right-[-20%] w-[600px] h-[600px] rounded-full bg-emerald-500/5 blur-3xl" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 relative z-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-white/40 hover:text-white text-sm mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('common.back')}
          </Link>

          <div className="flex items-center gap-5 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-400/20 flex items-center justify-center">
              <MapPin className="w-7 h-7 text-emerald-400" />
            </div>
            <div>
              <p className="text-white/30 text-xs uppercase tracking-wider font-medium mb-1">{region.name}</p>
              <h1
                className="text-3xl md:text-4xl font-bold text-white"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {localArea.name}
              </h1>
            </div>
          </div>

          {/* Stats */}
          {totalActivities > 0 && (
            <div className="flex flex-wrap gap-3">
              <div className="glass rounded-lg px-4 py-2 flex items-center gap-2">
                <span className="text-lg font-bold text-white/90">{totalActivities}</span>
                <span className="text-[11px] text-white/40">Total Activities</span>
              </div>
              {ongoingCount > 0 && (
                <div className="glass rounded-lg px-4 py-2 flex items-center gap-2">
                  <Loader2 className="w-4 h-4 text-amber-400" />
                  <span className="text-sm font-semibold text-amber-400">{ongoingCount}</span>
                  <span className="text-[11px] text-white/40">Ongoing</span>
                </div>
              )}
              {upcomingCount > 0 && (
                <div className="glass rounded-lg px-4 py-2 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-sky-400" />
                  <span className="text-sm font-semibold text-sky-400">{upcomingCount}</span>
                  <span className="text-[11px] text-white/40">Upcoming</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Area-Specific Services */}
        {areaSpecific.length > 0 && (
          <>
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider">
                Activities & Services
              </h2>
              <div className="flex-1 h-px bg-white/5" />
            </div>
            <div className="space-y-3 mb-12">
              {areaSpecific.map((service, i) => (
                <ServiceSection key={service.id} service={service} index={i} />
              ))}
            </div>
          </>
        )}

        {/* Platform Services (Coming Soon) */}
        {platformOnly.length > 0 && (
          <>
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider">
                Platform Features
              </h2>
              <div className="flex-1 h-px bg-white/5" />
              <span className="text-[11px] text-emerald-400/60 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/10">
                {t('common.comingSoon')}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {platformOnly.map((service, i) => {
                const Icon = iconMap[service.icon];
                return (
                  <div
                    key={service.id}
                    className={`animate-fade-in stagger-${Math.min(i + 1, 6)} glass rounded-2xl p-4 transition-all duration-200 hover:scale-[1.01] group`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 shrink-0 rounded-lg ${service.color.bg} border ${service.color.border} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        {Icon && <Icon className={`w-4 h-4 ${service.color.icon}`} />}
                      </div>
                      <div>
                        <h3 className="font-semibold text-white/80 text-sm">{service.title}</h3>
                        <p className="text-[11px] text-white/35 mt-1 leading-relaxed">{service.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Mission & Benefits Footer */}
        <div className="mt-16 glass rounded-2xl p-8 text-center">
          <h3
            className="text-xl font-bold text-white/90 mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            "Team Najeeb Mulla" at your service
          </h3>
          <p className="text-sm text-white/40 max-w-2xl mx-auto mb-6">
            To empower every individual with a direct voice in community matters, ensuring transparent governance, faster resolution of issues, and stronger community bonds.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-3xl mx-auto">
            {[
              { label: '24/7 Access', desc: 'Information anytime, anywhere' },
              { label: 'Transparency', desc: 'Real-time project updates' },
              { label: 'Direct Communication', desc: 'Connect without intermediaries' },
              { label: 'Quick Resolution', desc: 'Track issues until resolved' },
              { label: 'Community Voice', desc: 'Influence decisions via polls' },
              { label: 'Stay Informed', desc: 'Never miss an update' },
            ].map((benefit) => (
              <div key={benefit.label} className="bg-white/5 rounded-xl p-3">
                <p className="text-xs font-semibold text-emerald-400">{benefit.label}</p>
                <p className="text-[10px] text-white/30 mt-0.5">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center py-8 text-white/15 text-xs">
          <p>NMConnect3 — "Team Najeeb Mulla" at your service</p>
          <p className="mt-1">Website: NMConnect3.in · Email: support@NMConnect3.in</p>
        </footer>
      </div>
    </div>
  );
}
