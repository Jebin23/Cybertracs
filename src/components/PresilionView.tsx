import { ArrowRight, ShieldCheck, Users, Workflow } from 'lucide-react';
import { CyberBeamHeader } from './CyberBackground';

interface PresilionViewProps {
  onNavigateContact: (serviceTitle?: string) => void;
}

const SERVICE_POINTS = [
  {
    title: 'Your Security Team Stays Focused',
    description: 'Your people can concentrate on security operations while the awareness program is managed continuously.',
    icon: ShieldCheck,
  },
  {
    title: 'We Manage the Awareness Program',
    description: 'Cybertracs experts plan, run, optimize, and improve your security awareness campaigns.',
    icon: Workflow,
  },
  {
    title: 'Continuous Human Risk Reduction',
    description: 'Move beyond one-time training with ongoing, measurable programs that strengthen employee behaviour.',
    icon: Users,
  },
];

export function PresilionView({ onNavigateContact }: PresilionViewProps) {
  return (
    <div className="min-h-screen pb-24 bg-white text-slate-900">
      <CyberBeamHeader
        title="PresiliON™ MSAaaS"
        subtitle="Managed Security Awareness as a Service"
        kicker="CYBERTRACS RESEARCH INITIATIVE"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-10 shadow-sm">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-orange-600">
              Managed Security Awareness
            </span>
            <h2 className="mt-3 text-2xl sm:text-4xl font-black tracking-tight text-slate-900">
              Security awareness managed for you
            </h2>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-600">
              PresiliON™ is a Managed Security Awareness as a Service (MSAaaS) offering from Cybertracs Technologies &amp; Research Private Limited, Bangalore, India.
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
              Founded in 2019, Cybertracs is a trusted Indian startup specialising in advisory services in information technology and cyber security.
            </p>
            <button
              onClick={() => onNavigateContact('PresiliON MSAaaS')}
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-800"
            >
              Discuss PresiliON
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-950 p-7 text-white shadow-xl">
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-300">
              PresiliON™ MSAaaS
            </p>
            <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold leading-tight">
              Your Security Team Focuses on Security.
            </h3>
            <p className="mt-4 text-lg font-bold text-orange-300">
              We Manage the Security Awareness Program.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICE_POINTS.map(({ title, description, icon: Icon }) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-700">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
            </article>
          ))}
        </div>

        <div className="rounded-2xl border border-orange-200 bg-orange-50 p-6 sm:p-8">
          <p className="text-base sm:text-lg font-bold text-slate-900">
            Instead of purchasing software and managing campaigns internally, our experts continuously run, optimize, and improve your awareness program.
          </p>
        </div>
      </section>
    </div>
  );
}
