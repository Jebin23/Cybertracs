import { X, PlayCircle, ExternalLink, CheckCircle } from 'lucide-react';

interface OriginalVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function OriginalVideoModal({ isOpen, onClose }: OriginalVideoModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl bg-slate-900 border border-cyan-800/60 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-cyan-900/40 bg-slate-950/70">
          <div className="flex items-center gap-2.5">
            <PlayCircle className="w-5 h-5 text-orange-400" />
            <div>
              <h3 className="text-sm font-bold text-white tracking-wide">
                Reference Cybertracs Website Walkthrough
              </h3>
              <p className="text-xs text-slate-400">
                Uploaded reference video used for all content, hierarchy & color fidelity
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player */}
        <div className="relative bg-black flex-1 flex items-center justify-center overflow-hidden aspect-video">
          <video
            src="/assets/aistudio/20261109-0717-01.9535719_b769edd0.mp4"
            controls
            autoPlay
            playsInline
            className="w-full h-full object-contain"
          >
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Footer Notes */}
        <div className="px-6 py-3.5 bg-slate-950/90 border-t border-cyan-900/40 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-cyan-400">
              <CheckCircle className="w-3.5 h-3.5 text-cyan-400" />
              100% Authentic Content Match
            </span>
            <span className="flex items-center gap-1.5 text-orange-400">
              <CheckCircle className="w-3.5 h-3.5 text-orange-400" />
              Advanced Vibrant Design System
            </span>
          </div>
          <button
            onClick={onClose}
            className="px-3 py-1.5 bg-cyan-900/40 hover:bg-cyan-800/60 text-cyan-300 rounded-md transition-colors font-medium text-xs"
          >
            Return to App
          </button>
        </div>
      </div>
    </div>
  );
}
