import { useState } from 'react';
import { COMPANY_INFO, SERVICES } from '../data/content';
import { researchBoardroom } from '../assets/images';
import { CyberBeamHeader } from './CyberBackground';
import { 
  Mail, 
  MapPin, 
  CheckCircle2, 
  Send, 
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

interface ContactViewProps {
  preselectedService?: string;
}

export function ContactView({ preselectedService }: ContactViewProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneCode: '+91',
    phone: '',
    company: '',
    service: preselectedService || SERVICES[0].title,
    industry: 'Technology & SaaS',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const industries = [
    'Technology & SaaS',
    'Banking, Financial Services & Insurance (BFSI)',
    'Healthcare & HealthTech',
    'Manufacturing & Industrial IoT',
    'E-Commerce & Retail',
    'Telecommunications & Network Infrastructure',
    'Government & Public Sector',
    'Enterprise Other',
  ];

  const textOnlyChange = (field: 'firstName' | 'lastName' | 'company', value: string) => {
    setFormData((current) => ({
      ...current,
      [field]: value.replace(/[0-9]/g, ''),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.firstName.trim() || !formData.email.trim()) {
      setErrorMsg('Please provide your name and work email address.');
      return;
    }

    if (!formData.email.includes('@') || !formData.email.includes('.')) {
      setErrorMsg('Please enter a valid business email address.');
      return;
    }

    if (/[0-9]/.test(formData.firstName) || /[0-9]/.test(formData.lastName) || /[0-9]/.test(formData.company)) {
      setErrorMsg('Names and company name must contain text only, with no numbers.');
      return;
    }

    if (formData.phone && !/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      setErrorMsg('Please enter a valid 10-digit phone number.');
      return;
    }

    setSubmitting(true);
    const subject = encodeURIComponent(`Website Inquiry: ${formData.service}`);
    const body = encodeURIComponent(
      [
        `Name: ${formData.firstName.trim()} ${formData.lastName.trim()}`.trim(),
        `Email: ${formData.email.trim()}`,
        `Phone: ${formData.phoneCode} ${formData.phone.trim()}`.trim(),
        `Company: ${formData.company.trim() || 'Not provided'}`,
        `Industry: ${formData.industry}`,
        `Service: ${formData.service}`,
        '',
        'Message:',
        formData.message.trim() || 'No message provided',
      ].join('\n')
    );

    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen pb-24 bg-white text-slate-950 font-sans">
      {/* Header */}
      <CyberBeamHeader
        title="Contact Us"
        subtitle="Speak directly with our senior IT and Cybersecurity advisory principals in Bengaluru to strengthen your digital defenses."
        kicker="DIRECT ADVISORY CHANNEL"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-16">
        
        {/* Main 2-Column Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contact & Proposition (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border-2 border-slate-300 shadow-sm space-y-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
                  Want to explore more details about our services?
                </h3>
                <p className="text-xs sm:text-sm text-slate-800 font-medium mt-2 leading-relaxed">
                  Our engagement models range from rapid gap assessments to retained 24/7 Managed SOC operations.
                </p>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-900 font-medium leading-relaxed">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                  <span>
                    See how we revolutionize IT Infrastructure through Expert Guidance: Strengthening Resilience, Boosting Security, and Securing Ongoing Success.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                  <span>
                    Get to know how we provide our expert advisory cybersecurity services, that combines system identification, gap analysis, risk assessment, and defensible policy decisions.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                  <span>
                    Contact our leadership team directly to get started with an initial readiness review.
                  </span>
                </div>
              </div>

              {/* Direct Channels Cards */}
              <div className="space-y-3.5 pt-2">
                {/* Email */}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="p-4 rounded-xl bg-white border-2 border-slate-300 hover:border-blue-600 hover:shadow-md transition-all flex items-center gap-3.5 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-100 border border-blue-300 flex items-center justify-center text-blue-800 group-hover:scale-105 transition-transform shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono font-bold text-slate-700 block uppercase tracking-wider">Email Us</span>
                    <span className="text-xs sm:text-sm font-black text-slate-950 group-hover:text-blue-700 transition-colors">
                      {COMPANY_INFO.email}
                    </span>
                  </div>
                </a>

                {/* Office */}
                <div className="p-4 rounded-xl bg-white border-2 border-slate-300 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-300 flex items-center justify-center text-blue-800 shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono font-bold text-slate-700 block uppercase tracking-wider">Our Office</span>
                    <p className="text-xs sm:text-sm font-bold text-slate-950 mt-0.5 leading-relaxed">
                      {COMPANY_INFO.address}
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: "Get In Touch" Form with high contrast text */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-6 sm:p-10 border-2 border-slate-300 shadow-md relative">
              <div className="border-b-2 border-slate-200 pb-5 mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
                    Get In Touch
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-800 font-medium mt-1">
                    Fill out the form below and an advisory specialist will reach out within 24 hours.
                  </p>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-100 border border-blue-300 text-xs font-mono text-blue-900 font-bold">
                  <ShieldCheck className="w-4 h-4 text-orange-600" />
                  <span>Confidential NDA</span>
                </div>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 border-2 border-emerald-400 flex items-center justify-center text-emerald-700 mx-auto shadow-md">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-black text-slate-950">Inquiry Received</h4>
                  <p className="text-sm text-slate-800 font-medium max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-slate-950 font-black">{formData.firstName}</strong>. Your request regarding <strong className="text-blue-700 font-bold">{formData.service}</strong> has been assigned to our Bengaluru advisory desk. A principal consultant will contact you at <strong className="text-slate-950 font-bold">{formData.email}</strong> shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        firstName: '',
                        lastName: '',
                        email: '',
                        phoneCode: '+91',
                        phone: '',
                        company: '',
                        service: SERVICES[0].title,
                        industry: 'Technology & SaaS',
                        message: '',
                      });
                    }}
                    className="mt-4 px-6 py-2.5 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors shadow-sm"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {errorMsg && (
                    <div className="p-3.5 rounded-lg bg-red-50 border-2 border-red-300 flex items-center gap-2 text-xs font-bold text-red-900">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-700" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Name Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-950 mb-1.5 uppercase tracking-wide">
                        First Name <span className="text-orange-600">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. John"
                        value={formData.firstName}
                        onChange={(e) => textOnlyChange('firstName', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white border-2 border-slate-300 rounded-lg text-xs font-semibold text-slate-950 placeholder-slate-500 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-950 mb-1.5 uppercase tracking-wide">
                        Last Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Doe"
                        value={formData.lastName}
                        onChange={(e) => textOnlyChange('lastName', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white border-2 border-slate-300 rounded-lg text-xs font-semibold text-slate-950 placeholder-slate-500 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100 transition-all"
                      />
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-950 mb-1.5 uppercase tracking-wide">
                        Work Email <span className="text-orange-600">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@enterprise.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white border-2 border-slate-300 rounded-lg text-xs font-semibold text-slate-950 placeholder-slate-500 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-950 mb-1.5 uppercase tracking-wide">
                        Phone Number
                      </label>
                      <div className="flex">
                        <span className="inline-flex items-center px-3.5 rounded-l-lg border-2 border-r-0 border-slate-300 bg-slate-100 text-slate-950 text-xs font-mono font-bold">
                          🇮🇳 +91
                        </span>
                        <input
                          type="tel"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          maxLength={10}
                          placeholder="98765 43210"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                          className="w-full px-3.5 py-2.5 bg-white border-2 border-slate-300 rounded-r-lg text-xs font-semibold text-slate-950 placeholder-slate-500 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Company */}
                  <div>
                    <label className="block text-xs font-bold text-slate-950 mb-1.5 uppercase tracking-wide">
                      Company Name
                    </label>
                    <input
                      type="text"
                      placeholder="Acme Technologies Ltd."
                      value={formData.company}
                      onChange={(e) => textOnlyChange('company', e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border-2 border-slate-300 rounded-lg text-xs font-semibold text-slate-950 placeholder-slate-500 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                  </div>

                  {/* Choose Service */}
                  <div>
                    <label className="block text-xs font-bold text-slate-950 mb-1.5 uppercase tracking-wide">
                      Choose Your Service <span className="text-orange-600">*</span>
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border-2 border-slate-300 rounded-lg text-xs font-bold text-slate-950 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100 transition-all"
                    >
                      {SERVICES.map((srv) => (
                        <option key={srv.id} value={srv.title} className="text-slate-950 font-semibold py-1">
                          {srv.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Choose Industry */}
                  <div>
                    <label className="block text-xs font-bold text-slate-950 mb-1.5 uppercase tracking-wide">
                      Choose Your Industry
                    </label>
                    <select
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border-2 border-slate-300 rounded-lg text-xs font-bold text-slate-950 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100 transition-all"
                    >
                      {industries.map((ind, i) => (
                        <option key={i} value={ind} className="text-slate-950 font-semibold py-1">
                          {ind}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold text-slate-950 mb-1.5 uppercase tracking-wide">
                      Tell us some more details about what you'd like to discuss
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Share details regarding your infrastructure scope, compliance deadlines (e.g. ISO 27001, DPDP), or key cybersecurity goals..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border-2 border-slate-300 rounded-lg text-xs font-semibold text-slate-950 placeholder-slate-500 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full sm:w-auto px-8 py-3 text-xs sm:text-sm font-black text-white bg-gradient-to-r from-orange-600 to-amber-600 rounded-lg hover:from-orange-500 hover:to-amber-500 shadow-lg shadow-orange-900/30 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {submitting ? (
                        <span>Transmitting to Advisory Desk...</span>
                      ) : (
                        <>
                          <span>Submit Inquiry</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bengaluru Headquarters */}
        <div className="space-y-4">
          <div className="border-b-2 border-slate-200 pb-4">
            <h3 className="text-xl font-black text-slate-950 tracking-tight">
              Our Bengaluru Headquarters
            </h3>
            <p className="text-xs sm:text-sm text-slate-800 font-semibold mt-0.5">
              WeWork, Salarpuria Symbiosis, Bannerghatta Road, Arekere, Bengaluru 560076
            </p>
          </div>

          <div className="relative h-96 w-full rounded-2xl overflow-hidden border-2 border-slate-300 shadow-md">
            <img
              src={researchBoardroom}
              alt="Cybertracs team working in a modern office room"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
}
