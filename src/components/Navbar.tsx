import { useState, useRef, useEffect } from 'react';
import { PageId } from '../types';
import { 
  ChevronDown, 
  ArrowUpRight, 
  ShieldCheck, 
  Server, 
  Lock, 
  Radio, 
  AlertTriangle, 
  Headphones, 
  FileCheck,
} from 'lucide-react';

interface NavbarProps {
  currentPage: PageId;
  currentServiceId?: string;
  onNavigate: (page: PageId, serviceId?: string) => void;
}

const SERVICE_ICONS: Record<string, any> = {
  'it-advisory': Server,
  'cyber-security': Lock,
  'iso-27001': FileCheck,
  'dpdpa-compliance': FileCheck,
  'xiot-security': Radio,
  'it-risk-assessment': AlertTriangle,
  'managed-security': Headphones,
};

const NAV_GROUPS: {
  id: string;
  label: string;
  items?: { label: string; serviceId?: string; page?: PageId; externalUrl?: string }[];
  sections?: {
    label: string;
    items: { label: string; serviceId?: string; page?: PageId; externalUrl?: string }[];
  }[];
}[] = [
  {
    id: 'services',
    label: 'Services',
    sections: [
      {
        label: 'Advisory',
        items: [
          { label: 'Information Technology Advisory Services', serviceId: 'it-advisory' },
          { label: 'Cybersecurity Advisory Services', serviceId: 'cyber-security' },
        ],
      },
      {
        label: 'Consultancy',
        items: [
          { label: 'ISO 27001', serviceId: 'iso-27001' },
          { label: 'DPDPA', serviceId: 'dpdpa-compliance' },
        ],
      },
    ],
  },
  {
    id: 'solutions',
    label: 'Solutions',
    sections: [
      {
        label: 'Our Solutions',
        items: [{ label: 'Presilion', externalUrl: 'https://presilion.com' }],
      },
      {
        label: 'Partner Solutions',
        items: [
          { label: 'Rapid7', externalUrl: 'https://www.rapid7.com/' },
          {
            label: 'Akamai Guardicore',
            externalUrl: 'https://www.akamai.com/products/akamai-guardicore-segmentation',
          },
        ],
      },
    ],
  },
];

export function Navbar({ currentPage, currentServiceId, onNavigate }: NavbarProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNav = (page: PageId, serviceId?: string) => {
    onNavigate(page, serviceId);
    setActiveMenu(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          
          <button
            onClick={() => {
              window.location.hash = 'home';
              window.location.reload();
            }}
            className="flex items-center text-left focus:outline-none shrink-0"
          >
            <img
              src="/assets/brand-logo.png"
              alt="CYBERTRACS — Technology | Consulting | Research"
              className="h-[52px] w-auto max-w-full object-contain"
            />
          </button>

          {/* Zone 2: Navigation Links Matching User Requirements Exactly */}
          <nav className="hidden xl:flex items-center gap-5 text-[13px] font-medium text-slate-700">
            <button
              onClick={() => handleNav('home')}
              className={`transition-colors hover:text-cyan-700 whitespace-nowrap px-2 py-1 ${
                currentPage === 'home' ? 'text-cyan-700 font-semibold' : ''
              }`}
            >
              Home
            </button>

            <button
              onClick={() => handleNav('about')}
              className={`transition-colors hover:text-cyan-700 whitespace-nowrap px-2 py-1 ${
                currentPage === 'about' ? 'text-cyan-700 font-semibold' : ''
              }`}
            >
              About Us
            </button>

            <div className="flex items-center gap-1" ref={dropdownRef}>
              {NAV_GROUPS.map((group) => {
                const isOpen = activeMenu === group.id;
                const sections = group.sections ?? [{ label: '', items: group.items ?? [] }];
                const isActive = group.id === 'solutions'
                  ? currentPage === 'products'
                  : currentPage === 'services' && sections.flatMap((section) => section.items).some(
                    (item) => item.serviceId === (currentServiceId ?? 'it-advisory')
                  );

                return (
                  <div className="relative" key={group.id}>
                    <button
                      onClick={() => setActiveMenu(isOpen ? null : group.id)}
                      aria-expanded={isOpen}
                      className={`flex items-center gap-1 transition-colors hover:text-cyan-700 whitespace-nowrap px-2 py-1 ${
                        isActive ? 'text-cyan-700 font-semibold' : ''
                      }`}
                    >
                      <span>{group.label}</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isOpen && (
                      <div className="absolute top-full left-0 mt-3 w-72 rounded-2xl shadow-2xl p-3 z-50 border border-slate-200 bg-white backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-150">
                        <div className="px-3 py-2 border-b border-slate-200 mb-2 flex items-center justify-between">
                          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider font-mono">
                            {group.label}
                          </span>
                          {group.id !== 'solutions' && (
                            <button
                              onClick={() => handleNav('services')}
                              className="text-xs text-cyan-400 hover:underline font-semibold"
                            >
                              View All
                            </button>
                          )}
                        </div>
                        <div className="space-y-3">
                          {sections.map((section) => (
                            <div key={section.label || group.id}>
                              {section.label && (
                                <div className="px-3 pt-1 pb-1 text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">
                                  {section.label}
                                </div>
                              )}
                              <div className="space-y-1">
                                {section.items.map((item) => {
                                  const Icon = SERVICE_ICONS[item.serviceId ?? ''] || ShieldCheck;
                                  if (item.externalUrl) {
                                    return (
                                      <a
                                        key={item.label}
                                        href={item.externalUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => setActiveMenu(null)}
                                        className="w-full text-left p-2.5 rounded-xl text-xs text-slate-700 hover:bg-orange-50 hover:text-orange-800 transition-all flex items-center justify-between group"
                                      >
                                        <div className="flex items-center gap-2.5 min-w-0">
                                          <div className="w-7 h-7 rounded-lg bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 shrink-0 group-hover:scale-105 transition-transform">
                                            <ShieldCheck className="w-3.5 h-3.5" />
                                          </div>
                                          <span className="font-semibold text-slate-900 block truncate">{item.label}</span>
                                        </div>
                                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 opacity-100 transition-all shrink-0 ml-2" />
                                      </a>
                                    );
                                  }
                                  return (
                                    <button
                                      key={item.label}
                                      onClick={() => handleNav(item.page ?? 'services', item.serviceId)}
                                      className="w-full text-left p-2.5 rounded-xl text-xs text-slate-700 hover:bg-orange-50 hover:text-orange-800 transition-all flex items-center justify-between group"
                                    >
                                      <div className="flex items-center gap-2.5 min-w-0">
                                        <div className="w-7 h-7 rounded-lg bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 shrink-0 group-hover:scale-105 transition-transform">
                                          <Icon className="w-3.5 h-3.5" />
                                        </div>
                                        <span className="font-semibold text-slate-900 block truncate">{item.label}</span>
                                      </div>
                                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 opacity-0 group-hover:opacity-100 transition-all shrink-0 ml-2" />
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => handleNav('research')}
              className={`transition-colors hover:text-cyan-700 whitespace-nowrap px-2 py-1 ${
                currentPage === 'research' || currentPage === 'presilion' ? 'text-cyan-700 font-semibold' : ''
              }`}
            >
              Research
            </button>

            <button
              onClick={() => handleNav('gallery')}
              className={`transition-colors hover:text-cyan-700 whitespace-nowrap px-2 py-1 ${
                currentPage === 'gallery' ? 'text-cyan-700 font-semibold' : ''
              }`}
            >
              Media
            </button>

            <button
              onClick={() => handleNav('careers')}
              className={`transition-colors hover:text-cyan-700 whitespace-nowrap px-2 py-1 ${
                currentPage === 'careers' ? 'text-cyan-700 font-semibold' : ''
              }`}
            >
              Careers
            </button>

            <button
              onClick={() => handleNav('contact')}
              className={`transition-colors hover:text-cyan-700 whitespace-nowrap px-2 py-1 ${
                currentPage === 'contact' ? 'text-cyan-700 font-semibold' : ''
              }`}
            >
              Contact
            </button>
          </nav>

        </div>
      </header>
    </>
  );
}
