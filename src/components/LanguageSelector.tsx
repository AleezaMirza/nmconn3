import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

const languages = [
  { code: 'en', label: 'EN', full: 'English' },
  { code: 'hi', label: 'हि', full: 'हिंदी' },
  { code: 'mr', label: 'म', full: 'मराठी' },
];

export function LanguageSelector() {
  const { i18n } = useTranslation();

  return (
    <div className="relative group">
      <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-sm text-white/60 hover:text-white">
        <Globe className="w-3.5 h-3.5" />
        <span>{languages.find(l => l.code === i18n.language)?.label}</span>
      </button>
      <div className="absolute right-0 top-full mt-2 bg-[#1e293b] border border-white/10 rounded-xl shadow-2xl shadow-black/40 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-[130px] z-50 overflow-hidden">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => i18n.changeLanguage(lang.code)}
            className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
              i18n.language === lang.code
                ? 'bg-emerald-500/10 text-emerald-400 font-medium'
                : 'text-white/60 hover:bg-white/5 hover:text-white'
            }`}
          >
            {lang.full}
          </button>
        ))}
      </div>
    </div>
  );
}
