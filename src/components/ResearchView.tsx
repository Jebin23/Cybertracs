import { useState } from 'react';
import { aboutHero } from '../assets/images';
import { RESEARCH_PAPERS } from '../data/content';
import { ResearchPaper } from '../types';
import { CyberBeamHeader } from './CyberBackground';
import { TextReveal, ParagraphReveal } from './TextReveal';
import { 
  FileText, 
  Sparkles, 
  Check, 
  X, 
  Search, 
  ArrowRight,
  Award
} from 'lucide-react';

interface ResearchViewProps {
  onNavigateContact: () => void;
}

export function ResearchView({ onNavigateContact }: ResearchViewProps) {
  const [selectedPaper, setSelectedPaper] = useState<ResearchPaper | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredPapers = RESEARCH_PAPERS.filter((paper) => {
    const matchesFilter = filter === 'all' || paper.category === filter;
    const matchesSearch = 
      paper.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.authors.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const publishedPapers = filteredPapers.filter(
    (p) => p.category === 'journal' || p.category === 'ieee_conference'
  );
  const underPublicationPapers = filteredPapers.filter((p) => p.category === 'under_publication');
  const inProgressPapers = filteredPapers.filter((p) => p.category === 'in_progress');

  const copyCitation = (paper: ResearchPaper) => {
    const citation = `${paper.authors}, "${paper.title}", ${paper.publication}, ${paper.year}.${paper.doi ? ` DOI: ${paper.doi}` : ''}`;
    navigator.clipboard.writeText(citation);
    setCopiedId(paper.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="min-h-screen pb-24 bg-white text-slate-900">
      {/* Header */}
      <CyberBeamHeader
        title="Research & Scientific Publications"
        subtitle="Bridging theoretical computer science, applied AI resilience, and enterprise cybersecurity with peer-reviewed IEEE publications and ongoing field investigations."
        kicker="CYBERTRACS RESEARCH LAB"
        bgImage={aboutHero}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        
        {/* Filter and Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 border border-slate-200 rounded-xl overflow-x-auto w-full sm:w-auto">
            <button
              onClick={() => setFilter('all')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                filter === 'all' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Research
            </button>
            <button
              onClick={() => setFilter('ieee_conference')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                filter === 'ieee_conference' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              IEEE Conferences
            </button>
            <button
              onClick={() => setFilter('journal')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                filter === 'journal' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              International Journals
            </button>
            <button
              onClick={() => setFilter('in_progress')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                filter === 'in_progress' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Active Investigations
            </button>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by topic, author, AI..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
            />
          </div>
        </div>

        {/* Section 1: Published Articles in International Journals & IEEE Conferences (White Cards) */}
        {publishedPapers.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  Research Articles in International Journal/Papers
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Presented in International Conferences and published in recognized scientific indices
                </p>
              </div>
              <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-mono font-bold border border-blue-200">
                {publishedPapers.length} Peer-Reviewed Works
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {publishedPapers.map((paper) => (
                  <div
                    key={paper.id}
                    className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-500 transition-all flex flex-col justify-between group"
                  >
                    <div className="space-y-4">
                      {/* Replaced publisher box with vibrant corporate blue */}
                      <div className="p-3 rounded-xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 flex items-center justify-between text-white shadow-xs">
                        <div className="flex items-center gap-2">
                          <Award className="w-4 h-4 text-cyan-200" />
                          <span className="text-xs font-bold text-white font-mono tracking-wide">
                            {paper.publisher}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-blue-100 font-bold">{paper.year}</span>
                      </div>

                      <h4 className="text-base font-bold text-slate-900 leading-snug group-hover:text-blue-700 transition-colors">
                        {paper.title}
                      </h4>

                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {paper.authors}. {paper.publication}.
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {paper.tags.map((t, i) => (
                          <span key={i} className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <button
                        onClick={() => copyCitation(paper)}
                        className="text-xs text-slate-600 hover:text-blue-700 transition-colors flex items-center gap-1 font-mono font-bold"
                      >
                        {copiedId === paper.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-600 font-bold">Copied!</span>
                          </>
                        ) : (
                          <>
                            <FileText className="w-3.5 h-3.5 text-blue-600" />
                            <span>Cite</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => setSelectedPaper(paper)}
                        className="px-4 py-2 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors flex items-center gap-1.5 shadow-xs"
                      >
                        <span>Know More</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
              ))}
            </div>
          </div>
        )}

        {/* Section 2: Research Work under Publication */}
        {underPublicationPapers.length > 0 && (
          <div className="mt-16">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-2">
              Research Work under Publication
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Empirical investigations currently in editorial and peer review cycles
            </p>

            <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm relative overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-8 space-y-3">
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded text-xs font-mono font-bold text-orange-700 bg-orange-100 border border-orange-200">
                    <Sparkles className="w-3 h-3 text-orange-600" />
                    <span>Special Issue on Threat Prevention in India</span>
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-slate-900">
                    {underPublicationPapers[0].title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {underPublicationPapers[0].abstract}
                  </p>
                  <p className="text-xs text-blue-700 font-mono font-semibold">
                    Author: {underPublicationPapers[0].authors}
                  </p>
                </div>

                <div className="md:col-span-4 flex flex-col items-start md:items-end justify-center gap-3">
                  <button
                    onClick={() => setSelectedPaper(underPublicationPapers[0])}
                    className="px-5 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-orange-600 to-amber-600 rounded-lg hover:from-orange-500 hover:to-amber-500 transition-all shadow-sm"
                  >
                    View Study Scope
                  </button>
                  <span className="text-[11px] text-slate-500 font-mono">Status: In Final Review</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Section 3: Active R&D Initiatives */}
        {inProgressPapers.length > 0 && (
          <div className="mt-16">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-2">
              Research Work under progress
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Active engineering projects at Cybertracs Research Lab developing next-generation security models
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {inProgressPapers.map((paper, idx) => (
                <div
                  key={paper.id}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-orange-600 font-bold">
                        0{idx + 1}. INITIATIVE
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 font-bold">
                        ACTIVE R&D
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-slate-900 leading-snug">
                      {paper.title}
                    </h4>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {paper.abstract}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500 font-mono">
                      Lab: Cybertracs Applied Security Group
                    </span>
                    <button
                      onClick={() => setSelectedPaper(paper)}
                      className="text-xs font-bold text-blue-700 hover:text-blue-800 flex items-center gap-1"
                    >
                      <span>Read Abstract</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Banner */}
        <div className="mt-20 rounded-2xl p-8 sm:p-10 border-2 border-blue-400/40 bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-950 text-white flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-2xl shadow-blue-950/30">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-400/20 via-transparent to-transparent pointer-events-none" />
          <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-cyan-400/15 rounded-full blur-2xl pointer-events-none" />
          <div className="space-y-2 text-center md:text-left relative z-10">
            <h3 className="text-2xl font-black text-white tracking-tight">
              Innovating solutions through cutting-edge research and insights
            </h3>
            <p className="text-xs sm:text-sm text-blue-100 max-w-xl font-medium leading-relaxed">
              We optimize your IT infrastructure with our expert advisory on IT & security, boosting resilience, and long-term success. Our services cover business continuity and enterprise risk management.
            </p>
          </div>
          <button
            onClick={onNavigateContact}
            className="relative z-10 px-7 py-3 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-orange-600 to-amber-600 rounded-xl hover:from-orange-500 hover:to-amber-500 shadow-xl shadow-orange-950/50 transition-all hover:scale-105 whitespace-nowrap"
          >
            Get Started
          </button>
        </div>
      </div>

      {/* Research Paper Detail Modal */}
      {selectedPaper && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto text-slate-900">
            <button
              onClick={() => setSelectedPaper(null)}
              className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-blue-50 border border-blue-200 text-xs font-mono font-bold text-blue-700 mb-3">
              <span>{selectedPaper.publisher}</span>
              <span>·</span>
              <span>{selectedPaper.year}</span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug pr-6">
              {selectedPaper.title}
            </h3>

            <div className="mt-3 text-xs text-slate-600 font-mono">
              <p><span className="text-slate-900 font-bold">Authors:</span> {selectedPaper.authors}</p>
              <p className="mt-1"><span className="text-slate-900 font-bold">Publication:</span> {selectedPaper.publication}</p>
              {selectedPaper.doi && (
                <p className="mt-1 text-blue-700 font-semibold">
                  <span className="text-slate-900 font-bold">DOI:</span> {selectedPaper.doi}
                </p>
              )}
            </div>

            <div className="mt-5 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
              <span className="font-bold text-slate-900 block mb-2 font-mono uppercase tracking-wide">
                Abstract & Methodological Contribution
              </span>
              {selectedPaper.abstract}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => copyCitation(selectedPaper)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors flex items-center gap-1.5 font-mono"
              >
                {copiedId === selectedPaper.id ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span className="text-emerald-700">Citation Copied!</span>
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4 text-blue-700" />
                    <span>Copy Full Citation</span>
                  </>
                )}
              </button>

              <button
                onClick={() => setSelectedPaper(null)}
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
