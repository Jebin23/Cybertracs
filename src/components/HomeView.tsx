import { useState, useEffect, useCallback } from 'react';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import {
  biometricShield,
  galleryIotLab,
  galleryIsoWorkshop,
  heroDatacenter,
  researchBoardroom,
  socMonitoringRoom,
} from '../assets/images';
import { PageId, ServiceItem } from '../types';
import { SERVICES, APPROACH_STEPS } from '../data/content';
import { TextReveal, ParagraphReveal } from './TextReveal';
import { 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  X,
  Zap,
  Layers,
  Fingerprint,
  Compass
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (page: PageId, serviceId?: string) => void;
  onOpenServiceModal: (service: ServiceItem) => void;
}

const SERVICE_IMAGES: Record<string, string> = {
  'it-advisory': heroDatacenter,
  'cyber-security': biometricShield,
  'dpdpa-compliance': galleryIsoWorkshop,
  'xiot-security': galleryIotLab,
  'it-risk-assessment': researchBoardroom,
  'managed-security': socMonitoringRoom,
};

// Hero stages: each begins only when the previous one reports completion.
const STAGE = { welcome: 0, headline: 1, subtitle: 2, buttons: 3 } as const;

const EASE = [0.22, 1, 0.36, 1] as const;

const riseVariants: Variants = {
  hidden: { opacity: 0, y: 16, visibility: 'hidden' },
  show: { opacity: 1, y: 0, visibility: 'visible', transition: { duration: 0.6, ease: EASE } },
};

const fadeVariants: Variants = {
  hidden: { opacity: 0, visibility: 'hidden' },
  show: { opacity: 1, visibility: 'visible', transition: { duration: 0.7, ease: 'easeOut' } },
};

const headlineVariants: Variants = {
  hidden: { visibility: 'hidden' },
  show: { visibility: 'visible', transition: { staggerChildren: 0.09 } },
};

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(4px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.5, ease: EASE } },
};

const HEADLINE = 'Building Cyber resilience through Expert Advisory Services and human awareness';
const HIGHLIGHTED_WORDS = ['Cyber', 'Expert', 'Advisory', 'Services'];

export function HomeView({ onNavigate, onOpenServiceModal }: HomeViewProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const [heroStage, setHeroStage] = useState<number>(STAGE.welcome);

  const advanceTo = useCallback((stage: number) => {
    setHeroStage((current) => Math.max(current, stage));
  }, []);

  // Animation props for one hero stage
  const stageProps = (stage: number) => ({
    initial: reducedMotion ? ('show' as const) : ('hidden' as const),
    animate: reducedMotion || heroStage >= stage ? 'show' : 'hidden',
    onAnimationComplete: (definition: unknown) => {
      if (definition === 'show') advanceTo(stage + 1);
    },
  });

  // Carousel state for "Our Full-Spectrum Advisory Services"
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [carouselDirection, setCarouselDirection] = useState<1 | -1>(1);

  // Approach Step active popup state (matching video 00:29 - 01:22)
  const [activeStep, setActiveStep] = useState<number>(1);
  const [stepPopupOpen, setStepPopupOpen] = useState<boolean>(true);

  const nextCarousel = () => {
    setCarouselDirection(1);
    setCarouselIndex((prev) => (prev + 1) % SERVICES.length);
  };

  const prevCarousel = () => {
    setCarouselDirection(-1);
    setCarouselIndex((prev) => (prev - 1 + SERVICES.length) % SERVICES.length);
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setCarouselDirection(1);
      setCarouselIndex((current) => (current + 1) % SERVICES.length);
    }, 20_000);

    return () => window.clearTimeout(timer);
  }, [carouselIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextCarousel();
      if (e.key === 'ArrowLeft') prevCarousel();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const currentStepData = APPROACH_STEPS.find((s) => s.step === activeStep) || APPROACH_STEPS[0];

  return (
    <div className="relative min-h-screen">
      
      {/* ============================================================ */}
      {/* 1. HERO SECTION (High-Tech Cinematic Dark Space)  */}
      {/* ============================================================ */}
      <section className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-[#081326]">
        
        {/* Datacenter Image Backdrop with Scrim */}
        <div 
          className="absolute top-20 inset-x-0 bottom-0 bg-cover bg-center bg-no-repeat opacity-70 pointer-events-none"
          style={{ backgroundImage: `url('${heroDatacenter}')` }}
        />

        {/* Deep Dark Vignette Scrim */}
        <div className="absolute inset-0 bg-linear-to-b from-[#071326]/45 via-[#071326]/55 to-[#050b18]/80 pointer-events-none" />

        {/* Hero Content Wrapper (space is reserved up front, so nothing shifts) */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 translate-y-10 sm:translate-y-14">
          
          {/* Welcome Tag */}
          <motion.div
            {...stageProps(STAGE.welcome)}
            variants={riseVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium tracking-wide text-cyan-300 bg-cyan-950/80 border border-cyan-800/70 shadow-xl shadow-cyan-950/50 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-orange-500" />
            <span>Welcome to Cybertracs</span>
          </motion.div>

          {/* Main Headline, word by word */}
          <div className="max-w-6xl mx-auto drop-shadow-[0_2px_18px_rgba(3,10,24,0.95)]">
            <motion.h1
              {...stageProps(STAGE.headline)}
              variants={headlineVariants}
              className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-[1.15]"
            >
              {HEADLINE.split(' ').map((word, index) => (
                <motion.span
                  key={`${word}-${index}`}
                  variants={wordVariants}
                  className={`inline-block mr-[0.28em] ${HIGHLIGHTED_WORDS.includes(word) ? 'bg-linear-to-r from-cyan-400 via-sky-300 to-white bg-clip-text text-transparent' : ''}`}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>
          </div>

          {/* Subtitle */}
          <motion.div {...stageProps(STAGE.subtitle)} variants={fadeVariants} className="max-w-2xl mx-auto">
            <p className="text-base sm:text-xl text-slate-300 font-normal leading-relaxed drop-shadow-[0_2px_10px_rgba(3,10,24,0.95)]">
              Building resilience and Business Continuity
            </p>
          </motion.div>

          {/* Action CTAs */}
          <motion.div
            {...stageProps(STAGE.buttons)}
            variants={riseVariants}
            className="pt-4 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              onClick={() => onNavigate('contact')}
              className="group relative inline-flex items-center gap-2.5 px-8 py-3.5 text-sm font-bold text-white bg-linear-to-r from-orange-600 via-orange-500 to-amber-600 rounded-xl hover:from-orange-500 hover:to-amber-500 shadow-xl shadow-orange-950/60 hover:shadow-orange-600/30 transition-all hover:scale-105 active:scale-95"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-200 hover:text-white bg-cyan-950/70 hover:bg-cyan-900 border border-cyan-800/60 rounded-xl backdrop-blur-md transition-all hover:scale-105"
            >
              <span>Explore Services Practice</span>
              <Compass className="w-4 h-4 text-cyan-400" />
            </button>
          </motion.div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. STRATEGIC ADVISORY SECTION (Crisp White Background)        */}
      {/* ============================================================ */}
      <section className="relative py-24 bg-white text-slate-900 border-y border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Authentic Copy with Word Reveal Animations */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono font-semibold text-blue-700 bg-blue-50 border border-blue-200">
                <Zap className="w-3.5 h-3.5 text-orange-500" />
                <span>ENTERPRISE RESILIENCE FRAMEWORK</span>
              </div>

              <TextReveal
                text="Building Cyber resilience through Expert Advisory Services and human awareness"
                as="h2"
                delay={0.1}
                highlightWords={['Cyber resilience', 'Expert Advisory Services', 'human awareness']}
                highlightClass="text-blue-700 font-extrabold"
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug"
              />

              <ParagraphReveal
                text="A strategic IT and cybersecurity advisory plays a critical role in helping organizations to navigate the complexities of digital transformation while safeguarding against evolving cyber threats."
                delay={0.15}
                className="text-sm sm:text-base text-slate-600 leading-relaxed"
              />

              <ParagraphReveal
                text="By aligning IT strategies with business objectives, implementing cutting-edge cybersecurity practices, and ensuring operational resilience, businesses can achieve sustainable growth and innovation with confidence. This approach not only minimizes risk but also maximizes the potential for success in a digital-first world."
                delay={0.2}
                className="text-sm sm:text-base text-slate-600 leading-relaxed"
              />

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-xs font-bold text-blue-700 hover:text-blue-800 group"
                >
                  <span>Discover Cybertracs</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Biometric Security Visual */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Visual Card (Fingerprint & Glowing Shield) */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-xl group bg-slate-900">
                <img
                  src={biometricShield}
                  alt="Cybersecurity specialist interacting with biometric authentication and holographic shield"
                  referrerPolicy="no-referrer"
                  className="w-full h-64 sm:h-72 object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/40 to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950/80 backdrop-blur-md border border-cyan-800/60 text-white font-mono">
                    <Fingerprint className="w-4 h-4 text-orange-400" />
                    <span>Biometric & Zero-Trust Defense</span>
                  </div>
                  <span className="text-[11px] font-mono text-cyan-300 px-2.5 py-1 rounded bg-cyan-950/80 border border-cyan-800/50">
                    ISO 27001 Validated
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. FULL-SPECTRUM ADVISORY SERVICES (Vibrant Blue Cyber Section)*/}
      {/* ============================================================ */}
      <section className="relative py-24 overflow-hidden bg-[#071739] text-white border-t border-cyan-900/40">
        
        {/* Cyber Blue & Light Ray Gradient */}
        <div className="absolute inset-0 bg-linear-to-b from-[#05112c]/90 via-[#07193b]/85 to-[#050e24] pointer-events-none" />
        <div className="absolute inset-0 thread-mesh opacity-40 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-275 h-87.5 bg-cyan-500/15 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          
          {/* Header with Text Reveal Animation */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <TextReveal
              text="Our Full-Spectrum Advisory Services"
              as="h2"
              delay={0.1}
              highlightWords={['Full-Spectrum', 'Advisory', 'Services']}
              highlightClass="text-cyan-400"
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight"
            />
            <ParagraphReveal
              text="At Cybertracs, we offer a range of expert Advisory services to strengthen and optimise your digital infrastructure."
              delay={0.2}
              className="text-sm sm:text-base text-slate-300 leading-relaxed"
            />
          </div>

          {/* Interactive 3D Carousel with Left & Right Orange Controls */}
          <div className="relative mt-12 flex items-center justify-center">
            
            {/* Left Arrow Button */}
            <button
              onClick={prevCarousel}
              aria-label="Previous service"
              className="absolute left-0 sm:-left-3 z-30 w-11 h-11 rounded-xl bg-orange-600 hover:bg-orange-500 text-white shadow-xl shadow-orange-950/80 flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Right Arrow Button */}
            <button
              onClick={nextCarousel}
              aria-label="Next service"
              className="absolute right-0 sm:-right-3 z-30 w-11 h-11 rounded-xl bg-orange-600 hover:bg-orange-500 text-white shadow-xl shadow-orange-950/80 flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Carousel Cards Viewport */}
            <div className="w-full max-w-5xl px-8 sm:px-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[0, 1, 2].map((offset) => {
                  const itemIndex = (carouselIndex + offset) % SERVICES.length;
                  const item = SERVICES[itemIndex];
                  const isCenter = offset === 1;

                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: carouselDirection * 48 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, ease: 'easeInOut' }}
                      className={`glass-panel rounded-2xl p-6 sm:p-7 border flex flex-col justify-between transition-all duration-300 ${
                        isCenter
                          ? 'border-cyan-400/80 shadow-2xl shadow-cyan-950/80 scale-[1.03] bg-[#0c2447]/95'
                          : 'border-cyan-900/40 opacity-85 hover:opacity-100 hover:border-cyan-700/60'
                      }`}
                    >
                      <div className="space-y-4">
                        {/* Service Visual Thumbnail Header */}
                        <div className="h-36 rounded-xl bg-slate-950 border border-cyan-900/50 flex flex-col items-center justify-center relative overflow-hidden group">
                          <img
                            src={SERVICE_IMAGES[item.id] ?? heroDatacenter}
                            alt=""
                            className="absolute inset-0 h-full w-full object-cover opacity-90 brightness-110 transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-linear-to-t from-slate-950/65 via-slate-950/10 to-transparent" />
                          <div className="absolute inset-0 cyber-grid opacity-10" />
                          {item.badge && (
                            <span className="relative mt-2 text-[10px] font-mono font-medium text-orange-400 bg-orange-950/60 px-2 py-0.5 rounded border border-orange-900/50">
                              {item.badge}
                            </span>
                          )}
                        </div>

                        <h3 className="text-lg font-bold text-white leading-snug line-clamp-2">
                          {item.title}
                        </h3>

                        <p className="text-xs text-slate-300 leading-relaxed line-clamp-4">
                          {item.shortDesc}
                        </p>
                      </div>

                      {/* Read More Button */}
                      <div className="mt-6 pt-4 border-t border-cyan-900/50 flex items-center justify-between">
                        <button
                          onClick={() => onOpenServiceModal(item)}
                          className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-600 rounded-lg shadow-md transition-all flex items-center gap-1.5"
                        >
                          <span>Read More</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => onNavigate('services', item.id)}
                          className="text-xs text-cyan-400 hover:text-cyan-300 font-medium"
                        >
                          Full Details
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Carousel Pagination Dots */}
          <div className="mt-8 flex items-center justify-center gap-2">
            {SERVICES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => {
                  setCarouselDirection(idx >= carouselIndex ? 1 : -1);
                  setCarouselIndex(idx);
                }}
                className={`h-2 rounded-full transition-all ${
                  carouselIndex === idx ? 'w-8 bg-orange-500' : 'w-2 bg-slate-700 hover:bg-slate-500'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. OUR APPROACH (Clean Crisp White Section as in Video 00:29) */}
      {/* ============================================================ */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 text-slate-900 border-y border-slate-200">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-mono font-semibold text-blue-700 bg-blue-100 border border-blue-200">
              <span>METHODOLOGY & EXECUTION</span>
            </div>
            <TextReveal
              text="Our Approach"
              as="h2"
              delay={0.1}
              highlightWords={['Approach']}
              highlightClass="text-blue-700 font-extrabold"
              className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
            />
            <ParagraphReveal
              text="We help organizations navigate the complexities of digital transformation by providing best in class advisory services, optimizing Technology adoption, and empowering teams. We leverage technology to drive strategic value to provide end-to-end services that ensure you thrive in an increasingly complex digital world."
              delay={0.2}
              className="text-xs sm:text-sm text-slate-600 leading-relaxed text-balance"
            />
          </div>

          {/* 5-Step Timeline Line with Vertical Stems & Step Buttons */}
          <div className="relative max-w-5xl mx-auto pt-10 pb-8">
            
            {/* Horizontal connecting baseline */}
            <div className="absolute top-31.25 left-6 right-6 h-0.5 bg-slate-300 hidden md:block" />

            {/* Steps Grid */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-4 relative z-10">
              {APPROACH_STEPS.map((step) => {
                const isSelected = activeStep === step.step;

                return (
                  <div key={step.step} className="flex flex-col items-center text-center">
                    
                    {/* Step Label (top on desktop) */}
                    <div className="min-h-15 flex items-end justify-center mb-4">
                      <span className="text-xs sm:text-sm font-bold text-slate-800 max-w-35 leading-snug">
                        {step.label}
                      </span>
                    </div>

                    {/* Vertical stem connector to circle */}
                    <div className={`w-0.5 h-6 mb-2 hidden md:block transition-colors ${
                      isSelected ? 'bg-orange-500' : 'bg-slate-300'
                    }`} />

                    {/* Step Button (Blue/Orange Circle matching video) */}
                    <button
                      onClick={() => {
                        setActiveStep(step.step);
                        setStepPopupOpen(true);
                      }}
                      className={`relative z-20 px-4 py-1.5 rounded-full text-xs font-bold transition-all shadow-md flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-linear-to-r from-orange-600 to-amber-600 text-white scale-110 ring-4 ring-orange-500/20'
                          : 'bg-blue-800 text-white hover:bg-blue-700'
                      }`}
                    >
                      <span>Step {step.step}</span>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Interactive Popup Modal (Clean White Card matching video 01:05) */}
            {stepPopupOpen && (
              <div className="mt-12 max-w-xl mx-auto bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-xl relative animate-in fade-in duration-200">
                <button
                  onClick={() => setStepPopupOpen(false)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1 rounded-md"
                  aria-label="Close step details"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-bold text-orange-600 bg-orange-50 border border-orange-200">
                      STEP {currentStepData.step} OF 5
                    </span>
                    <span className="text-xs font-bold text-slate-900">
                      {currentStepData.label}
                    </span>
                  </div>

                  <p className="text-sm text-slate-800 font-semibold leading-relaxed">
                    {currentStepData.shortDesc}
                  </p>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {currentStepData.details}
                  </p>

                  {/* Key Deliverables */}
                  <div className="pt-2 border-t border-slate-100">
                    <span className="text-[11px] font-mono text-blue-700 font-bold block mb-1.5">
                      Stage Deliverables:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700 font-mono">
                      {currentStepData.deliverables.map((del, i) => (
                        <div key={i} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="truncate">{del}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. BOTTOM CALL TO ACTION BANNER                               */}
      {/* ============================================================ */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-2xl p-8 sm:p-12 border-2 border-blue-400/40 bg-linear-to-r from-blue-900 via-blue-800 to-indigo-950 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 text-white shadow-2xl shadow-blue-950/30">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-cyan-400/20 via-transparent to-transparent pointer-events-none" />
          <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-cyan-400/15 rounded-full blur-2xl pointer-events-none" />
          <div className="space-y-2 text-center md:text-left relative z-10">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Ready to fortify your IT Infrastructure?
            </h2>
            <p className="text-sm text-blue-100 max-w-xl font-medium leading-relaxed">
              Partner with Cybertracs Technologies & Research in Bengaluru. Get custom advisory tailored to your cloud, network, and compliance landscape.
            </p>
          </div>

          <button
            onClick={() => onNavigate('contact')}
            className="relative z-10 px-7 py-3.5 text-sm font-bold text-white bg-linear-to-r from-orange-600 to-amber-600 rounded-xl hover:from-orange-500 hover:to-amber-500 shadow-xl shadow-orange-950/50 transition-all hover:scale-105 whitespace-nowrap shrink-0"
          >
            Schedule Consultation
          </button>
        </div>
      </section>
    </div>
  );
}
