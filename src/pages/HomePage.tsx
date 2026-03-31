import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Lock, MapPin, ArrowLeft } from 'lucide-react';
import { regions } from '../data/areas';
import { useAuth } from '../context/AuthContext';
import { NMLogo } from '../components/NMLogo';
import type { Region } from '../types';

type ViewState = 'icon' | 'regions' | 'localAreas';

const regionIcons: Record<string, string> = {
  thane: '🏙️',
  kalwa: '🌉',
  mumbra: '🏘️',
  kokan: '🌊',
  'western-maharashtra': '⛰️',
  marathwada: '🏛️',
};

const staggerClass = (i: number) => `stagger-${Math.min(i + 1, 6)}`;

export function HomePage() {
  const { t } = useTranslation();
  const { user, canViewRegion } = useAuth();
  const [viewState, setViewState] = useState<ViewState>('icon');
  const [selectedRegion, setSelectedRegion] = useState<Region | null>(null);

  const handleIconClick = () => {
    if (!user) return;
    setViewState('regions');
  };

  const handleRegionClick = (region: Region) => {
    if (!canViewRegion(region.id)) return;
    setSelectedRegion(region);
    setViewState('localAreas');
  };

  const handleBack = () => {
    if (viewState === 'localAreas') {
      setViewState('regions');
      setSelectedRegion(null);
    } else if (viewState === 'regions') {
      setViewState('icon');
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#0f172a] flex flex-col relative overflow-hidden">
      {/* Decorative gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-emerald-600/5 pointer-events-none" />
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-emerald-500/8 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-emerald-600/8 blur-3xl pointer-events-none" />

      <div className="flex-1 flex items-center justify-center px-4 py-16 relative z-10">
        <div className="text-center text-white max-w-4xl w-full">

          {/* ──── Icon View ──── */}
          {viewState === 'icon' && (
            <div className="animate-fade-in">
              <button
                onClick={handleIconClick}
                disabled={!user}
                className={`group inline-block mb-10 transition-all duration-500 ${
                  user ? 'hover:scale-105 cursor-pointer' : 'opacity-70 cursor-not-allowed'
                }`}
              >
                <div className="animate-float">
                  <NMLogo size="hero" animated={!!user} />
                </div>
              </button>

              <h1
                className="text-4xl md:text-6xl font-extrabold mb-3 tracking-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {t('app.name')}
              </h1>
              <p className="text-lg md:text-xl text-white/60 mb-3 max-w-xl mx-auto font-light">
                {t('app.tagline')}
              </p>
              <p className="text-sm text-white/40 mb-10 max-w-md mx-auto">
                {t('app.description')}
              </p>

              {!user && (
                <div className="glass rounded-full px-6 py-3 inline-flex items-center gap-2 text-white/50 text-sm">
                  <Lock className="w-4 h-4" />
                  {t('auth.loginToAccess')}
                </div>
              )}
              {user && (
                <div className="text-emerald-400/80 text-sm font-medium animate-pulse flex items-center justify-center gap-2">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                  {t('common.clickToExplore')}
                </div>
              )}
            </div>
          )}

          {/* ──── Regions View ──── */}
          {viewState === 'regions' && (
            <div className="animate-fade-in">
              <button
                onClick={handleBack}
                className="mb-10 text-white/40 hover:text-white transition-colors flex items-center gap-2 mx-auto text-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                {t('common.back')}
              </button>

              <NMLogo size="lg" className="mx-auto mb-6" />
              <h2
                className="text-2xl md:text-3xl font-bold mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {t('app.name')}
              </h2>
              <p className="text-white/40 mb-10 text-sm">{t('regions.selectRegion')}</p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
                {regions.map((region, i) => {
                  const canView = canViewRegion(region.id);

                  return (
                    <button
                      key={region.id}
                      onClick={() => handleRegionClick(region)}
                      disabled={!canView}
                      className={`animate-fade-in ${staggerClass(i)} relative glass rounded-2xl p-5 text-center transition-all duration-300 ${
                        canView
                          ? 'glass-hover hover:scale-[1.03] cursor-pointer group'
                          : 'opacity-40 cursor-not-allowed'
                      }`}
                    >
                      <span className="text-3xl block mb-2">{regionIcons[region.id] || '📍'}</span>
                      <h3 className="font-semibold text-sm text-white/90">{region.name}</h3>
                      <p className="text-[11px] text-white/40 mt-1">{region.description}</p>
                      {!canView && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-2xl">
                          <Lock className="w-5 h-5 text-white/50" />
                        </div>
                      )}
                      {canView && (
                        <ChevronRight className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-white/20 group-hover:text-emerald-400 transition-colors" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ──── Local Areas View ──── */}
          {viewState === 'localAreas' && selectedRegion && (
            <div className="animate-fade-in">
              <button
                onClick={handleBack}
                className="mb-10 text-white/40 hover:text-white transition-colors flex items-center gap-2 mx-auto text-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                {t('common.back')}
              </button>

              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400/20 to-teal-600/20 border border-emerald-400/20 mb-6">
                <span className="text-4xl">{regionIcons[selectedRegion.id] || '📍'}</span>
              </div>
              <h2
                className="text-2xl md:text-3xl font-bold mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {selectedRegion.name}
              </h2>
              <p className="text-white/40 mb-10 text-sm">{selectedRegion.description}</p>

              <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
                {selectedRegion.localAreas.map((area, i) => (
                  <Link
                    key={area.id}
                    to={`/area/${selectedRegion.id}/${area.id}`}
                    className={`animate-fade-in ${staggerClass(i)} glass glass-hover rounded-2xl p-6 text-center hover:scale-[1.03] transition-all duration-300 group`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-400/20 flex items-center justify-center mx-auto mb-3 group-hover:bg-emerald-500/20 transition-colors">
                      <MapPin className="w-5 h-5 text-emerald-400" />
                    </div>
                    <h3 className="font-semibold text-white/90 text-sm">{area.name}</h3>
                    <p className="text-[11px] text-white/30 mt-1">{t('common.learnMore')} →</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-6 text-white/20 text-xs relative z-10">
        <p>© 2026 NMConnect3 — Najeeb Mulla · Thane Community Platform</p>
      </footer>
    </div>
  );
}
