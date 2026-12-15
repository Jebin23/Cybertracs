import { ArrowRight, Lightbulb, ShieldCheck, Users } from 'lucide-react';
import { researchBoardroom } from '../assets/images';
import { CyberBeamHeader } from './CyberBackground';

interface CareersViewProps {
  onNavigateContact: () => void;
}

const CAREER_AREAS = [
  {
    title: 'Cybersecurity & IT Advisory',
    description: 'Help organizations strengthen their security posture through practical, research-backed guidance.',
    icon: ShieldCheck,
  },
  {
    title: 'Compliance & Risk',
    description: 'Support teams as they build resilient governance, privacy, and compliance programs.',
    icon: Users,
  },
  {
    title: 'Research & Innovation',
    description: 'Explore emerging technologies and turn new ideas into useful security insights.',
    icon: Lightbulb,
  },
];

export function CareersView({ onNavigateContact }: CareersViewProps) {
  return (
    <div className="min-h-screen pb-24 bg-white text-slate-900">
      <CyberBeamHeader
        title="Careers at Cybertracs"
        subtitle="Bring your curiosity and expertise to work that helps organizations build a safer, more resilient digital future."
        kicker="GROW WITH US"
        bgImage={researchBoardroom}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-10 shadow-sm">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-orange-600">
              Make an impact
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Build skills that protect what matters
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Our work brings together technology, security, compliance, and research. We value thoughtful problem-solvers who want to keep learning and make a meaningful difference for clients.
            </p>
            <button
              onClick={onNavigateContact}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-800"
            >
              Get in touch
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="h-64 overflow-hidden rounded-xl border border-slate-200">
            <img
              src={researchBoardroom}
              alt="Cybersecurity research and collaboration"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Explore our areas of work</h2>
            <p className="mt-2 text-sm text-slate-600">
              A snapshot of the teams and disciplines that make up our work.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CAREER_AREAS.map(({ title, description, icon: Icon }) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-700">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
