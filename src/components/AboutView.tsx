import { useState } from 'react';
import { aboutHero, researchBoardroom } from '../assets/images';
import { COMPANY_INFO, CORE_VALUES, TEAM_MEMBERS } from '../data/content';
import { TeamMember } from '../types';
import { CyberBeamHeader } from './CyberBackground';
import { TextReveal, ParagraphReveal } from './TextReveal';
import { 
  ShieldCheck, 
  Target, 
  Compass, 
  Award, 
  Users, 
  Activity, 
  Sparkles, 
  X, 
  ArrowRight,
  CheckCircle2,
  GraduationCap
} from 'lucide-react';

interface AboutViewProps {
  onNavigateContact: () => void;
}

const VALUE_ICONS: Record<string, any> = {
  ShieldCheck,
  Sparkles,
  Award,
  Users,
  Activity,
};

export function AboutView({ onNavigateContact }: AboutViewProps) {
  const [selectedLeader, setSelectedLeader] = useState<TeamMember | null>(null);

  return (
    <div className="min-h-screen pb-24 bg-gradient-to-b from-slate-50 via-white to-blue-50/60 text-slate-900">
      {/* Header with Dark Holographic Cyber Globe Backdrop */}
      <CyberBeamHeader
        title="About Cybertracs"
        subtitle="Empowering enterprises with cutting-edge IT advisory, rigorous compliance certifications, and applied research in cybersecurity resilience."
        kicker="FOUNDED IN 2019 · BENGALURU, INDIA"
        bgImage={aboutHero}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-20">
        
        {/* Company Overview & Trust Badges with Authentic Photo */}
        <div className="bg-gradient-to-br from-blue-50 via-white to-orange-50/70 rounded-2xl overflow-hidden border border-blue-100 shadow-lg shadow-blue-950/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
            
            {/* Left 7 cols: Story & Values */}
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-4">
              <ParagraphReveal
                text="Cybertracs Technologies & Research Private Limited, founded in 2019, is a trusted Indian startup specialising in Advisory Services in the Field of Information Technology and Cyber Security. Our expert team addresses the challenges in Information Technology Systems and Cyber Security Management, combining cutting-edge technology, training, research, and compliance with both Indian and international standards. With deep expertise in Networking, ISO 27001, and legal compliance, we provide tailored solutions to safeguard your business."
                delay={0.1}
                className="text-sm text-slate-600 leading-relaxed"
              />

              <div className="p-4 rounded-xl bg-orange-50/70 border border-orange-200 flex items-center gap-3">
                <Award className="w-6 h-6 text-orange-600 shrink-0" />
                <p className="text-xs font-medium text-slate-800">
                  We are a <strong className="text-orange-600 font-bold">MSME & DIPP Approved Startup</strong>, committed to delivering top-tier security solutions for the evolving cyber landscape.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-blue-700 font-semibold">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ISO 27001 Advisory
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Indian DPDP Act Compliance
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  IEEE Published Research
                </span>
              </div>
            </div>

            {/* Right 5 cols: Photo */}
            <div className="lg:col-span-5 relative flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-200 bg-white">
              <div className="relative h-64 lg:h-72 overflow-hidden">
                <img
                  src={researchBoardroom}
                  alt="Cybertracs corporate leadership in Bengaluru"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision Section (White Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission */}
          <div className="bg-gradient-to-br from-orange-50 via-white to-amber-50 rounded-2xl p-8 border border-orange-200 shadow-md shadow-orange-950/5 relative overflow-hidden flex flex-col justify-between group hover:shadow-lg hover:shadow-orange-200/50 transition-shadow">
            <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-orange-200/50 blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 mb-5 group-hover:scale-105 transition-transform">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 tracking-tight">Our Mission</h3>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                {COMPANY_INFO.mission}
              </p>
            </div>
            <div className="relative z-10 mt-6 pt-4 border-t border-orange-100 text-xs font-mono font-bold text-blue-700">
              Reliable · Innovative · Defensible
            </div>
          </div>

          {/* Vision */}
          <div className="bg-gradient-to-br from-cyan-50 via-white to-blue-50 rounded-2xl p-8 border border-cyan-200 shadow-md shadow-cyan-950/5 relative overflow-hidden flex flex-col justify-between group hover:shadow-lg hover:shadow-cyan-200/50 transition-shadow">
            <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-cyan-200/50 blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700 mb-5 group-hover:scale-105 transition-transform">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 tracking-tight">Our Vision</h3>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                {COMPANY_INFO.vision}
              </p>
            </div>
            <div className="relative z-10 mt-6 pt-4 border-t border-cyan-100 text-xs font-mono font-bold text-orange-600">
              Resilient · Adaptive · Future-Fortified
            </div>
          </div>
        </div>

        {/* Core Values Section (White Cards) */}
        <div className="space-y-8">
          <div className="relative max-w-4xl mx-auto h-44 sm:h-52 rounded-2xl overflow-hidden border border-blue-200 shadow-lg bg-gradient-to-r from-slate-950 via-blue-950 to-cyan-900">
            <div className="absolute inset-y-0 left-0 flex max-w-2xl flex-col justify-center p-6 sm:p-8">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Our Values</h3>
              <p className="mt-2 text-xs sm:text-sm text-blue-100">
                Integrity, innovation, excellence, collaboration, and resilience guide every engagement.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {CORE_VALUES.map((val, idx) => {
              const Icon = VALUE_ICONS[val.icon] || ShieldCheck;
              const isFifth = idx === 4;

              // Distinct color themes for each value box
              const themes = [
                {
                  bg: 'bg-gradient-to-b from-emerald-50/80 via-white to-white',
                  border: 'border-emerald-300 hover:border-emerald-500 hover:shadow-emerald-100',
                  iconBox: 'bg-emerald-100 text-emerald-700 border-emerald-200',
                  pill: 'text-emerald-700 bg-emerald-50 border-emerald-200',
                  title: 'text-emerald-950',
                },
                {
                  bg: 'bg-gradient-to-b from-cyan-50/80 via-white to-white',
                  border: 'border-cyan-300 hover:border-cyan-500 hover:shadow-cyan-100',
                  iconBox: 'bg-cyan-100 text-cyan-700 border-cyan-200',
                  pill: 'text-cyan-700 bg-cyan-50 border-cyan-200',
                  title: 'text-cyan-950',
                },
                {
                  bg: 'bg-gradient-to-b from-amber-50/80 via-white to-white',
                  border: 'border-amber-300 hover:border-amber-500 hover:shadow-amber-100',
                  iconBox: 'bg-amber-100 text-amber-700 border-amber-200',
                  pill: 'text-amber-700 bg-amber-50 border-amber-200',
                  title: 'text-amber-950',
                },
                {
                  bg: 'bg-gradient-to-b from-blue-50/80 via-white to-white',
                  border: 'border-blue-300 hover:border-blue-500 hover:shadow-blue-100',
                  iconBox: 'bg-blue-100 text-blue-700 border-blue-200',
                  pill: 'text-blue-700 bg-blue-50 border-blue-200',
                  title: 'text-blue-950',
                },
                {
                  bg: 'bg-gradient-to-b from-purple-50/80 via-white to-white',
                  border: 'border-purple-300 hover:border-purple-500 hover:shadow-purple-100',
                  iconBox: 'bg-purple-100 text-purple-700 border-purple-200',
                  pill: 'text-purple-700 bg-purple-50 border-purple-200',
                  title: 'text-purple-950',
                },
              ];
              const t = themes[idx % themes.length];

              return (
                <div
                  key={idx}
                  className={`${t.bg} ${t.border} p-6 sm:p-7 rounded-2xl border shadow-sm hover:shadow-md transition-all flex flex-col justify-between ${
                    isFifth ? 'md:col-span-2 md:max-w-md md:mx-auto w-full' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-11 h-11 rounded-xl ${t.iconBox} border flex items-center justify-center shadow-xs`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${t.pill}`}>
                        Principle 0{idx + 1}
                      </span>
                    </div>
                    <h4 className={`text-base font-bold ${t.title} leading-snug`}>
                      {val.title}
                    </h4>
                    <p className="text-xs text-slate-600 mt-2.5 leading-relaxed font-normal">
                      {val.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Management Team Section (White Cards) */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <TextReveal
              text="Management Team"
              as="h3"
              delay={0.1}
              highlightWords={['Management', 'Team']}
              highlightClass="text-blue-700"
              className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight"
            />
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              Experienced leaders combining academic research rigor with decades of field cybersecurity delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {TEAM_MEMBERS.map((member, idx) => (
              <div
                key={idx}
                className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50/40 to-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-lg hover:border-blue-400 transition-all group"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-600 to-orange-400" />
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-orange-600 font-bold uppercase tracking-wider">
                      {member.role}
                    </span>
                    <span className="text-xs font-mono text-slate-400">Leadership</span>
                  </div>

                  <h4 className="text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                    {member.name}
                  </h4>

                  {member.credentials && (
                    <p className="text-xs font-mono text-blue-700 font-semibold">
                      {member.credentials}
                    </p>
                  )}

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {member.bio}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {member.expertise.map((exp, i) => (
                      <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>

                {member.fullBio && (
                  <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
                    <button
                      onClick={() => setSelectedLeader(member)}
                      className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
                    >
                      <span>Know More</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="rounded-2xl p-8 sm:p-10 border-2 border-blue-400/40 bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-950 flex flex-col sm:flex-row items-center justify-between gap-6 text-white relative overflow-hidden shadow-2xl shadow-blue-950/30">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-400/20 via-transparent to-transparent pointer-events-none" />
          <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-cyan-400/15 rounded-full blur-2xl pointer-events-none" />
          <div className="space-y-2 text-center sm:text-left relative z-10">
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Ready to transform your IT & Cyber Security?
            </h3>
            <p className="text-xs sm:text-sm text-blue-100 font-medium max-w-xl leading-relaxed">
              Connect with our advisory principals in Bengaluru for an initial discovery and readiness consultation.
            </p>
          </div>
          <button
            onClick={onNavigateContact}
            className="relative z-10 px-7 py-3 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-orange-600 to-amber-600 rounded-xl hover:from-orange-500 hover:to-amber-500 shadow-xl shadow-orange-950/50 transition-all hover:scale-105 whitespace-nowrap"
          >
            Get In Touch
          </button>
        </div>
      </div>

      {/* Leadership Bio Modal */}
      {selectedLeader && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
          <div className="relative w-full max-w-xl bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-2xl text-slate-900">
            <button
              onClick={() => setSelectedLeader(null)}
              className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-mono text-orange-600 font-bold uppercase tracking-wider">
              {selectedLeader.role}
            </span>

            <h3 className="text-2xl font-bold text-slate-900 mt-1">
              {selectedLeader.name}
            </h3>

            {selectedLeader.credentials && (
              <p className="text-xs font-mono text-blue-700 font-semibold mt-1">
                {selectedLeader.credentials}
              </p>
            )}

            <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {selectedLeader.fullBio ?? selectedLeader.bio}
            </div>

            <div className="mt-4">
              <span className="text-xs font-bold text-slate-900 font-mono block mb-2">Areas of Strategic Authority</span>
              <div className="flex flex-wrap gap-2">
                {selectedLeader.expertise.map((e, idx) => (
                  <span key={idx} className="text-xs px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200 font-medium">
                    {e}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setSelectedLeader(null)}
                className="px-5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
