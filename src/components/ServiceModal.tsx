import { ServiceItem } from '../types';
import { X, CheckCircle2, ArrowRight, Shield, Layers, Award } from 'lucide-react';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onSchedule: (serviceTitle: string) => void;
}

export function ServiceModal({ service, onClose, onSchedule }: ServiceModalProps) {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl bg-slate-900 border border-cyan-700/50 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-slate-950 via-cyan-950/60 to-slate-950 border-b border-cyan-800/40 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {service.badge && (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-mono font-medium text-orange-400 bg-orange-950/50 border border-orange-800/40 mb-2">
              <Shield className="w-3.5 h-3.5" />
              <span>{service.badge}</span>
            </div>
          )}

          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight pr-8">
            {service.title}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
            {service.shortDesc}
          </p>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-200 text-sm">
          {/* Executive Overview */}
          <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-900/50 leading-relaxed text-slate-300">
            {service.fullDesc}
          </div>

          {/* Delivery Scope */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Layers className="w-4 h-4 text-cyan-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-white font-mono">
                Advisory Delivery Modules
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.delivery.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-lg bg-slate-950/80 border border-cyan-900/30 hover:border-cyan-700/50 transition-colors">
                  <div className="flex items-start gap-2">
                    <span className="text-xs font-mono font-bold text-orange-400 shrink-0 mt-0.5">0{idx + 1}.</span>
                    <div>
                      <h4 className="font-semibold text-white text-xs leading-snug">{item.title}</h4>
                      <p className="mt-1 text-xs text-slate-400 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Benefits */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Award className="w-4 h-4 text-orange-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-white font-mono">
                Measurable Strategic Benefits
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.benefits.map((b, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-slate-950/50 border border-slate-800 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-medium text-xs text-slate-200">{b.title}</h5>
                    <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{b.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer CTA */}
        <div className="p-4 bg-slate-950 border-t border-cyan-900/40 flex items-center justify-between gap-3">
          <div className="text-xs text-slate-400 hidden sm:block">
            Tailored advisory engagement available pan-India & globally.
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onSchedule(service.title);
              }}
              className="px-5 py-2 text-xs font-semibold text-white bg-gradient-to-r from-orange-600 to-amber-600 rounded-lg hover:from-orange-500 hover:to-amber-500 shadow-md transition-all flex items-center gap-1.5"
            >
              <span>Consult on {service.title.split(' ')[0]}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
