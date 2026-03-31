import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { LanguageSelector } from './LanguageSelector';
import { NMLogo } from './NMLogo';
import { Menu, X, User, LogOut, Shield, UserCircle } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useAuth, mockUsers } from '../context/AuthContext';

const roleLabels: Record<string, string> = {
  user: 'Member',
  admin: 'Admin',
  nmconnect_team: 'NM Team',
};

const roleBadgeColors: Record<string, string> = {
  user: 'bg-sky-500/20 text-sky-400',
  admin: 'bg-amber-500/20 text-amber-400',
  nmconnect_team: 'bg-emerald-500/20 text-emerald-400',
};

export function Header() {
  const { t } = useTranslation();
  const { user, login, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <header className="bg-[#0f172a]/80 backdrop-blur-xl text-white border-b border-white/5 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 group">
            <NMLogo size="sm" />
            <span className="text-lg font-bold tracking-tight text-white/90 group-hover:text-white transition-colors">
              {t('app.name')}
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-3">
            <Link
              to="/"
              className="px-3 py-1.5 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/5 transition-all"
            >
              {t('nav.home')}
            </Link>
            <LanguageSelector />

            {/* User Menu */}
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-all ${
                  user
                    ? 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                }`}
              >
                {user ? <UserCircle className="w-4 h-4" /> : <User className="w-4 h-4" />}
                <span>{user ? user.name : t('auth.login')}</span>
              </button>

              {showUserMenu && (
                <div className="absolute right-0 top-full mt-2 bg-[#1e293b] border border-white/10 rounded-xl shadow-2xl shadow-black/40 min-w-[240px] z-50 overflow-hidden animate-fade-in-scale">
                  {!user ? (
                    <>
                      <p className="px-4 py-3 text-xs text-white/40 border-b border-white/5 font-medium uppercase tracking-wider">
                        {t('auth.selectUser')}
                      </p>
                      {mockUsers.map((u) => (
                        <button
                          key={u.id}
                          onClick={() => {
                            login(u);
                            setShowUserMenu(false);
                          }}
                          className="w-full px-4 py-3 text-left hover:bg-white/5 transition-colors flex items-center gap-3"
                        >
                          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                            {u.role === 'admin' || u.role === 'nmconnect_team'
                              ? <Shield className="w-4 h-4 text-emerald-400" />
                              : <User className="w-4 h-4 text-white/50" />
                            }
                          </div>
                          <div>
                            <span className="text-sm text-white/90 font-medium block">{u.name}</span>
                            <span className="text-[11px] text-white/40">
                              {roleLabels[u.role]} · {u.registeredRegionId}
                            </span>
                          </div>
                        </button>
                      ))}
                    </>
                  ) : (
                    <>
                      <div className="px-4 py-3 border-b border-white/5">
                        <p className="font-medium text-white/90">{user.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${roleBadgeColors[user.role]}`}>
                            {roleLabels[user.role]}
                          </span>
                          <span className="text-[11px] text-white/30">{user.registeredRegionId}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          logout();
                          setShowUserMenu(false);
                        }}
                        className="w-full px-4 py-3 text-left text-red-400 hover:bg-red-500/10 text-sm flex items-center gap-2 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        {t('auth.logout')}
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </nav>

          <button
            className="md:hidden p-2 text-white/60 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-white/5 animate-fade-in">
            <div className="flex flex-col gap-3">
              <Link
                to="/"
                className="text-white/60 hover:text-white transition-colors font-medium text-sm py-1"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('nav.home')}
              </Link>
              <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                <LanguageSelector />
                {user ? (
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="text-sm text-red-400 hover:text-red-300 transition-colors"
                  >
                    {t('auth.logout')} ({user.name})
                  </button>
                ) : (
                  <span className="text-sm text-white/40">{t('auth.loginToAccess')}</span>
                )}
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
