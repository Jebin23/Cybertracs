import { useEffect, useState } from 'react';
import { socMonitoringRoom } from '../assets/images';
import { SERVICES } from '../data/content';
import { CyberBeamHeader } from './CyberBackground';
import { TextReveal, ParagraphReveal } from './TextReveal';
import { 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Server, 
  Lock, 
  Radio, 
  AlertTriangle, 
  Headphones, 
  FileCheck,
  TrendingUp,
  Cpu,
  Layers
} from 'lucide-react';

interface ServicesViewProps {
  initialServiceId?: string;
  onNavigateContact: (selectedService?: string) => void;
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

export function ServicesView({ initialServiceId, onNavigateContact }: ServicesViewProps) {
  const [activeTab, setActiveTab] = useState<string>(
    initialServiceId && SERVICES.some(s => s.id === initialServiceId) 
      ? initialServiceId 
      : SERVICES[0].id
  );

  const [activeSubView, setActiveSubView] = useState<'both' | 'benefits' | 'delivery'>('both');

  useEffect(() => {
    setActiveTab(
      initialServiceId && SERVICES.some((service) => service.id === initialServiceId)
        ? initialServiceId
        : SERVICES[0].id
    );
  }, [initialServiceId]);

  const currentService = SERVICES.find((s) => s.id === activeTab) || SERVICES[0];
  const IconComponent = SERVICE_ICONS[currentService.id] || ShieldCheck;

  return (
    <div className="min-h-screen pb-24 bg-white text-slate-900">
      {/* Dynamic Header */}
      <CyberBeamHeader
        title="Full-Spectrum Advisory Services"
        subtitle="Strengthening, optimizing, and fortifying your enterprise IT infrastructure with research-backed cybersecurity and continuous operational resilience."
        kicker="CYBERTRACS ADVISORY CAPABILITIES"
        bgImage={socMonitoringRoom}
      />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        
        {/* Service Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none border-b border-slate-200">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] || ShieldCheck;
            const isActive = service.id === activeTab;
            return (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-blue-700 text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                <span>{service.title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Service Hero Card */}
        <div className="mt-8 bg-slate-50 rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
            {/* Left 7 cols: Title & Overview */}
            <div className="lg:col-span-7 space-y-4">
              {currentService.badge && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono font-bold text-orange-600 bg-orange-50 border border-orange-200">
                  <IconComponent className="w-4 h-4 text-orange-600" />
                  <span>{currentService.badge}</span>
                </div>
              )}

              <TextReveal
                text={currentService.title}
                as="h2"
                delay={0.1}
                className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug"
              />

              <ParagraphReveal
                text={currentService.fullDesc}
                delay={0.15}
                className="text-sm sm:text-base text-slate-600 leading-relaxed"
              />

              <div className="pt-2 flex flex-wrap gap-2">
                {currentService.keyHighlights.map((hl, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 text-xs text-blue-800 font-mono bg-blue-50 px-3 py-1 rounded-md border border-blue-200 font-medium"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-700" />
                    {hl}
                  </span>
                ))}
              </div>

              <div className="pt-4">
                <button
                  onClick={() => onNavigateContact(currentService.title)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-orange-600 to-amber-600 rounded-lg hover:from-orange-500 hover:to-amber-500 shadow-md shadow-orange-900/30 transition-all hover:scale-[1.02]"
                >
                  <span>Request Advisory Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right 5 cols: Advisory Methodology */}
            <div className="lg:col-span-5 bg-white rounded-xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <span className="text-xs font-mono text-blue-700 font-bold uppercase tracking-wider">
                  ADVISORY METHODOLOGY
                </span>
                <span className="text-[10px] font-mono text-slate-500">
                  STANDARD: ISO/IEC · NIST
                </span>
              </div>

              <div className="space-y-3">
                {currentService.id === 'cyber-security' ? (
                  <>
                    <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                        <Layers className="w-4 h-4 text-blue-700" />
                        <span>1. Security Assessment</span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                        Identify vulnerabilities and potential cyber threats.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                        <Cpu className="w-4 h-4 text-orange-600" />
                        <span>2. Risk Management</span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                        Develop strategies to minimize security risks.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                        <TrendingUp className="w-4 h-4 text-emerald-600" />
                        <span>3. Continuous Protection</span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                        Monitor, strengthen, and maintain cybersecurity defenses.
                      </p>
                    </div>
                  </>
                ) : currentService.id === 'iso-27001' ? (
                  <>
                    <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                        <Layers className="w-4 h-4 text-blue-700" />
                        <span>1. Gap Assessment</span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                        Evaluate existing security practices against ISO 27001 requirements.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                        <Cpu className="w-4 h-4 text-orange-600" />
                        <span>2. Documentation & Implementation</span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                        Develop necessary policies, procedures, and security controls.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                        <TrendingUp className="w-4 h-4 text-emerald-600" />
                        <span>3. Compliance & Certification Support</span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                        Ensure audit readiness and guide the certification process.
                      </p>
                    </div>
                  </>
                ) : currentService.id === 'dpdpa-compliance' ? (
                  <>
                    <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                        <Layers className="w-4 h-4 text-blue-700" />
                        <span>1. Privacy Assessment</span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                        Identify personal data risks and compliance gaps.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                        <Cpu className="w-4 h-4 text-orange-600" />
                        <span>2. Policy & Implementation</span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                        Develop privacy policies and data protection practices.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                        <TrendingUp className="w-4 h-4 text-emerald-600" />
                        <span>3. Compliance & Monitoring</span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                        Ensure DPDPA compliance through continuous monitoring and audits.
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                        <Layers className="w-4 h-4 text-blue-700" />
                        <span>Assessment & Analysis</span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                        Identify IT challenges and business needs.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                        <Cpu className="w-4 h-4 text-orange-600" />
                        <span>Strategy & Planning</span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                        Develop effective technology solutions.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                        <TrendingUp className="w-4 h-4 text-emerald-600" />
                        <span>Implementation & Optimization</span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                        Improve performance and IT efficiency.
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Section: Why Choose Our [Service] Services? (Benefits & Delivery) */}
        <div className="mt-16 space-y-8">
          <div className="text-center max-w-3xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Why Choose Our {currentService.title.replace('Services', '').trim()} Services?
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              Combining strategic business value with deep technical execution to ensure seamless integration and measurable outcomes.
            </p>

            {/* Filter Toggle */}
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-xl mt-6">
              <button
                onClick={() => setActiveSubView('both')}
                className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                  activeSubView === 'both' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All Modules
              </button>
              <button
                onClick={() => setActiveSubView('benefits')}
                className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                  activeSubView === 'benefits' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Benefits
              </button>
              <button
                onClick={() => setActiveSubView('delivery')}
                className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                  activeSubView === 'delivery' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Delivery
              </button>
            </div>
          </div>

          {/* Grid Layout: Benefits and Delivery on White Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            
            {/* Left: Benefits */}
            {(activeSubView === 'both' || activeSubView === 'benefits') && (
              <div className={`bg-gradient-to-r from-[#1b3ba3] via-[#1a3ba7] to-[#1a3bab] rounded-2xl p-6 sm:p-8 border border-blue-400/40 shadow-sm flex flex-col justify-between ${activeSubView === 'benefits' ? 'lg:col-span-2' : ''}`}>
                <div>
                  <div className="flex items-center gap-3 pb-4 mb-6 border-b border-blue-300/40">
                    <div className="w-8 h-8 rounded-lg bg-orange-50 border border-orange-200 flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white font-mono uppercase tracking-wide">
                        Strategic Benefits
                      </h4>
                      <p className="text-xs text-blue-100">Measurable return on investment and agility</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {currentService.benefits.map((benefit, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-colors">
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <div>
                            <h5 className="text-sm font-bold text-slate-900">{benefit.title}</h5>
                            <p className="text-xs text-slate-600 mt-1 leading-relaxed">{benefit.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-blue-300/40 text-xs text-blue-100">
                  * Benchmarked against leading global enterprise frameworks and Indian compliance benchmarks.
                </div>
              </div>
            )}

            {/* Right: Delivery */}
            {(activeSubView === 'both' || activeSubView === 'delivery') && (
              <div className={`bg-gradient-to-r from-[#1b3ba3] via-[#1a3ba7] to-[#1a3bab] rounded-2xl p-6 sm:p-8 border border-blue-400/40 shadow-sm flex flex-col justify-between ${activeSubView === 'delivery' ? 'lg:col-span-2' : ''}`}>
                <div>
                  <div className="flex items-center gap-3 pb-4 mb-6 border-b border-blue-300/40">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center">
                      <Layers className="w-4 h-4 text-blue-700" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white font-mono uppercase tracking-wide">
                        Advisory Delivery
                      </h4>
                      <p className="text-xs text-blue-100">Actionable execution modules & governance</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {currentService.delivery.map((item, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-colors">
                        <div className="flex items-start gap-3">
                          <span className="text-xs font-mono font-bold text-blue-700 shrink-0 mt-0.5">
                            0{idx + 1}.
                          </span>
                          <div>
                            <h5 className="text-sm font-bold text-slate-900">{item.title}</h5>
                            <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-blue-300/40 text-xs text-blue-100">
                  Comprehensive audit dossiers and executive summaries provided at each milestone.
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Section: Why [Service] Matters */}
        <div className="mt-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Why {currentService.title.split(' ')[0]} Advisory Matters
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              In a world where technology drives innovation, having a trusted IT advisor can make the difference between staying competitive and falling behind.
            </p>
          </div>

          <div
            className={
              currentService.whyItMatters.length === 3
                ? 'grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto'
                : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'
            }
          >
            {currentService.whyItMatters.map((pillar, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-400 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 mx-auto rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700 mb-4 group-hover:scale-110 transition-transform">
                    <span className="text-sm font-mono font-bold text-orange-600">0{idx + 1}</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 leading-snug group-hover:text-blue-700 transition-colors">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 text-[10px] text-blue-700 font-mono font-bold">
                  Cybertracs Advantage
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-20 rounded-2xl p-8 sm:p-12 border-2 border-blue-400/40 bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-950 text-white relative overflow-hidden shadow-2xl shadow-blue-950/30">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-400/20 via-transparent to-transparent pointer-events-none" />
          <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-cyan-400/15 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                {currentService.id === 'cyber-security'
                  ? 'Stay One Step Ahead of Cyber Threats'
                  : currentService.id === 'iso-27001'
                    ? 'Building Trust Through ISO 27001 Compliance'
                    : currentService.id === 'dpdpa-compliance'
                      ? 'Building Trust Through Responsible Data Protection'
                      : 'Transforming businesses through strategic IT Advisory'}
              </h3>
              <p className="text-sm text-blue-100 max-w-3xl font-medium leading-relaxed">
                {currentService.id === 'cyber-security'
                  ? 'Protect your business with cutting-edge cybersecurity solutions designed to identify vulnerabilities and mitigate risks.'
                  : currentService.id === 'iso-27001'
                    ? 'Strengthen your information security with ISO 27001 documentation and consultancy services designed to establish robust security policies, manage information risks, ensure regulatory compliance, and build a secure and resilient business environment.'
                    : currentService.id === 'dpdpa-compliance'
                      ? 'Protect your business with comprehensive DPDPA compliance consultancy services designed to strengthen data privacy, safeguard personal information, establish effective privacy practices, and ensure compliance with India\'s Digital Personal Data Protection Act.'
                      : 'Empower your business with strategic IT advisory services designed to optimize technology infrastructure, streamline operations, enhance efficiency, and drive sustainable digital transformation.'}
              </p>
            </div>

            <button
              onClick={() => onNavigateContact(currentService.title)}
              className="px-7 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-orange-600 to-amber-600 rounded-xl hover:from-orange-500 hover:to-amber-500 shadow-xl shadow-orange-950/50 transition-all hover:scale-105 whitespace-nowrap shrink-0"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
