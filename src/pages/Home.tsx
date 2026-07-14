import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SEOMetadata } from '../components/common/SEOMetadata';
import { INDUSTRIES, FAQS, BLOGS } from '../constants';
import { IconHelper } from '../components/common/IconHelper';
import { AnimatedSection } from '../components/common/AnimatedSection';
import { CountUp } from '../components/common/CountUp';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import {
  ArrowRight, ChevronLeft, ChevronRight, Shield, TrendingUp,
  Clock, Users, Banknote, Heart, Search, ClipboardCheck, BarChart3, Settings, RotateCcw, Star,
  CheckCircle2, ShieldCheck, Activity
} from 'lucide-react';

/* ─────────────────────── Data structures ─────────────────────── */

const STATS = [
  { value: 15, suffix: '+', label: 'Years of Experience', decimals: 0, icon: Clock },
  { value: 450, suffix: '+', label: 'Corporate Clients', decimals: 0, icon: Users },
  { value: 1.8, suffix: 'B+', label: 'Capital Handled (USD)', decimals: 1, icon: Banknote },
  { value: 99.4, suffix: '%', label: 'Retention Rate', decimals: 1, icon: Heart },
];

const TRUST_LOGOS = [
  { name: 'ISO 9001', subtitle: 'Quality Certified', color: 'text-teal-400' },
  { name: 'MSME Registered', subtitle: 'Govt of India', color: 'text-blue-400' },
  { name: 'Startup India', subtitle: 'DPIIT Recognized', color: 'text-orange-400' },
  { name: 'SEBI Compliant', subtitle: 'Capital Standards', color: 'text-purple-400' },
  { name: 'US SEC Aligned', subtitle: 'Delaware Flip Ready', color: 'text-emerald-400' }
];

const TESTIMONIALS = [
  {
    quote: "Myras Consulting transformed our financial infrastructure. Their Virtual CFO service provided the clarity we needed to raise our $12M Series A.",
    author: "Ananya Sharma",
    role: "CEO, OmniHealth Tech",
    avatar: "AS",
    company: "OmniHealth Tech",
    color: "from-teal-500 to-emerald-500",
    stars: 5,
    industry: "HealthTech"
  },
  {
    quote: "The IPO advisory team at Myras is outstanding. Their compliance audits and Red Herring preparation were seamless, building immense investor trust.",
    author: "Vikram Malhotra",
    role: "Director, Logistics India Group",
    avatar: "VM",
    company: "Logistics India Group",
    color: "from-blue-500 to-indigo-500",
    stars: 5,
    industry: "Supply Chain"
  },
  {
    quote: "Their clean bookkeeping and proactive tax optimizations recovered over $400k in research credits. They feel like a core extension of our team.",
    author: "Dr. Sarah Paul",
    role: "Founder, BioPulse Therapeutics",
    avatar: "SP",
    company: "BioPulse Therapeutics",
    color: "from-violet-500 to-purple-500",
    stars: 5,
    industry: "Biotech"
  },
];

const PROCESS_STEPS = [
  { step: '01', title: 'Discovery & Scan', desc: 'Initial diagnostics of your software ledger syncs, liabilities, and current tax liabilities.', details: 'We analyze your current accounting pipelines, SaaS subscription lists, and local tax compliance state to identify instant optimizations.', icon: Search },
  { step: '02', title: 'Onboarding Audit', desc: 'Reconcile ledger histories, flag balance discrepancies, and clean operating cash accounts.', details: 'Our senior auditors reconstruct clean ledger histories, resolve discrepancies, and set up your clean cash reconciliation protocols.', icon: ClipboardCheck },
  { step: '03', title: 'Strategy Architecture', desc: 'Formulate a three-year financial forecast model, budget guidelines, and reporting metrics.', details: 'We design custom capital runrate simulators, department budgets, and investor-ready runway dashboards.', icon: BarChart3 },
  { step: '04', title: 'Execution Guardrails', desc: 'Deploy new cash reconciliation scripts, AP/AR workflows, and monthly closure schedules.', details: 'We implement automated payment gates, invoice reconciliation bots, and strict monthly closing checklists.', icon: Settings },
  { step: '05', title: 'Continuous Review', desc: 'Monthly boardroom reviews comparing actuals to budget, optimizing tax and runway structures.', details: 'Every 30 days, our partners join your board to review performance, verify cash burn, and execute tax filings.', icon: RotateCcw },
];

const WHY_CHOOSE_BLOCKS = [
  { title: 'Senior Advisory Partners', desc: 'Engagements are directly managed by seasoned CAs and CFO advisors with 15+ years of capital market experience.' },
  { title: 'Technology-Integrated Ledgers', desc: 'We sync directly with your ERP, bank nodes, and billing pipelines to deliver a live, automated view of runway.' },
  { title: 'Double Economic Corridor Expertise', desc: 'We run native operations in HSR Layout, Bangalore, and Wilmington, Delaware to coordinate flips and cross-border taxes.' }
];

/* ─────────────────────── Component ─────────────────────── */

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  // Showcase interactive state
  const [activeDashboardTab, setActiveDashboardTab] = useState<'runway' | 'compliance' | 'tax'>('runway');

  // Auto-rotate testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((p) => (p + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const openBooking = useCallback(() => {
    navigate('/?book=true');
  }, [navigate]);

  return (
    <div className="overflow-hidden bg-slate-50">
      <SEOMetadata
        title="Premium Financial & Corporate Growth Advisors"
        description="Myras Consulting delivers high-impact financial consulting, Virtual CFO services, IPO preparedness, tax, audit, and venture fundraising guidance."
      />

      {/* ════════════════════════════════════════════════════════════════
          HERO SECTION
         ════════════════════════════════════════════════════════════════ */}
      <section className="relative bg-slate-950 text-white pt-36 pb-24 md:pt-44 md:pb-32 flex flex-col justify-center overflow-hidden">
        {/* Animated Gradient Mesh */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_-20%,rgba(15,118,110,0.22),transparent)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_40%,rgba(30,58,138,0.12),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(13,148,136,0.06),transparent_60%)]" />
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <AnimatedSection delay={0} duration={0.5}>
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-bold bg-teal-500/10 text-teal-400 border border-teal-500/20 backdrop-blur-sm shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400" />
                </span>
                Corporate Growth Advisors
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1} duration={0.6}>
              <h1 className="text-5xl sm:text-6xl lg:text-[4.25rem] font-black tracking-tight leading-[1.06] text-white">
                Strategic Financial{' '}
                <br className="hidden sm:block" />
                Expertise That{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">
                  Powers Corporate Growth.
                </span>
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={0.2} duration={0.6}>
              <p className="text-base sm:text-lg text-slate-400 leading-[1.8] max-w-2xl mx-auto lg:mx-0">
                We deliver high-impact financial consulting, Virtual CFO leadership, regulatory tax compliance, and IPO planning. Move beyond basic accounting to maximize enterprise value.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.3} duration={0.5}>
              <div className="pt-2 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  onClick={openBooking}
                  className="bg-teal-500 hover:bg-teal-600 text-slate-950 font-extrabold px-10 py-4 rounded-xl shadow-xl shadow-teal-500/10 hover:shadow-2xl hover:shadow-teal-500/20 hover:-translate-y-0.5 transition-all duration-200 h-14 text-base"
                >
                  Book Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  onClick={() => navigate('/services')}
                  variant="outline"
                  className="border-slate-700 hover:border-teal-500/50 hover:bg-teal-500/5 text-white font-bold px-10 py-4 rounded-xl transition-all duration-200 h-14 text-base"
                >
                  Explore Services
                </Button>
              </div>
            </AnimatedSection>
          </div>

          {/* Right Column - Living Financial Dashboard */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <AnimatedSection delay={0.3} direction="right" distance={40} duration={0.7}>
              {/* Radial glow */}
              <div className="absolute -inset-8 bg-teal-500/[0.07] rounded-full blur-3xl" />

              <div className="relative rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-2xl shadow-black/60 backdrop-blur-xl overflow-hidden group">
                <div className="absolute top-0 right-0 h-48 w-48 bg-teal-500/10 rounded-full blur-3xl" />

                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-5">
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                    <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                    <div className="h-2.5 w-2.5 rounded-full bg-teal-500/80" />
                  </div>
                  <div className="text-[10px] uppercase font-bold text-slate-500 tracking-widest flex items-center gap-1.5">
                    <Activity className="h-3 w-3 text-teal-400 animate-pulse" />
                    Live Analytics Panel
                  </div>
                </div>

                {/* Dashboard body */}
                <div className="space-y-4 relative">
                  {/* Floating Notification Badge */}
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -top-10 -right-4 bg-teal-500 text-slate-950 text-[9px] font-bold px-2 py-1 rounded-lg shadow-lg shadow-teal-500/20 z-20 flex items-center gap-1"
                  >
                    <ShieldCheck className="h-3 w-3" />
                    Audited Runway Secure
                  </motion.div>

                  {/* Consolidated Net Runway Card */}
                  <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800/80">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-400 font-semibold">Consolidated Net Runway</span>
                      <span className="text-[10px] font-bold text-teal-400 bg-teal-400/10 px-2.5 py-0.5 rounded-full">+18.5% YoY</span>
                    </div>
                    <div className="text-2xl font-black text-white mt-1.5 tracking-tight flex items-baseline gap-1">
                      <span>$</span>
                      <CountUp target={48290100} duration={2000} />
                    </div>
                  </div>

                  {/* Micro stats grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800/80 flex flex-col justify-between">
                      <span className="text-[10px] text-slate-400 font-semibold">CAC Payback</span>
                      <div className="text-base font-bold text-white mt-2 flex items-baseline gap-0.5">
                        <CountUp target={5.4} decimals={1} />
                        <span className="text-xs text-slate-500">Mo</span>
                      </div>
                    </div>
                    <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800/80 flex flex-col justify-between">
                      <span className="text-[10px] text-slate-400 font-semibold">Marginal Profit</span>
                      <div className="text-base font-bold text-teal-400 mt-2 flex items-baseline gap-0.5">
                        <CountUp target={24.2} decimals={1} />
                        <span className="text-xs text-teal-500/60">%</span>
                      </div>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="pt-2 space-y-1.5">
                    <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                      <span>COMPLIANCE SCRIPTS AUDIT</span>
                      <span>90% COMPLETE</span>
                    </div>
                    <div className="w-full bg-slate-800/50 rounded-full h-1.5 overflow-hidden">
                      <motion.div
                        initial={{ width: '0%' }}
                        animate={{ width: '90%' }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        className="bg-gradient-to-r from-teal-500 to-emerald-400 h-full rounded-full"
                      />
                    </div>
                  </div>

                  {/* Small line chart simulation */}
                  <div className="h-12 w-full mt-2 bg-slate-950/40 rounded-lg p-2 border border-slate-800/40 flex items-end gap-1 overflow-hidden">
                    {[30, 45, 38, 55, 60, 48, 65, 75, 70, 85, 90].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 0.8, delay: 0.1 * i, ease: 'easeOut' }}
                        className="flex-1 bg-teal-500/30 group-hover:bg-teal-500/50 rounded-xs transition-colors"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* ── Trust Logos Row (Immediately below hero content) ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 pt-8 border-t border-slate-900 z-10 w-full">
          <AnimatedSection delay={0.2} duration={0.6}>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <span className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] whitespace-nowrap">
                Accredited &amp; Compliant With
              </span>
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
                {TRUST_LOGOS.map((logo, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col items-center cursor-pointer transition-all duration-300 filter grayscale opacity-40 hover:grayscale-0 hover:opacity-100"
                  >
                    <div className="flex items-center gap-1.5">
                      <div className="h-2 w-2 rounded-full bg-teal-500 animate-pulse" />
                      <span className="text-white font-extrabold text-sm tracking-tight">{logo.name}</span>
                    </div>
                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">{logo.subtitle}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          STATISTICS
         ════════════════════════════════════════════════════════════════ */}
      <section className="bg-slate-900 border-b border-slate-800 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
            {STATS.map((s, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.1} className="relative">
                <div className="text-center py-6 px-4 rounded-xl hover:bg-slate-800/30 transition-all duration-300 group cursor-default">
                  {/* Icon */}
                  <div className="mx-auto mb-3 h-10 w-10 rounded-xl bg-slate-800/60 flex items-center justify-center text-teal-400 group-hover:bg-teal-500/15 transition-all duration-300">
                    <s.icon className="h-5 w-5" />
                  </div>
                  {/* Counter */}
                  <p className="text-3xl sm:text-4xl font-black text-teal-400 tracking-tight">
                    <CountUp target={s.value} decimals={s.decimals} suffix={s.suffix} />
                  </p>
                  <p className="text-[11px] text-slate-400 font-semibold mt-1.5 uppercase tracking-wider">{s.label}</p>
                </div>
                {/* Separator */}
                {idx < STATS.length - 1 && (
                  <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-12 w-px bg-gradient-to-b from-transparent via-slate-700/50 to-transparent" />
                )}
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          SERVICES (With hierarchy: large featured first card)
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/10 text-teal-700 border border-teal-500/20 mb-4">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Advisory Portfolio
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  High-Impact Services Designed to Scale
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-600 hover:text-teal-700 transition group shrink-0"
              >
                See All Advisory Services
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            </div>
          </AnimatedSection>

          {/* Grid with hierarchy - Featured left spans 2 columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* 1. Large Featured Card: Virtual CFO (Spans 2 columns on desktop grid) */}
            <div className="lg:col-span-6">
              <AnimatedSection delay={0} className="h-full">
                <Link to="/services/virtual-cfo" className="block h-full">
                  <div className="bg-slate-950 text-white rounded-2xl border border-slate-800 p-8 shadow-md hover:shadow-2xl hover:border-teal-500/40 hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between h-full relative overflow-hidden">
                    <div className="absolute top-0 right-0 h-40 w-40 bg-teal-500/5 rounded-full blur-3xl" />
                    
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="h-12 w-12 bg-slate-900 text-teal-400 rounded-xl flex items-center justify-center ring-1 ring-slate-800 shadow-md">
                          <IconHelper name="Briefcase" className="h-6 w-6" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-teal-400 bg-teal-400/10 px-3 py-1 rounded-full border border-teal-500/20">
                          Primary Specialty
                        </span>
                      </div>
                      
                      <div className="space-y-3">
                        <h3 className="text-2xl font-black tracking-tight text-white group-hover:text-teal-400 transition-colors">
                          Virtual CFO &amp; Strategic Advisory
                        </h3>
                        <p className="text-sm text-slate-400 leading-relaxed max-w-lg">
                          Scale with direct access to elite strategic financial planning, unit economic audits, capital runway simulations, and compliance filings — without corporate executive overhead.
                        </p>
                      </div>

                      {/* Mock Dashboard Preview Inside Featured Card */}
                      <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-800 space-y-3">
                        <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold">
                          <span>STRATEGIC RUNBURN MODEL</span>
                          <span className="text-teal-400">Secure</span>
                        </div>
                        <div className="flex items-baseline gap-1">
                          <span className="text-xs text-slate-500">Net Runway</span>
                          <span className="text-base font-extrabold text-white">42.8 Months</span>
                        </div>
                        <div className="w-full bg-slate-800/80 rounded-full h-1 overflow-hidden">
                          <div className="bg-teal-500 h-full w-[85%]" />
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-slate-800 flex items-center gap-1.5 text-sm font-bold text-teal-400 group-hover:text-teal-300">
                      Align With Our Partners
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            </div>

            {/* Right block: 3 smaller cards side-by-side / stacked */}
            <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-6">
              {[
                { title: 'Financial Consulting', desc: 'Deploy structured financial models, restructure balance sheets, and evaluate transaction valuations.', slug: 'financial-consulting', icon: 'TrendingUp' },
                { title: 'IPO Advisory & Offerings', desc: 'Pre-diligence audit filings, Red Herring prospectus preparation, and regulatory SEC submissions.', slug: 'ipo-advisory', icon: 'Globe' },
                { title: 'Tax & Auditing Compliance', desc: 'Secure transfer pricing, execute GST filings, and utilize R&D tax credits.', slug: 'tax-compliance', icon: 'ShieldCheck' }
              ].map((s, idx) => (
                <AnimatedSection key={idx} delay={0.1 + idx * 0.08}>
                  <Link to={`/services/${s.slug}`} className="block h-full">
                    <Card className="border-slate-200/80 border-t-2 border-t-transparent hover:border-t-teal-500 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between overflow-hidden bg-white h-full">
                      <CardContent className="p-6 flex flex-col justify-between h-full space-y-4">
                        <div className="flex items-center gap-4">
                          <div className="h-10 w-10 shrink-0 bg-slate-900 text-teal-400 rounded-lg flex items-center justify-center group-hover:bg-teal-500 group-hover:text-white transition shadow-md">
                            <IconHelper name={s.icon} className="h-4.5 w-4.5" />
                          </div>
                          <div>
                            <h3 className="text-sm font-bold text-slate-800 tracking-tight group-hover:text-teal-600 transition-colors">
                              {s.title}
                            </h3>
                            <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                              {s.desc}
                            </p>
                          </div>
                        </div>
                        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 group-hover:text-teal-600 transition-colors">
                          Learn More
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </AnimatedSection>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          NEW SHOWCASE SECTION: ENTERPRISE FINANCIAL INTELLIGENCE
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-28 bg-slate-950 text-white relative overflow-hidden border-y border-slate-900">
        {/* Glow effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_50%,rgba(15,118,110,0.15),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_20%_80%,rgba(30,58,138,0.10),transparent)]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <AnimatedSection direction="left" delay={0}>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-teal-400">Unified Dashboard Control</span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mt-3">
                Enterprise Financial Intelligence
              </h2>
              <p className="text-sm text-slate-400 leading-[1.8] mt-4">
                We integrate directly with your financial layer to generate automated compliance indicators, tax audits, and cash forecast metrics. Our executive team acts on live data to secure capital runway.
              </p>

              <div className="space-y-4 pt-4">
                {[
                  { title: 'Cash Flow Reconciliation', desc: 'Weekly automated cash flow syncs auditing ledger discrepancies.' },
                  { title: 'Multi-Country Regulatory Audit', desc: 'Secure compliance dockets across local and international guidelines.' },
                  { title: 'Runrate & Capital Forecasting', desc: 'Three-year budgeting projections matched with actual operations.' }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3.5 items-start p-3 bg-slate-900/60 rounded-xl border border-slate-800/80">
                    <CheckCircle2 className="h-5 w-5 text-teal-400 shrink-0 mt-0.5 animate-pulse" />
                    <div>
                      <h4 className="text-xs font-bold text-white">{item.title}</h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-6">
                <Button
                  onClick={openBooking}
                  className="bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold px-8 py-3 rounded-xl shadow-lg shadow-teal-500/10 hover:shadow-teal-500/20 transition-all duration-200 h-12"
                >
                  Book Diagnostics Session
                </Button>
              </div>
            </AnimatedSection>
          </div>

          {/* Right Column - Living Financial Intelligence Widget */}
          <div className="lg:col-span-6">
            <AnimatedSection direction="right" delay={0.2}>
              <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-6 shadow-2xl relative overflow-hidden backdrop-blur-xl">
                
                {/* Navigation Tabs */}
                <div className="flex gap-2 border-b border-slate-800 pb-4 mb-6">
                  {['runway', 'compliance', 'tax'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveDashboardTab(tab as any)}
                      className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer border ${
                        activeDashboardTab === tab
                          ? 'bg-teal-500/10 border-teal-500/30 text-teal-400'
                          : 'bg-slate-950/40 border-transparent text-slate-500 hover:text-slate-350'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Living Dashboard Body */}
                <div className="min-h-[260px] flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    {activeDashboardTab === 'runway' && (
                      <motion.div
                        key="runway"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-5"
                      >
                        <div className="flex justify-between items-center bg-slate-950/80 p-4 rounded-xl border border-slate-800/80">
                          <div>
                            <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider">MONTHLY NET BURN</span>
                            <span className="text-xl font-black text-white mt-1 block">$114,800</span>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider">NET RUNWAY</span>
                            <span className="text-xl font-black text-teal-400 mt-1 block">42.8 Months</span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between text-[10px] font-bold text-slate-500">
                            <span>CAPITAL EFFICIENCY INDEX</span>
                            <span className="text-teal-400">92.4%</span>
                          </div>
                          <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: '92.4%' }}
                              className="bg-gradient-to-r from-teal-500 to-emerald-400 h-full"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-800/80">
                            <span className="text-[9px] text-slate-500 font-bold uppercase">Forecast CAC</span>
                            <div className="text-base font-bold text-white mt-1">$450</div>
                          </div>
                          <div className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-800/80">
                            <span className="text-[9px] text-slate-500 font-bold uppercase">LTV Ratio</span>
                            <div className="text-base font-bold text-teal-400 mt-1">4.8x</div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeDashboardTab === 'compliance' && (
                      <motion.div
                        key="compliance"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-5"
                      >
                        <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800/80 flex items-center justify-between">
                          <div>
                            <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider">COMPLIANCE RISK INDEX</span>
                            <span className="text-xl font-black text-emerald-400 mt-1 block">Low Risk</span>
                          </div>
                          <div className="h-10 w-10 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center">
                            <ShieldCheck className="h-5 w-5" />
                          </div>
                        </div>

                        <div className="space-y-3">
                          {[
                            { name: 'SEC Delaware Filings', state: 'Compliant' },
                            { name: 'GST Statutory Audit', state: 'Reconciled' },
                            { name: 'Transfer Pricing Valuation', state: 'Certified' }
                          ].map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center bg-slate-950/40 p-3 rounded-lg border border-slate-800/50">
                              <span className="text-xs text-slate-400 font-semibold">{item.name}</span>
                              <span className="text-[10px] font-bold text-teal-400 uppercase">{item.state}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {activeDashboardTab === 'tax' && (
                      <motion.div
                        key="tax"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-5"
                      >
                        <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800/80">
                          <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider">IDENTIFIED R&amp;D TAX CREDITS</span>
                          <span className="text-2xl font-black text-white mt-1 block">$422,000</span>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between text-[10px] font-bold text-slate-500">
                            <span>TAX HEALTH RATING</span>
                            <span className="text-teal-400">Grade A</span>
                          </div>
                          <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                            <div className="bg-teal-500 h-full w-[95%]" />
                          </div>
                        </div>

                        <div className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-800/80">
                          <span className="text-[9px] text-slate-500 font-bold uppercase block">Transfer Pricing Reserve</span>
                          <span className="text-sm font-bold text-white mt-0.5 block">Allocated &amp; Locked</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </div>
            </AnimatedSection>
          </div>

        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          WHY CHOOSE US (Split layout)
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/10 text-teal-700 border border-teal-500/20 mb-4">
                <Shield className="h-3.5 w-3.5" />
                Quality Framework
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                A Long-Term Partner, Not a Service Vendor
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Column: Graphic executive illustration */}
            <div className="lg:col-span-5 relative hidden lg:block">
              <AnimatedSection direction="left" delay={0}>
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 h-40 w-40 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
                  
                  {/* Decorative financial widget */}
                  <div className="h-64 flex flex-col justify-between relative z-10">
                    <div className="flex justify-between items-center bg-slate-950/80 p-4 rounded-xl border border-slate-850">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-teal-400 animate-ping" />
                        <span className="text-[10px] font-bold text-slate-400">PARTNER ENGAGEMENT HOURS</span>
                      </div>
                      <span className="text-[10px] font-bold text-white">40h/mo</span>
                    </div>

                    <div className="space-y-2 p-4 bg-slate-950/80 rounded-xl border border-slate-850">
                      <div className="flex justify-between text-[9px] font-bold text-slate-500">
                        <span>LEDGER RECONCILIATION INDEX</span>
                        <span>100% Verified</span>
                      </div>
                      <div className="w-full bg-slate-850 rounded-full h-1">
                        <div className="bg-teal-500 h-full w-full" />
                      </div>
                    </div>

                    <div className="flex justify-between items-center bg-slate-950/80 p-4 rounded-xl border border-slate-850">
                      <span className="text-[10px] font-bold text-slate-400">FINANCIAL INTEGRITY COMPLIANCE</span>
                      <span className="text-[9px] font-bold text-teal-400 uppercase">Passed</span>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Right Column: Three premium feature blocks */}
            <div className="lg:col-span-7 space-y-6">
              {WHY_CHOOSE_BLOCKS.map((item, idx) => (
                <AnimatedSection key={idx} delay={idx * 0.1} direction="right">
                  <div className="flex items-start gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-200/50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group">
                    <div className="h-10 w-10 shrink-0 bg-teal-500/10 text-teal-650 rounded-xl flex items-center justify-center group-hover:bg-teal-500 group-hover:text-white transition-all duration-300">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-teal-600 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          INDUSTRIES
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-28 bg-slate-950 text-white relative overflow-hidden">
        {/* Faint CSS Grid overlay */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Sectors We Drive
              </h2>
              <p className="mt-5 text-base text-slate-400 leading-relaxed">
                Different business models demand unique financial compliance. We construct customized reporting structures across specialized verticals.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.slice(0, 6).map((ind, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.08}>
                <div className="p-7 bg-slate-900/70 border border-slate-800/60 rounded-2xl hover:bg-slate-850/60 hover:border-teal-500/30 hover:shadow-xl hover:shadow-teal-500/5 transition-all duration-300 group relative overflow-hidden">
                  
                  {/* Faint vector line illustration pattern behind card */}
                  <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full border border-slate-850/50 opacity-10 group-hover:opacity-20 transition-opacity duration-300" />
                  
                  <div className="space-y-4 relative z-10">
                    <div className="h-12 w-12 bg-slate-800/80 text-teal-400 rounded-xl flex items-center justify-center group-hover:bg-teal-500 group-hover:text-slate-950 transition-all duration-300 shrink-0 ring-1 ring-slate-700/50 group-hover:ring-teal-500/30">
                      <IconHelper name={ind.icon} className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-teal-400 transition-colors duration-200">
                      {ind.name}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {ind.desc}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          PROCESS / TIMELINE
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-28 bg-slate-50 border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <div className="px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/10 text-teal-700 border border-teal-500/20 mb-4 w-fit mx-auto">
                Deployment Path
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Our Integration Lifecycle
              </h2>
              <p className="mt-5 text-base text-slate-500 leading-relaxed">
                We deploy a structured five-stage onboarding sequence to align your ledgers and build predictable modeling cycles. Hover over stages to reveal operational metrics.
              </p>
            </div>
          </AnimatedSection>

          {/* Connected timeline */}
          <div className="relative">
            {/* Vertical connector line */}
            <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-500/60 via-slate-300/30 to-teal-500/60" />

            <div className="space-y-12">
              {PROCESS_STEPS.map((p, idx) => {
                const StepIcon = p.icon;
                const isEven = idx % 2 === 0;
                const isHovered = hoveredStep === idx;

                return (
                  <AnimatedSection key={idx} delay={idx * 0.12} direction={isEven ? 'left' : 'right'} distance={20}>
                    <div
                      className={`relative flex items-start gap-6 md:gap-0 ${
                        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                      }`}
                      onMouseEnter={() => setHoveredStep(idx)}
                      onMouseLeave={() => setHoveredStep(null)}
                    >
                      {/* Central number node with pulse */}
                      <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                        <motion.div
                          animate={{ scale: isHovered ? 1.1 : 1 }}
                          className={`h-12 w-12 rounded-full border-2 bg-white flex items-center justify-center font-bold transition shadow-lg ${
                            isHovered ? 'border-teal-500 text-teal-650 shadow-teal-500/10' : 'border-slate-300 text-slate-500'
                          }`}
                        >
                          <StepIcon className="h-5 w-5" />
                        </motion.div>
                      </div>

                      {/* Timeline Card */}
                      <div className={`ml-16 md:ml-0 md:w-[calc(50%-40px)] ${
                        isEven ? 'md:pr-0 md:mr-auto' : 'md:pl-0 md:ml-auto'
                      }`}>
                        <div className={`bg-white rounded-xl p-6 border transition-all duration-300 shadow-sm hover:shadow-lg hover:-translate-y-0.5 cursor-default flex flex-col justify-between ${
                          isHovered ? 'border-teal-500/40 shadow-teal-500/5' : 'border-slate-200/80'
                        }`}>
                          <div>
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-[10px] font-black text-teal-500 bg-teal-500/10 px-2.5 py-1 rounded-lg">
                                STEP {p.step}
                              </span>
                            </div>
                            <h3 className="text-base font-bold text-slate-900 transition-colors">
                              {p.title}
                            </h3>
                            <p className="text-xs text-slate-500 leading-relaxed mt-2">
                              {p.desc}
                            </p>
                          </div>

                          {/* Extra details on hover */}
                          <AnimatePresence>
                            {isHovered && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-400 leading-relaxed"
                              >
                                {p.details}
                              </motion.div>
                            )}
                          </AnimatePresence>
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
          TESTIMONIALS
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="bg-slate-900 rounded-3xl p-10 sm:p-14 text-white relative overflow-hidden">
              {/* Radial glow */}
              <div className="absolute top-0 right-0 h-64 w-64 bg-teal-500/8 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 h-48 w-48 bg-sky-500/5 rounded-full blur-3xl" />

              {/* Large quote mark decor */}
              <div className="absolute top-6 left-8 text-[120px] leading-none font-serif text-teal-500/[0.07] select-none pointer-events-none">
                &ldquo;
              </div>

              <div className="relative z-10">
                {/* 5 Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(TESTIMONIALS[activeTestimonial].stars)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote crossfade */}
                <div className="min-h-[100px] sm:min-h-[80px]">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={activeTestimonial}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.4, ease: 'easeOut' }}
                      className="text-lg sm:text-xl lg:text-2xl font-medium leading-relaxed text-slate-100"
                    >
                      &ldquo;{TESTIMONIALS[activeTestimonial].quote}&rdquo;
                    </motion.p>
                  </AnimatePresence>
                </div>

                {/* Author Info */}
                <div className="mt-10 flex items-center justify-between">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTestimonial}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-center gap-4"
                    >
                      {/* Avatar */}
                      <div className={`h-12 w-12 rounded-full bg-gradient-to-br ${TESTIMONIALS[activeTestimonial].color} flex items-center justify-center text-white font-bold text-sm ring-2 ring-white/20 shadow-inner`}>
                        {TESTIMONIALS[activeTestimonial].avatar}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">{TESTIMONIALS[activeTestimonial].author}</h4>
                        <p className="text-xs text-slate-400 mt-0.5">{TESTIMONIALS[activeTestimonial].role}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
                            {TESTIMONIALS[activeTestimonial].company}
                          </span>
                          <span className="text-slate-700">•</span>
                          <span className="text-[10px] text-teal-400 font-medium">{TESTIMONIALS[activeTestimonial].industry}</span>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Carousel Controls */}
                  <div className="flex items-center gap-3">
                    {/* Navigation dot indicators */}
                    <div className="flex gap-2 mr-3">
                      {TESTIMONIALS.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setActiveTestimonial(i)}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            i === activeTestimonial
                              ? 'w-6 bg-teal-400'
                              : 'w-2 bg-slate-700 hover:bg-slate-600'
                          }`}
                          aria-label={`Go to testimonial ${i + 1}`}
                        />
                      ))}
                    </div>

                    {/* Left/Right Arrows */}
                    <button
                      onClick={() => setActiveTestimonial((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1))}
                      className="h-10 w-10 rounded-xl border border-slate-800 bg-slate-950 hover:bg-slate-800 flex items-center justify-center text-white transition hover:scale-105"
                      aria-label="Previous testimonial"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setActiveTestimonial((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1))}
                      className="h-10 w-10 rounded-xl border border-slate-800 bg-slate-950 hover:bg-slate-800 flex items-center justify-center text-white transition hover:scale-105"
                      aria-label="Next testimonial"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          EDITORIAL INSIGHTS / BLOG
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  Corporate Advisory Insights
                </h2>
              </div>
              <Link
                to="/resources"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-600 hover:text-teal-700 transition group shrink-0"
              >
                Explore Knowledge Center
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOGS.map((post, idx) => (
              <AnimatedSection key={post.id} delay={idx * 0.1}>
                <Link to="/resources" className="block group h-full">
                  <Card className="border-slate-200/80 shadow-sm overflow-hidden bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col relative">
                    
                    {/* Image with zoom and gradient overlay */}
                    <div className="overflow-hidden h-52 relative">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-60" />
                    </div>

                    <CardContent className="p-6 space-y-4 flex flex-col flex-1 relative">
                      {/* Metadata Row */}
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-bold text-teal-700 bg-teal-500/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
                          {post.category}
                        </span>
                        <span className="flex items-center gap-1 text-[10px] text-slate-400 font-semibold">
                          <Clock className="h-3 w-3" />
                          {post.readTime}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-800 tracking-tight group-hover:text-teal-600 transition-colors leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed flex-1">
                        {post.summary}
                      </p>
                      <div className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-600 group-hover:text-teal-700 transition pt-1">
                        Read Insight
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          FAQ
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-28 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="mt-4 text-base text-slate-500 leading-relaxed">
                Clear answers regarding onboarding timelines, billing retainers, and regulatory workflows.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <Accordion type="single" collapsible className="space-y-4">
              {FAQS.map((faq, idx) => (
                <AccordionItem
                  key={idx}
                  value={`item-${idx}`}
                  className="border border-slate-200/80 rounded-xl px-6 bg-white hover:bg-slate-50/80 transition-all duration-200 data-[state=open]:border-l-2 data-[state=open]:border-l-teal-500 data-[state=open]:bg-slate-50/60 data-[state=open]:shadow-sm"
                >
                  <AccordionTrigger className="text-[15px] font-bold text-slate-800 hover:text-teal-600 hover:no-underline py-5 text-left group">
                    <span className="flex-1">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-slate-500 leading-relaxed pb-5 animate-in fade-in duration-200">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </AnimatedSection>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          FINAL CTA
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-32 bg-slate-950 text-white relative overflow-hidden">
        {/* Radial glows */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_110%,rgba(15,118,110,0.25),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_0%,rgba(30,58,138,0.10),transparent)]" />

        {/* Floating abstract spheres */}
        <motion.div
          animate={{ y: [0, -15, 0], x: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 left-[15%] h-24 w-24 rounded-full bg-teal-500/[0.06] blur-2xl pointer-events-none"
        />
        <motion.div
          animate={{ y: [0, 10, 0], x: [0, -8, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-20 right-[20%] h-32 w-32 rounded-full bg-sky-500/[0.05] blur-2xl pointer-events-none"
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <AnimatedSection>
            <div className="space-y-8">
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-teal-500/[0.06] blur-3xl rounded-full scale-150" />
                <h2 className="relative text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                  Ready to Optimize Your{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">
                    Corporate Capital?
                  </span>
                </h2>
              </div>

              <p className="text-base sm:text-lg text-slate-400 max-w-xl mx-auto leading-relaxed">
                Schedule a 30-minute introductory diagnostic call with our senior advisory partners to map out your strategic financial roadmap.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  onClick={openBooking}
                  className="w-full sm:w-auto bg-teal-500 hover:bg-teal-600 text-slate-950 font-extrabold px-10 py-4 rounded-xl shadow-xl shadow-teal-500/10 hover:shadow-2xl hover:shadow-teal-500/20 hover:-translate-y-0.5 transition-all duration-200 h-14 text-base"
                >
                  Book Discovery Session
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  onClick={() => navigate('/contact')}
                  variant="outline"
                  className="w-full sm:w-auto border-slate-700 hover:border-teal-500/50 hover:bg-teal-500/5 text-white font-bold px-10 py-4 rounded-xl transition-all duration-200 h-14 text-base"
                >
                  Contact Our Offices
                </Button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};
