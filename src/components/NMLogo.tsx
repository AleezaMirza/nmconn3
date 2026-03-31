interface NMLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  className?: string;
  animated?: boolean;
}

const sizeMap = {
  sm: { container: 'w-auto h-8 px-3', text: 'text-[10px]', ring: 'ring-2' },
  md: { container: 'w-auto h-10 px-3', text: 'text-xs', ring: 'ring-2' },
  lg: { container: 'w-auto h-16 px-5', text: 'text-lg', ring: 'ring-3' },
  xl: { container: 'w-auto h-24 px-7', text: 'text-3xl', ring: 'ring-4' },
  hero: { container: 'w-auto h-32 px-10', text: 'text-4xl', ring: 'ring-4' },
};

export function NMLogo({ size = 'md', className = '', animated = false }: NMLogoProps) {
  const s = sizeMap[size];

  return (
    <div
      className={`
        ${s.container} rounded-full
        bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-600
        flex items-center justify-center
        shadow-lg shadow-emerald-500/30
        ${s.ring} ring-white/20
        ${animated ? 'nm-pulse' : ''}
        ${className}
      `}
    >
      <span className={`${s.text} font-bold text-white tracking-tight select-none whitespace-nowrap`} style={{ fontFamily: "'Georgia', serif" }}>
        NMConnect3
      </span>
    </div>
  );
}
