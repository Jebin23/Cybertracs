import { ArrowRight, Cpu } from 'lucide-react';
import { CyberBeamHeader } from './CyberBackground';

interface ProductViewProps {
  onNavigateContact: (productName?: string) => void;
}

export function ProductView({ onNavigateContact }: ProductViewProps) {
  return (
    <div className="min-h-screen pb-24 bg-white text-slate-900">
      <CyberBeamHeader
        title="Presilion"
        subtitle="Product information will be added soon."
        kicker="CYBERTRACS PRODUCT"
      />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 sm:p-12 text-center shadow-sm">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-200 bg-blue-50 text-blue-700">
            <Cpu className="h-7 w-7" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">Presilion</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
            Details about the Presilion product will be added here.
          </p>
          <button
            onClick={() => onNavigateContact('Presilion')}
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-600"
          >
            Contact Us
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
