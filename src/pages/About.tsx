import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SEOMetadata } from '../components/common/SEOMetadata';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '@/components/ui/button';
import { AnimatedSection } from '../components/common/AnimatedSection';
import { CountUp } from '../components/common/CountUp';
import { Input } from '@/components/ui/input';
import {
  Target, Shield, Compass, Users, Linkedin, TrendingUp, Globe, ChevronRight, Mail, Landmark,
  Calendar, ArrowRight
} from 'lucide-react';

/* ─────────────────────── Data ─────────────────────── */

const VALUES = [
  { icon: Shield, title: 'Absolute Integrity', desc: 'Financial records require absolute honesty. We maintain the highest ethical and regulatory standards in all auditing and reporting.', featured: true },
  { icon: Target, title: 'Actionable Clarity', desc: 'We translate complex balance sheets and tax codes into clean, executive-level insights that drive operations.', featured: false },
  { icon: Compass, title: 'Long-term Stewardship', desc: 'We act as long-term financial co-pilots, aligning our metrics directly with your growth and capitalization targets.', featured: false }
];

const LEADERS = [
  {
    name: 'Rajiv Mehta',
    role: 'Managing Partner',
    experience: '18+ Years',
    expertise: 'Corporate Restructuring, Cross-Border M&A',
    bio: 'Former Senior McKinsey Financial Advisor with 18+ years of expertise in corporate restructuring and international M&A.',
    avatar: 'RM',
    avatarBg: 'bg-emerald-500',
    linkedIn: 'https://linkedin.com'
  },
  {
    name: 'Sunil Sen, FCA',
    role: 'Senior Advisory Partner',
    experience: '22+ Years',
    expertise: 'Statutory Audit, Business Valuation, IPO Advisory',
    bio: 'Veteran Chartered Accountant with 22+ experience in statutory audit, business valuation, and capital offering advisory.',
    avatar: 'SS',
    avatarBg: 'bg-sky-500',
    linkedIn: 'https://linkedin.com'
  },
  {
    name: 'Meera Iyer, CPA',
    role: 'Principal Tax Advisor',
    experience: '15+ Years',
    expertise: 'Venture Flips, Transfer Pricing, R&D Credits',
    bio: 'Former Big 4 Director specializing in cross-border structuring, R&D credits, and Delaware flip operations.',
    avatar: 'MI',
    avatarBg: 'bg-violet-500',
    linkedIn: 'https://linkedin.com'
  }
];

const TIMELINE_MILESTONES = [
  { year: '2011', title: 'Foundation', desc: 'Incorporated our advisory office in Bengaluru, India, focusing on corporate tax and early bookkeeping audits.', icon: Landmark },
  { year: '2016', title: 'Virtual CFO Suite', desc: 'Launched structured outsourced CFO services for fast-scaling technological startups across South Asia.', icon: Users },
  { year: '2021', title: 'US Delaware Setup', desc: 'Established Delaware office to coordinate venture flips and cross-border tax compliance services.', icon: Globe },
  { year: '2026', title: 'Capital Landmarks', desc: 'Reached $1.8 Billion under advisory administration, representing over 450 corporate entities worldwide.', icon: TrendingUp }
];

const TRUST_LOGOS = [
  { name: 'ISO 9001', subtitle: 'Quality Certified' },
  { name: 'MSME Registered', subtitle: 'Govt of India' },
  { name: 'Startup India', subtitle: 'DPIIT Recognized' },
  { name: 'SEBI Compliant', subtitle: 'Capital Standards' },
  { name: 'US SEC Aligned', subtitle: 'Delaware Flip Ready' }
];

/* ─────────────────────── Component ─────────────────────── */

export const About: React.FC = () => {
  const navigate = useNavigate();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <div className="overflow-hidden bg-slate-50">
      <SEOMetadata
        title="About Our Corporate Advisory Firm"
        description="Learn about the history, executive leadership partners, corporate values, and mission of Myras Consulting."
      />

      {/* ════════════════════════════════════════════════════════════════
          HERO SECTION (Visual matching of Homepage Hero dark style)
         ════════════════════════════════════════════════════════════════ */}
      <section className="relative bg-slate-950 text-white pt-36 pb-24 md:pt-44 md:pb-32 flex items-center overflow-hidden">
        {/* Subtle mesh background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(15,118,110,0.20),transparent)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_80%_50%,rgba(30,58,138,0.10),transparent)]" />
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 opacity-[0.02]" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }} />
        </div>

        {/* Floating abstract graphics */}
        <motion.div
          animate={{ y: [0, -10, 0], x: [0, 5, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[15%] top-20 h-32 w-32 rounded-full bg-teal-500/[0.04] blur-2xl pointer-events-none"
        />
        <motion.div
          animate={{ y: [0, 8, 0], x: [0, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute left-[8%] bottom-16 h-40 w-40 rounded-full bg-sky-500/[0.03] blur-3xl pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          <AnimatedSection delay={0} duration={0.5}>
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-teal-500/10 text-teal-400 border border-teal-500/20 backdrop-blur-sm shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400" />
              </span>
              Corporate Legacy
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1} duration={0.6}>
            <h1 className="text-5xl sm:text-6xl lg:text-[4.25rem] font-black tracking-tight leading-[1.06] text-white max-w-4xl mx-auto">
              Empowering Enterprises With{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">
                Financial Stewardship
              </span>
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.2} duration={0.6}>
            <p className="text-base sm:text-lg text-slate-400 leading-[1.8] max-w-3xl mx-auto">
              Myras Consulting is an independent financial advisory firm. Since 2011, we have partnered with founders, boards, and corporate executives to scale financial systems, minimize tax liabilities, and prepare for capital listings.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.3} duration={0.5}>
            <div className="pt-2 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                onClick={() => navigate('/?book=true')}
                className="w-full sm:w-auto bg-teal-500 hover:bg-teal-600 text-slate-950 font-extrabold px-10 py-4 rounded-xl shadow-xl shadow-teal-500/10 hover:shadow-2xl hover:shadow-teal-500/20 hover:-translate-y-0.5 transition-all duration-200 h-14 text-base"
              >
                Book Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                onClick={() => navigate('/services')}
                variant="outline"
                className="w-full sm:w-auto border-slate-700 hover:border-teal-500/50 hover:bg-teal-500/5 text-white font-bold px-10 py-4 rounded-xl transition-all duration-200 h-14 text-base"
              >
                Explore Services
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          TRUST BAR (New standalone section below hero)
         ════════════════════════════════════════════════════════════════ */}
      <section className="bg-slate-900 border-b border-slate-800 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Calendar, target: 15, suffix: '+ Years', label: 'Industry Presence' },
              { icon: Users, target: 450, suffix: '+', label: 'Corporate Entities' },
              { icon: TrendingUp, target: 1.8, decimals: 1, prefix: '$', suffix: 'B+', label: 'Under Advisory' },
              { icon: Globe, target: 2, suffix: ' Hubs', label: 'India & Delaware' }
            ].map((stat, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.1} className="text-center group">
                <div className="mx-auto mb-3 h-10 w-10 rounded-xl bg-slate-800/80 flex items-center justify-center text-teal-400 group-hover:bg-teal-500/15 transition-all duration-300">
                  <stat.icon className="h-5 w-5" />
                </div>
                <p className="text-2xl sm:text-3xl font-black text-teal-400 tracking-tight">
                  <CountUp target={stat.target} decimals={stat.decimals} prefix={stat.prefix} suffix={stat.suffix} />
                </p>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">{stat.label}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          FOUNDING MISSION
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-28 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Column */}
            <div className="lg:col-span-6 space-y-6">
              <AnimatedSection direction="left" delay={0}>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Our Founding Mission
                </h2>
                <p className="mt-4 text-base text-slate-650 leading-[1.8]">
                  We established Myras Consulting on a simple premise: rapid-scaling mid-market firms deserve the **same grade of financial analysis** and strategic treasury planning as global public enterprises.
                </p>
                <p className="mt-3 text-base text-slate-650 leading-[1.8]">
                  Today, with office structures in **HSR Layout, Bangalore**, and **Wilmington, Delaware**, we coordinate cash runways and regulatory compliance across two major economic corridors. We have assisted founders in securing over **$1.8B** in corporate capital, structuring flips, and delivering clean, unquestioned compliance filings.
                </p>
                <div className="pt-4">
                  <Button
                    onClick={() => navigate('/?book=true')}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold h-12 px-8 rounded-xl hover:shadow-lg transition-all duration-200"
                  >
                    Align With Our Partners
                  </Button>
                </div>
              </AnimatedSection>
            </div>

            {/* Right Column - Executive insights dashboard panel */}
            <div className="lg:col-span-6">
              <AnimatedSection direction="right" delay={0.2}>
                <div className="bg-slate-950 text-white rounded-2xl p-7 border border-slate-800 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 h-40 w-40 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-6">
                    <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-teal-400">Advisory Ledger Insights</span>
                    <span className="text-[9px] uppercase font-bold text-slate-500 bg-slate-900 border border-slate-800 px-2.5 py-0.5 rounded">Verified Stats</span>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Founded</span>
                      <p className="text-xl font-bold text-white">2011</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Capital Managed</span>
                      <p className="text-xl font-bold text-white">$1.8B+</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Companies Served</span>
                      <p className="text-xl font-bold text-white">450+</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Countries</span>
                      <p className="text-xl font-bold text-white">2 Offices</p>
                    </div>
                    <div className="col-span-2 space-y-1 pt-2">
                      <div className="flex justify-between text-[9px] font-bold text-slate-500">
                        <span>CLIENT RETENTION RATE</span>
                        <span className="text-teal-400">99.4%</span>
                      </div>
                      <div className="w-full bg-slate-900 rounded-full h-1 overflow-hidden">
                        <div className="bg-teal-500 h-full w-[99.4%]" />
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          GUIDING VALUES (Hierarchy: Featured first card)
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-28 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Our Guiding Values</h2>
              <p className="mt-4 text-base text-slate-500 leading-relaxed">
                Our code of operational advisory is built upon three pillars to safeguard corporate capital.
              </p>
            </div>
          </AnimatedSection>

          {/* Grid with visual variety */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <AnimatedSection key={idx} delay={idx * 0.12} className={val.featured ? 'lg:col-span-1' : ''}>
                  <div className={`h-full p-8 rounded-2xl border hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between cursor-pointer ${
                    val.featured
                      ? 'bg-slate-950 text-white border-slate-800'
                      : 'bg-white text-slate-800 border-slate-200/80 border-t-2 border-t-transparent hover:border-t-teal-500'
                  }`}>
                    <div className="space-y-5">
                      <div className={`h-12 w-12 rounded-xl flex items-center justify-center group-hover:rotate-3 transition ${
                        val.featured
                          ? 'bg-slate-900 text-teal-400 border border-slate-800'
                          : 'bg-teal-550/10 text-teal-700'
                      }`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold tracking-tight">{val.title}</h3>
                        <p className={`text-sm mt-3 leading-relaxed ${val.featured ? 'text-slate-400' : 'text-slate-500'}`}>
                          {val.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          TIMELINE
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-28 bg-slate-950 text-white relative overflow-hidden">
        {/* Subtle grid background */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }} />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Our Journey in Capital Management</h2>
              <p className="mt-4 text-base text-slate-400">
                A historical timeline tracking our progression into a global boutique corporate advisor.
              </p>
            </div>
          </AnimatedSection>

          {/* Interactive Connected Timeline */}
          <div className="relative">
            {/* Line down the middle */}
            <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-500/50 via-slate-800 to-teal-500/50" />

            <div className="space-y-12">
              {TIMELINE_MILESTONES.map((t, idx) => {
                const Icon = t.icon;
                const isEven = idx % 2 === 0;

                return (
                  <AnimatedSection key={idx} delay={idx * 0.1} direction={isEven ? 'left' : 'right'} distance={20}>
                    <div className={`relative flex items-start gap-6 md:gap-0 ${
                      isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}>
                      {/* Central Node */}
                      <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                        <div className="h-12 w-12 rounded-full bg-slate-900 border-2 border-teal-500 flex items-center justify-center text-teal-400 shadow-lg shadow-teal-500/10">
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>

                      {/* Card Content block */}
                      <div className={`ml-16 md:ml-0 md:w-[calc(50%-40px)] ${
                        isEven ? 'md:pr-0 md:mr-auto' : 'md:pl-0 md:ml-auto'
                      }`}>
                        <div className="bg-slate-900/60 p-6 rounded-xl border border-slate-800/80 shadow-2xl hover:border-teal-500/30 transition-all duration-300 group">
                          <span className="text-sm font-black text-teal-400 bg-teal-400/10 px-2.5 py-1 rounded-lg">
                            {t.year}
                          </span>
                          <h4 className="text-base font-bold text-white mt-4 group-hover:text-teal-400 transition-colors duration-200">{t.title}</h4>
                          <p className="text-xs text-slate-400 mt-2 leading-relaxed">{t.desc}</p>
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
          MISSION & VISION (Split layout, large typography, no cards)
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-28 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Left Column - Large typography headline statement */}
            <div className="lg:col-span-5 space-y-6">
              <AnimatedSection direction="left" delay={0}>
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-teal-600 block">Our Purpose</span>
                <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-none mt-2">
                  Stewardship Over Operations
                </h2>
                <p className="text-base text-slate-500 leading-relaxed max-w-sm pt-4">
                  We believe that financial compliance is not a static checkbox. It is the core operating system of your business.
                </p>
              </AnimatedSection>
            </div>

            {/* Right Column - Typographic blocks */}
            <div className="lg:col-span-7 space-y-10">
              <AnimatedSection direction="right" delay={0.2}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-slate-900 border-l-2 border-teal-500 pl-3">Mission</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">Providing institutional strategic planning, automated reconciliation syncs, and elite advisory hours without overhead.</p>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-slate-900 border-l-2 border-teal-500 pl-3">Vision</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">To build the financial backbone that lets scaling mid-market enterprises trade globally without local compliance frictions.</p>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-slate-900 border-l-2 border-teal-500 pl-3">Core Philosophy</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">We act as co-pilots who structure subsidaries, verify unit economics, and prepare capitalization tables for capital rounds.</p>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-slate-900 border-l-2 border-teal-500 pl-3">Long-term Commitment</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">We stand alongside your board through audits, funding rounds, flips, and public offerings with continuous support.</p>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          SOCIAL PROOF (Client logos, awards, standards)
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <span className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] whitespace-nowrap">
                Accreditations &amp; Standards
              </span>
              <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
                {TRUST_LOGOS.map((logo, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col cursor-pointer transition-all duration-300 filter grayscale opacity-40 hover:grayscale-0 hover:opacity-100"
                  >
                    <div className="flex items-center gap-1.5">
                      <div className="h-1.5 w-1.5 rounded-full bg-teal-500 animate-pulse" />
                      <span className="text-slate-800 font-extrabold text-sm tracking-tight">{logo.name}</span>
                    </div>
                    <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider text-center mt-0.5">{logo.subtitle}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          EXECUTIVE BOARD
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-28 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Executive Advisory Board</h2>
              <p className="mt-4 text-base text-slate-500 leading-relaxed max-w-xl mx-auto">
                Meet the senior partners directing corporate strategy, valuations, tax layouts, and listing preparation.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {LEADERS.map((leader, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.1}>
                <Card className="border-slate-200/80 shadow-md bg-white overflow-hidden flex flex-col justify-between hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group h-full">
                  <CardContent className="p-7 space-y-5 flex flex-col justify-between h-full">
                    <div className="space-y-4">
                      
                      {/* Premium Portrait Placeholder */}
                      <div className="relative w-full h-56 rounded-xl bg-slate-950 overflow-hidden border border-slate-800 flex items-center justify-center group/avatar">
                        <div className={`absolute inset-0 bg-gradient-to-br ${leader.avatarBg} opacity-20`} />
                        
                        {/* Profile Silhouette Illustration */}
                        <div className="relative z-10 flex flex-col items-center justify-center text-center space-y-3">
                          <div className={`h-16 w-16 rounded-full bg-slate-905 border border-slate-800 flex items-center justify-center text-white font-extrabold text-lg tracking-wider`}>
                            {leader.avatar}
                          </div>
                          <span className="text-[10px] text-slate-550 font-bold uppercase tracking-wider">Executive Advisory Board</span>
                        </div>
                      </div>

                      <div className="pt-2">
                        <h3 className="text-base font-bold text-slate-900 leading-tight">{leader.name}</h3>
                        <p className="text-[11px] font-bold text-teal-600 uppercase tracking-wider mt-0.5">{leader.role}</p>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-[11px]">
                          <span className="font-bold text-slate-400 uppercase">EXPERIENCE</span>
                          <span className="font-semibold text-slate-700">{leader.experience}</span>
                        </div>
                        <div className="flex justify-between text-[11px]">
                          <span className="font-bold text-slate-400 uppercase">EXPERTISE</span>
                          <span className="font-semibold text-slate-700 text-right max-w-[180px] truncate">{leader.expertise}</span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-500 leading-relaxed pt-2">
                        {leader.bio}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <a
                        href={leader.linkedIn}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-teal-600 transition"
                      >
                        <Linkedin className="h-4 w-4" />
                        LinkedIn Profile
                      </a>
                      <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-teal-500 group-hover:translate-x-1 transition" />
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          NEWSLETTER (PREMIUM CTA)
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-32 bg-slate-950 text-white relative overflow-hidden">
        {/* Large background gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_110%,rgba(15,118,110,0.25),transparent)]" />
        
        {/* Floating graphics */}
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-10 right-[15%] h-24 w-24 rounded-full bg-teal-500/[0.04] blur-2xl"
        />
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-10 left-[10%] h-32 w-32 rounded-full bg-sky-500/[0.03] blur-3xl"
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          <AnimatedSection>
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-teal-500/[0.06] blur-3xl rounded-full scale-150" />
              <h2 className="relative text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                Join Thousands of Business Leaders Receiving Strategic Financial Insights
              </h2>
            </div>
            <p className="text-base text-slate-400 max-w-xl mx-auto leading-relaxed mt-4">
              Get our monthly analysis on venture financing dockets, cross-border flips, and changes to the corporate compliance code.
            </p>

            <div className="pt-6 max-w-md mx-auto">
              {newsletterSubscribed ? (
                <div className="p-4 bg-teal-500/10 border border-teal-500/30 rounded-xl text-teal-400 font-semibold text-center animate-in fade-in duration-300">
                  Welcome to Myras Intelligence list.
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2 w-full">
                  <Input
                    type="email"
                    placeholder="Enter corporate email address"
                    value={newsletterEmail}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewsletterEmail(e.target.value)}
                    className="bg-slate-900 border-slate-800 text-sm placeholder-slate-500 text-white h-13 px-4 rounded-xl focus-visible:ring-1 focus-visible:ring-teal-500 w-full"
                    required
                  />
                  <Button
                    type="submit"
                    className="bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold h-13 px-6 rounded-xl transition hover:scale-[1.03] active:scale-[0.97]"
                  >
                    Subscribe
                    <Mail className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};
