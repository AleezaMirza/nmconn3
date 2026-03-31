import { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  Home, MessageSquare, CalendarDays, AlertTriangle,
  BarChart3, Users, MapPin, Building2, Lightbulb,
  Heart, Settings, HelpCircle, Search, Bell,
  Menu, X, Calendar, TrendingUp, UserCog,
} from 'lucide-react';
import { NMLogo } from './NMLogo';
import { useAuth } from '../context/AuthContext';

interface NavGroup {
  title: string;
  items: { id: string; label: string; icon: React.ComponentType<{ className?: string }>; path: string }[];
}

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { regionId, localAreaId } = useParams();
  const location = useLocation();
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const basePath = `/area/${regionId}/${localAreaId}`;

  const navGroups: NavGroup[] = [
    {
      title: 'Overview',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: Home, path: basePath },
        { id: 'calendar', label: 'Calendar', icon: Calendar, path: `${basePath}/calendar` },
        { id: 'analytics', label: 'Analytics', icon: TrendingUp, path: `${basePath}/analytics` },
      ],
    },
    {
      title: 'Community',
      items: [
        { id: 'forum', label: 'Forum', icon: MessageSquare, path: `${basePath}/forum` },
        { id: 'activities', label: 'Activities', icon: CalendarDays, path: `${basePath}/activities` },
        { id: 'polls', label: 'Polls', icon: BarChart3, path: `${basePath}/polls` },
        { id: 'meetings', label: 'Meetings', icon: Users, path: `${basePath}/meetings` },
      ],
    },
    {
      title: 'Issues & Support',
      items: [
        { id: 'concerns', label: 'Concerns', icon: AlertTriangle, path: `${basePath}/concerns` },
        { id: 'area-issues', label: 'Area Issues', icon: MapPin, path: `${basePath}/area-issues` },
      ],
    },
    {
      title: 'Development',
      items: [
        { id: 'development', label: 'Projects', icon: Building2, path: `${basePath}/development` },
        { id: 'future-plans', label: 'Suggestions', icon: Lightbulb, path: `${basePath}/future-plans` },
        { id: 'donations', label: 'Donations', icon: Heart, path: `${basePath}/donations` },
      ],
    },
    {
      title: 'Management',
      items: [
        { id: 'team', label: 'Team', icon: UserCog, path: `${basePath}/team` },
      ],
    },
  ];

  const isActive = (path: string) => {
    if (path === basePath) return location.pathname === basePath;
    return location.pathname.startsWith(path);
  };

  const renderNavItems = (closeMenu?: () => void) => (
    <>
      {navGroups.map((group, gi) => (
        <div key={group.title} className={gi > 0 ? 'mt-4' : ''}>
          <p className="px-3 mb-1 text-[10px] font-semibold text-white/25 uppercase tracking-wider">{group.title}</p>
          {group.items.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.id}
                to={item.path}
                onClick={closeMenu}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group ${
                  active
                    ? 'bg-emerald-500/15 text-emerald-400'
                    : 'text-white/50 hover:text-white/80 hover:bg-white/5'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-emerald-400' : ''}`} />
                <span className="text-[13px] font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      ))}
    </>
  );

  return (
    <div className="flex h-[calc(100vh-64px)]">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-52 bg-[#0a0f1a] border-r border-white/5">
        {/* Sidebar Header */}
        <div className="p-4 border-b border-white/5">
          <Link to="/" className="flex items-center gap-2">
            <NMLogo size="sm" />
            <span className="text-xs text-white/50">Community Portal</span>
          </Link>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 overflow-y-auto py-3 px-2">
          {renderNavItems()}
        </nav>

        {/* Bottom */}
        <div className="p-2 border-t border-white/5">
          <button className="flex items-center gap-3 px-3 py-2 rounded-lg text-white/40 hover:text-white/60 hover:bg-white/5 transition-colors w-full">
            <Settings className="w-4 h-4 shrink-0" />
            <span className="text-[13px]">Settings</span>
          </button>
          <button className="flex items-center gap-3 px-3 py-2 rounded-lg text-white/40 hover:text-white/60 hover:bg-white/5 transition-colors w-full">
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span className="text-[13px]">Help</span>
          </button>
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileMenuOpen(false)} />
          <aside className="relative w-64 bg-[#0a0f1a] flex flex-col z-10">
            <div className="p-4 border-b border-white/5 flex items-center justify-between">
              <Link to="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                <NMLogo size="sm" />
                <span className="text-xs text-white/50">Community Portal</span>
              </Link>
              <button onClick={() => setMobileMenuOpen(false)} className="p-1.5 rounded-lg hover:bg-white/5 text-white/40">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto py-3 px-2">
              {renderNavItems(() => setMobileMenuOpen(false))}
            </nav>
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="h-12 border-b border-white/5 bg-[#0c1222]/80 backdrop-blur-sm flex items-center justify-between px-4 shrink-0">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden p-1.5 rounded-lg hover:bg-white/5 text-white/40"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative hidden sm:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/20" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-white/5 border border-white/5 rounded-lg pl-9 pr-4 py-1.5 text-sm text-white/70 placeholder:text-white/20 focus:outline-none focus:border-white/15 w-52"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-white/5 text-white/40 transition-colors">
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                {user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-medium text-white/70">{user?.name || 'User'}</p>
                <p className="text-[10px] text-white/30 capitalize">{user?.role?.replace('_', ' ') || 'Resident'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content area */}
        <main className="flex-1 overflow-y-auto bg-[#0f172a]">
          {children}
        </main>
      </div>
    </div>
  );
}
