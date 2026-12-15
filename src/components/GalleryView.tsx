import { useState } from 'react';
import { gallerySocSummit } from '../assets/images';
import { GALLERY_ITEMS } from '../data/content';
import { CyberBeamHeader } from './CyberBackground';
import { MapPin, ZoomIn, X, Calendar, Sparkles } from 'lucide-react';
import { GalleryItem } from '../types';

export function GalleryView() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const categories = ['all', 'Research Presentation', 'Industry Training', 'Advisory Summit', 'Research Lab', 'Outreach & MSME'];

  const filteredItems = activeCategory === 'all' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen pb-24 bg-white text-slate-900">
      {/* High-Contrast Header with Bright Tech Image and Crisp Scrim */}
      <CyberBeamHeader
        title="Media & Activity Gallery"
        subtitle="Highlights from scientific conferences, industry cybersecurity workshops, client ISO 27001 certifications, and community technical summits."
        kicker="CYBERTRACS IN ACTION"
        bgImage={gallerySocSummit}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-10">
        
        {/* Intro banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-200 shadow-sm">
          <div>
            <span className="text-xs font-mono font-bold text-orange-600 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Field Engagements & Knowledge Sharing
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-950 mt-1 tracking-tight">
              Capturing Our Cyber Advisory Footprint
            </h2>
          </div>
          <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 px-3.5 py-1.5 rounded-xl border border-blue-200 shrink-0 self-start sm:self-auto">
            {filteredItems.length} Verified Engagements
          </span>
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-slate-200">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                activeCategory === cat
                  ? 'bg-blue-700 text-white shadow-md shadow-blue-900/20'
                  : 'bg-slate-100 text-slate-700 hover:text-slate-950 hover:bg-slate-200 font-semibold'
              }`}
            >
              {cat === 'all' ? 'All Activities' : cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid with Real Vibrant Photos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedPhoto(item)}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between group hover:shadow-xl hover:border-blue-400 transition-all cursor-pointer"
            >
              {/* Real Vibrant Photo Header */}
              <div className="relative h-56 w-full overflow-hidden bg-slate-900">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Subtle scrim to make badges stand out */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/30 pointer-events-none" />

                {/* Category Pill */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-950/85 backdrop-blur-md border border-cyan-500/40 text-[10px] font-mono text-cyan-300 font-bold shadow-md">
                  {item.category}
                </div>

                {/* Hover Zoom Hint */}
                <div className="absolute bottom-3 right-3 w-8 h-8 rounded-lg bg-slate-950/80 backdrop-blur-md border border-white/30 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-orange-600 font-mono font-bold mb-2">
                    <MapPin className="w-3.5 h-3.5 text-orange-600" />
                    <span>{item.date}</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-950 leading-snug group-hover:text-blue-700 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-700 font-medium mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-mono">
                  <span>Cybertracs Archive</span>
                  <span className="text-blue-700 font-bold flex items-center gap-1">
                    <span>Verified</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-300 relative animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-900/80 text-white flex items-center justify-center hover:bg-slate-900 transition-colors shadow-lg"
              aria-label="Close photo"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-80 sm:h-96 w-full bg-slate-950">
              <img
                src={selectedPhoto.image}
                alt={selectedPhoto.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-3">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-bold bg-blue-100 text-blue-800 border border-blue-200">
                  {selectedPhoto.category}
                </span>
                <span className="text-xs text-orange-600 font-mono font-bold flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {selectedPhoto.date}
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-950">
                {selectedPhoto.title}
              </h3>

              <p className="text-sm text-slate-700 font-medium leading-relaxed">
                {selectedPhoto.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
