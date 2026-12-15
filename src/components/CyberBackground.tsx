import { aboutHero, heroDatacenter } from '../assets/images';

export function CyberBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* High-tech Datacenter Image Ambient Underlay with Dark Vignette */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-luminosity filter blur-[1px]"
        style={{
          backgroundImage: `url('${heroDatacenter}')`
        }}
      />

      {/* Deep ambient dark gradient scrim ensuring 100% WCAG AA contrast */}
      <div className="absolute inset-0 bg-radial from-[#071936]/80 via-[#050b18]/95 to-[#02050e] opacity-95" />

      {/* Cyber Grid with responsive perspective overlay */}
      <div className="absolute inset-0 cyber-grid opacity-30" />

      {/* Ambient Electric Cyan & Blue Aura spots */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-gradient-to-b from-cyan-500/20 via-blue-600/15 to-transparent rounded-full blur-3xl" />
      <div className="absolute top-1/3 -right-32 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -left-32 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl" />

      {/* Signature Cybertracs Orange Warmth Beam */}
      <div className="absolute top-2/3 right-1/4 w-[400px] h-[400px] bg-orange-600/8 rounded-full blur-3xl" />

      {/* Subtle Digital Circuit Laser Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-15" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cyber-line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#f97316" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path d="M 0,200 L 250,200 L 350,300 L 800,300 L 900,400 L 1600,400" fill="none" stroke="url(#cyber-line-grad)" strokeWidth="1" />
        <path d="M 1400,0 L 1400,250 L 1250,400 L 600,400 L 500,500 L 0,500" fill="none" stroke="url(#cyber-line-grad)" strokeWidth="1" />
        <circle cx="350" cy="300" r="3" fill="#f97316" />
        <circle cx="900" cy="400" r="3" fill="#38bdf8" />
        <circle cx="1250" cy="400" r="3" fill="#f97316" />
      </svg>
    </div>
  );
}

export function CyberBeamHeader({ 
  title, 
  subtitle, 
  kicker,
  bgImage
}: { 
  title: string; 
  subtitle?: string; 
  kicker?: string;
  bgImage?: string;
}) {
  return (
    <div className="relative pt-36 pb-24 px-4 sm:px-6 lg:px-8 border-b border-cyan-900/50 overflow-hidden bg-[#040e24]">
      {/* High-Contrast Dark Holographic Background Image */}
      {bgImage ? (
        <div 
          className="absolute inset-0 bg-cover bg-center pointer-events-none transition-all duration-700 opacity-60"
          style={{ backgroundImage: `url('${bgImage}')` }}
        />
      ) : (
        <div 
          className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-40 mix-blend-luminosity"
          style={{ backgroundImage: `url('${aboutHero}')` }}
        />
      )}

      {/* Deep Dark Navy Gradient Scrim to ensure crisp 100% text visibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#040c1e]/90 via-[#040e24]/75 to-[#040c1e]/95 pointer-events-none" />

      {/* Light beam radiating from center top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[350px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-400/20 via-blue-600/10 to-transparent blur-3xl pointer-events-none" />
      
      {/* Fiber optic vertical light lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(14,165,233,0.1)_1px,transparent_1px)] bg-[size:100%_24px] opacity-25 pointer-events-none" />

      {/* Content Container with High Visibility Text */}
      <div className="relative max-w-5xl mx-auto text-center z-10 space-y-3">
        {kicker && (
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider text-cyan-300 bg-cyan-950/90 border border-cyan-600/50 shadow-xl shadow-cyan-950/60 mb-2 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span>{kicker}</span>
          </div>
        )}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
          {title}
        </h1>
        {subtitle && (
          <p className="text-base sm:text-lg text-slate-100 max-w-3xl mx-auto leading-relaxed font-normal drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
