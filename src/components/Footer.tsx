import { PageId } from '../types';
import { COMPANY_INFO } from '../data/content';
import { cybertracsFooterLogo } from '../assets/images';
import { MapPin, Mail, Linkedin, Shield, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId, serviceId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerServices = [
    { label: 'Information Technology Advisory Services', serviceId: 'it-advisory' },
    { label: 'Cybersecurity Advisory Services', serviceId: 'cyber-security' },
    { label: 'ISO 27001', serviceId: 'iso-27001' },
    { label: 'DPDPA', serviceId: 'dpdpa-compliance' },
  ];

  const footerSolutions = [
    { label: 'Presilion', href: 'https://presilion.com' },
    { label: 'Rapid7', href: 'https://www.rapid7.com/' },
    { label: 'Akamai Guardicore', href: 'https://www.akamai.com/products/akamai-guardicore-segmentation' },
  ];

  return (
    <footer className="relative bg-white border-t border-slate-200 text-slate-700 pt-16 pb-12 z-10">
      {/* Top subtle glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-slate-300 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          
          {/* Column 1: Brand & Overview (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => {
                window.location.hash = 'home';
                window.location.reload();
              }}
              className="block text-left focus:outline-none"
              aria-label="Refresh Cybertracs website"
            >
              <img
                src={cybertracsFooterLogo}
                alt="Cybertracs Technologies | Consulting | Research"
                className="w-full max-w-[280px] h-auto"
              />
            </button>

            <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
              {COMPANY_INFO.summary}
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs text-slate-700 font-mono">
              <Shield className="w-4 h-4 text-orange-500 shrink-0" />
              <span>{COMPANY_INFO.recognition} · Founded {COMPANY_INFO.founded}</span>
            </div>

          </div>

          {/* Column 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-slate-950 uppercase tracking-wider font-mono">Company</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-slate-950 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-slate-950 transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('research')}
                  className="hover:text-slate-950 transition-colors"
                >
                  Research
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('gallery')}
                  className="hover:text-slate-950 transition-colors"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('careers')}
                  className="hover:text-slate-950 transition-colors"
                >
                  Careers
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-slate-950 transition-colors"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Services (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-slate-950 uppercase tracking-wider font-mono">Services</h4>
            <ul className="space-y-2 text-xs">
              {footerServices.map((service) => (
                <li key={service.serviceId}>
                  <button
                    onClick={() => onNavigate('services', service.serviceId)}
                    className="text-left hover:text-slate-950 transition-colors line-clamp-1"
                  >
                    {service.label}
                  </button>
                </li>
              ))}
            </ul>

            <h4 className="pt-3 text-xs font-bold text-slate-950 uppercase tracking-wider font-mono">Solutions</h4>
            <ul className="space-y-2 text-xs">
              {footerSolutions.map((solution) => (
                <li key={solution.href}>
                  <a
                    href={solution.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-slate-950 transition-colors"
                  >
                    {solution.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Social (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-slate-950 uppercase tracking-wider font-mono">Contact Us</h4>
            <div className="space-y-2.5 text-xs text-slate-600">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                <span className="leading-snug">{COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-600 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-slate-950 transition-colors">
                  {COMPANY_INFO.email}
                </a>
              </div>

              <div className="pt-2">
                <span className="text-xs font-semibold text-slate-700 block mb-1.5 font-mono">Follow Us</span>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <p>© 2026 Cybertracs Technologies & Research Private Limited. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <button
              onClick={() => onNavigate('contact')}
              className="hover:text-slate-950 transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="hover:text-slate-950 transition-colors"
            >
              Terms of Advisory
            </button>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-slate-700 hover:text-slate-950 transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
