import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import * as z from 'zod';
import { SEOMetadata } from '../components/common/SEOMetadata';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AnimatedSection } from '../components/common/AnimatedSection';
import { CountUp } from '../components/common/CountUp';
import {
  MapPin, CheckCircle2, Send, Shield, Globe, ArrowRight, Sparkles, ChevronDown
} from 'lucide-react';

/* ─────────────────────── Form Schema ─────────────────────── */

const contactSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  companyName: z.string().min(2, 'Company name must be at least 2 characters'),
  subject: z.string().min(4, 'Subject must be at least 4 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  consultationType: z.string().optional(),
  companySize: z.string().optional(),
  budget: z.string().optional(),
  meetingDate: z.string().optional()
});

type ContactFormValues = z.infer<typeof contactSchema>;

/* ─────────────────────── Mock Data ─────────────────────── */

const CONTACT_FAQS = [
  { q: 'How quickly do you respond?', a: 'Our advisory partners monitor incoming requests directly. We generally follow up within 2 business hours for all corporate queries.' },
  { q: 'What industries do you specialize in?', a: 'We specialize in SaaS/Tech, e-Commerce, Biotech, Advanced Logistics, and cross-border Indian-US corporate subsidiaries.' },
  { q: 'Can early startups work with Myras?', a: 'Yes. We offer tailored Virtual CFO packages structured for seed-stage startups preparing for Series A or venture flips.' },
  { q: 'Do you support US operations?', a: 'Yes. Our Delaware office coordinates US GAAP compliance, IRS tax filings, Delaware flips, and transfer pricing dockets.' },
  { q: 'How are Virtual CFO engagements priced?', a: 'Pricing is structured as a monthly retainer based on complexity, transactional volume, and partner hours required.' }
];

/* ─────────────────────── Component ─────────────────────── */

export const Contact: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      consultationType: 'Virtual CFO',
      companySize: 'Startup',
      budget: 'Under ₹2L / mo'
    }
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setIsSubmitted(true);
    reset();
    console.log('Contact Message sent:', data);
  };

  const copyAddress = (address: string) => {
    navigator.clipboard.writeText(address);
    alert('Address copied to clipboard!');
  };

  return (
    <div className="overflow-hidden bg-slate-50 min-h-screen">
      <SEOMetadata
        title="Contact Our Offices & Book Consultation"
        description="Get in touch with Myras Consulting. View office maps and coordinates for Bangalore and Delaware locations, or message our advisory desk."
      />

      {/* ════════════════════════════════════════════════════════════════
          HERO SECTION (Consistent Dark Background Overlay)
         ════════════════════════════════════════════════════════════════ */}
      <section className="relative bg-slate-950 text-white pt-36 pb-24 md:pt-44 md:pb-32 flex items-center overflow-hidden">
        {/* Subtle mesh background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(15,118,110,0.22),transparent)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_85%_60%,rgba(30,58,138,0.12),transparent)]" />
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <AnimatedSection delay={0}>
              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-teal-500/10 text-teal-400 border border-teal-500/20 backdrop-blur-sm shadow-sm">
                <Sparkles className="h-3.5 w-3.5" />
                Enterprise Advisory Desk
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-black tracking-tight leading-[1.08] text-white">
                Contact Our{' '}
                <br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">
                  Financial Advisors
                </span>
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <p className="text-base sm:text-lg text-slate-400 leading-[1.8] max-w-2xl mx-auto lg:mx-0">
                Discuss Virtual CFO structures, multi-corridor tax optimizations, venture flips, statutory auditing guidelines, and IPO prospectus listings directly with our advisory partners.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="pt-2 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  onClick={() => navigate('/?book=true')}
                  className="bg-teal-500 hover:bg-teal-600 text-slate-950 font-extrabold px-10 py-4 rounded-xl shadow-xl shadow-teal-500/10 hover:shadow-2xl hover:shadow-teal-500/20 hover:-translate-y-0.5 transition-all duration-200 h-14 text-base"
                >
                  Book Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  onClick={() => {
                    const el = document.getElementById('contact-docket');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  variant="outline"
                  className="border-slate-700 hover:border-teal-500/50 hover:bg-teal-500/5 text-white font-bold px-10 py-4 rounded-xl transition-all duration-200 h-14 text-base"
                >
                  Message Partners
                </Button>
              </div>
            </AnimatedSection>
          </div>

          {/* Right Column: Floating glass trust cards */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <AnimatedSection delay={0.3} direction="right" distance={40}>
              <div className="relative h-96 w-full rounded-2xl border border-slate-800 bg-slate-900/40 p-6 flex flex-col justify-center gap-6 shadow-2xl backdrop-blur-xl">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(15,118,110,0.15),transparent_70%)] animate-pulse" />
                
                {[
                  { label: 'Corporate Clients', value: 450, suffix: '+ Entities' },
                  { label: 'Capital Handled', value: 1.8, prefix: '$', suffix: 'B+ USD' },
                  { label: 'Client Retention', value: 99.4, suffix: '% YoY' },
                  { label: 'Firm Track Record', value: 15, suffix: '+ Years' }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-slate-950/80 rounded-xl border border-slate-850 flex items-center justify-between group hover:border-teal-500/30 transition duration-200 relative z-10">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{item.label}</span>
                    <span className="text-sm font-black text-teal-400">
                      <CountUp target={item.value} prefix={item.prefix} suffix={item.suffix} decimals={item.value % 1 !== 0 ? 1 : 0} />
                    </span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* ── Trust Bar Row ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 pt-8 border-t border-slate-900 z-10 w-full">
          <AnimatedSection delay={0.2}>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <span className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em]">
                Compliance &amp; Delivery Standards
              </span>
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
                {[
                  'ISO 9001 Quality',
                  'SOC2 Certified Data',
                  'US & India Subsidiaries',
                  'Response within 2h'
                ].map((badge, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-400">
                    <CheckCircle2 className="h-4 w-4 text-teal-400" />
                    <span>{badge}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          CONTACT & OFFICE LAYOUT SECTION
         ════════════════════════════════════════════════════════════════ */}
      <section id="contact-docket" className="py-28 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Office locations and timelines */}
          <div className="lg:col-span-5 space-y-12">
            
            {/* Featured Advisor Card */}
            <AnimatedSection direction="left" delay={0}>
              <div className="p-6 bg-slate-950 text-white rounded-2xl border border-slate-800 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 h-32 w-32 bg-teal-500/5 rounded-full blur-2xl" />
                <div className="flex items-center gap-4 border-b border-slate-900 pb-4 mb-4">
                  <div className="h-12 w-12 bg-sky-500 text-white font-black text-sm rounded-full flex items-center justify-center shadow-inner relative group-hover:rotate-3 transition">
                    SS
                    <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 border border-slate-950 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white leading-tight">Sunil Sen, FCA</h3>
                    <p className="text-[10px] font-bold text-teal-400 uppercase tracking-wider mt-0.5">Senior Advisory Partner</p>
                  </div>
                </div>
                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-bold uppercase text-[9px]">Experience</span>
                    <span className="font-semibold text-slate-350">22+ Years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-bold uppercase text-[9px]">Availability</span>
                    <span className="font-semibold text-teal-400">Online Today</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-bold uppercase text-[9px]">Avg Response</span>
                    <span className="font-semibold text-slate-355">Under 2 Hours</span>
                  </div>
                </div>
                <Button
                  onClick={() => navigate('/?book=true')}
                  className="w-full mt-5 bg-teal-500 hover:bg-teal-655 text-slate-950 font-bold h-10 rounded-xl transition"
                >
                  Direct Advisory invite
                </Button>
              </div>
            </AnimatedSection>

            {/* Office Locations */}
            <AnimatedSection direction="left" delay={0.1} className="space-y-4">
              <h2 className="text-lg font-black text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">Office coordinates</h2>
              
              <div className="space-y-6">
                {[
                  { name: 'HQ Bengaluru (India)', address: '4th Floor, Sector 3, HSR Layout, Bengaluru, Karnataka 560102', phone: '+91 80 4910 2030', timezone: 'IST (UTC +5:30)', maps: 'https://maps.google.com' },
                  { name: 'US New Castle (Delaware)', address: '1209 North Orange St, Wilmington, New Castle County, DE 19801', phone: '+1 302 591 2030', timezone: 'EST (UTC -5:00)', maps: 'https://maps.google.com' }
                ].map((office, idx) => (
                  <div key={idx} className="p-5 bg-slate-50 border border-slate-200/60 rounded-2xl flex flex-col justify-between group hover:border-teal-500/20 transition-all duration-300">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4.5 w-4.5 text-teal-600 shrink-0" />
                        <h4 className="text-sm font-bold text-slate-900">{office.name}</h4>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed pl-6">{office.address}</p>
                      <div className="grid grid-cols-2 gap-4 pl-6 text-[10px] text-slate-400 font-semibold uppercase">
                        <span>Phone: <strong className="text-slate-700 font-bold">{office.phone}</strong></span>
                        <span>Zone: <strong className="text-slate-700 font-bold">{office.timezone}</strong></span>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4 pt-3 border-t border-slate-200/40 pl-6">
                      <a
                        href={office.maps}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] font-bold text-teal-650 hover:text-teal-750 transition flex items-center gap-1"
                      >
                        Directions
                        <ArrowRight className="h-3 w-3" />
                      </a>
                      <button
                        onClick={() => copyAddress(office.address)}
                        className="text-[10px] font-bold text-slate-500 hover:text-slate-700 transition"
                      >
                        Copy Address
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Google Map Mock Illustration */}
            <AnimatedSection direction="left" delay={0.2}>
              <div className="rounded-3xl border border-slate-200/80 shadow-md h-64 relative bg-slate-100 overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-200/80 to-slate-100/50" />
                <div className="relative text-center space-y-2 z-10 max-w-sm px-4">
                  <Globe className="h-8 w-8 text-teal-600 mx-auto animate-spin duration-[60s]" />
                  <h3 className="text-xs font-bold text-slate-800">Satellite Map Integration</h3>
                  <p className="text-[10px] text-slate-400 leading-relaxed max-w-[280px]">
                    Delaware &amp; Bangalore GPS coordinates successfully locked. Directions active on location cards.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right Column: Premium Sticky Glass Contact Form */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <AnimatedSection direction="right" delay={0.1}>
              <Card className="border-slate-200/80 shadow-2xl bg-white rounded-3xl overflow-hidden relative">
                <div className="absolute top-0 right-0 h-32 w-32 bg-teal-500/[0.02] rounded-full blur-2xl pointer-events-none" />
                
                <CardContent className="p-8">
                  {isSubmitted ? (
                    <div className="text-center py-10 flex flex-col items-center space-y-4">
                      <div className="h-12 w-12 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="h-6 w-6" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-800">Operational Message Dispatched</h3>
                      <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                        Thank you. We have routed your query to the appropriate advisory principal. We generally follow up within 2 business hours.
                      </p>
                      <Button onClick={() => setIsSubmitted(false)} className="bg-slate-950 hover:bg-slate-850 text-white rounded-xl h-10 px-6 font-bold text-xs">
                        Dispatch Another Inquiry
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                      <div className="border-b border-slate-100 pb-3 mb-4 flex justify-between items-center">
                        <div>
                          <h2 className="text-lg font-black text-slate-900 uppercase tracking-wide">Advisory Engagement Docket</h2>
                          <p className="text-[10px] text-slate-450 mt-0.5">Please provide your details below.</p>
                        </div>
                        <Shield className="h-5 w-5 text-teal-600 shrink-0" />
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <Label htmlFor="fullName" className="text-xs font-bold text-slate-600 uppercase">Full Name</Label>
                          <Input
                            id="fullName"
                            placeholder="Sunil Sen"
                            className="border-slate-250 h-10 focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl text-xs"
                            {...register('fullName')}
                          />
                          {errors.fullName && <p className="text-[10px] text-red-500 font-medium">{errors.fullName.message}</p>}
                        </div>

                        <div className="space-y-1.5">
                          <Label htmlFor="companyName" className="text-xs font-bold text-slate-600 uppercase">Company Name</Label>
                          <Input
                            id="companyName"
                            placeholder="SaaSify Inc"
                            className="border-slate-250 h-10 focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl text-xs"
                            {...register('companyName')}
                          />
                          {errors.companyName && <p className="text-[10px] text-red-500 font-medium">{errors.companyName.message}</p>}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="email" className="text-xs font-bold text-slate-600 uppercase">Corporate Email</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="you@company.com"
                          className="border-slate-250 h-10 focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl text-xs"
                          {...register('email')}
                        />
                        {errors.email && <p className="text-[10px] text-red-500 font-medium">{errors.email.message}</p>}
                      </div>

                      {/* Dropdown selectors for precision routing */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5 relative">
                          <Label htmlFor="consultationType" className="text-xs font-bold text-slate-600 uppercase">Consultation Type</Label>
                          <select
                            id="consultationType"
                            className="w-full h-10 border border-slate-250 px-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500 text-xs font-semibold uppercase tracking-wider appearance-none bg-white"
                            {...register('consultationType')}
                          >
                            <option>Virtual CFO</option>
                            <option>Fundraising</option>
                            <option>Tax Planning</option>
                            <option>IPO Advisory</option>
                            <option>Compliance</option>
                          </select>
                          <ChevronDown className="absolute right-3.5 top-9 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
                        </div>

                        <div className="space-y-1.5 relative">
                          <Label htmlFor="companySize" className="text-xs font-bold text-slate-600 uppercase">Company Scale</Label>
                          <select
                            id="companySize"
                            className="w-full h-10 border border-slate-250 px-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500 text-xs font-semibold uppercase tracking-wider appearance-none bg-white"
                            {...register('companySize')}
                          >
                            <option>Startup</option>
                            <option>SME</option>
                            <option>Enterprise</option>
                          </select>
                          <ChevronDown className="absolute right-3.5 top-9 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="subject" className="text-xs font-bold text-slate-600 uppercase">Subject</Label>
                        <Input
                          id="subject"
                          placeholder="Reconciliation and advisory quote requested"
                          className="border-slate-250 h-10 focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl text-xs"
                          {...register('subject')}
                        />
                        {errors.subject && <p className="text-[10px] text-red-500 font-medium">{errors.subject.message}</p>}
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="message" className="text-xs font-bold text-slate-600 uppercase">Message details</Label>
                        <textarea
                          id="message"
                          placeholder="Please describe your current financial bottlenecks, timeline goals, or general inquiries..."
                          rows={4}
                          className="w-full text-xs p-3.5 rounded-xl border border-slate-250 bg-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                          {...register('message')}
                        />
                        {errors.message && <p className="text-[10px] text-red-500 font-medium">{errors.message.message}</p>}
                      </div>

                      <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-slate-950 hover:bg-slate-900 text-white font-extrabold h-11 rounded-xl gap-2 transition duration-200"
                      >
                        {isLoading ? 'Transmitting...' : (
                          <>
                            Submit Advisory Request
                            <Send className="h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>

        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          HOW IT WORKS (Step timeline process)
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-28 bg-slate-50 border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <AnimatedSection className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">How It Works</h2>
            <p className="mt-4 text-base text-slate-500">
              Our structured onboarding path to secure your operational treasury guidelines.
            </p>
          </AnimatedSection>

          {/* Timeline steps */}
          <div className="relative">
            <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-500/50 via-slate-350/30 to-teal-500/50" />

            <div className="space-y-12">
              {[
                { step: '01', title: 'Advisory Contact', desc: 'Submit details of your business using our docket configurator.' },
                { step: '02', title: 'Discovery Session', desc: '30-minute diagnostic session with our assigned partner.' },
                { step: '03', title: 'Ledger Audit', desc: 'Detailed compliance checks of invoices, dockets, and liabilities.' },
                { step: '04', title: 'Strategic Action Proposal', desc: 'Outline recommended tax optimizations and runway metrics.' },
                { step: '05', title: 'Operational Retainer', desc: 'Long-term partnership with weekly partner alignment calls.' }
              ].map((step, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <AnimatedSection key={idx} delay={idx * 0.08} direction={isEven ? 'left' : 'right'} distance={20}>
                    <div className={`relative flex items-start gap-6 md:gap-0 ${
                      isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}>
                      <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                        <div className="h-12 w-12 rounded-full border-2 border-teal-500 bg-white flex items-center justify-center font-bold text-teal-650 shadow-md shadow-teal-500/10">
                          {step.step}
                        </div>
                      </div>

                      <div className={`ml-16 md:ml-0 md:w-[calc(50%-40px)] ${
                        isEven ? 'md:pr-0 md:mr-auto' : 'md:pl-0 md:ml-auto'
                      }`}>
                        <div className="bg-white p-5 rounded-xl border border-slate-200/85 hover:border-teal-500/30 hover:shadow-lg transition-all duration-300">
                          <h4 className="text-sm font-bold text-slate-900">{step.title}</h4>
                          <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{step.desc}</p>
                        </div>
                      </div>
                    </div>
                  </AnimatedSection>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          FAQ SECTION
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-28 bg-white border-b border-slate-105">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Frequently Asked Questions</h2>
            <p className="mt-4 text-base text-slate-500">
              Direct guidance regarding retainer pricing, regulatory timelines, and sandbox setups.
            </p>
          </AnimatedSection>

          <div className="space-y-4">
            {CONTACT_FAQS.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <AnimatedSection key={idx} delay={idx * 0.08}>
                  <div className={`border rounded-2xl px-6 bg-slate-50/50 hover:bg-slate-50 transition-all duration-300 ${
                    isOpen ? 'border-teal-500/40 bg-slate-50 shadow-xs border-l-4 border-l-teal-500' : 'border-slate-200/80'
                  }`}>
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full flex justify-between items-center py-5 text-left text-xs font-bold text-slate-800 hover:text-teal-650 transition cursor-pointer"
                    >
                      <span className="flex-1 uppercase tracking-wider">{faq.q}</span>
                      <ChevronDown className={`h-4 w-4 text-slate-450 transition-transform duration-250 ${
                        isOpen ? 'rotate-180 text-teal-600' : ''
                      }`} />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="text-xs text-slate-500 leading-relaxed pb-5 overflow-hidden"
                        >
                          {faq.a}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          FINAL CTA
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-32 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_110%,rgba(15,118,110,0.25),transparent)]" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Ready to Build a Stronger Financial Foundation?
            </h2>
            <p className="text-base text-slate-400 max-w-xl mx-auto leading-relaxed mt-4">
              Connect with our advisory desk to get details on Virtual CFO and taxation retainers configured for your enterprise.
            </p>
            <div className="pt-6 flex justify-center gap-4">
              <Button
                onClick={() => navigate('/?book=true')}
                className="bg-teal-500 hover:bg-teal-600 text-slate-950 font-extrabold h-12 px-8 rounded-xl transition duration-200 shadow-lg"
              >
                Book Consultation
              </Button>
              <a
                href="mailto:partner@myrasconsulting.com"
                className="inline-flex items-center justify-center px-8 h-12 border border-slate-700 hover:border-teal-500/50 hover:bg-teal-500/5 text-xs font-bold text-white rounded-xl transition duration-200"
              >
                Email Us
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

    </div>
  );
};
