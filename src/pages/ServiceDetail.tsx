import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SERVICES } from '../constants';
import { SEOMetadata } from '../components/common/SEOMetadata';
import { IconHelper } from '../components/common/IconHelper';
import { Button } from '@/components/ui/button';
import { AnimatedSection } from '../components/common/AnimatedSection';
import { CountUp } from '../components/common/CountUp';
import {
  ArrowLeft, CheckCircle2, ChevronRight, HelpCircle, FileText,
  Sparkles, TrendingUp, ChevronDown
} from 'lucide-react';
import type { ServiceDetail as ServiceType } from '../types';

/* ────────────────────────────────────────────────────────────────
   1. SERVICE HERO COMPONENT (Bespoke Dashboard Visuals)
   ──────────────────────────────────────────────────────────────── */

interface ServiceHeroProps {
  service: ServiceType;
  openBooking: () => void;
}

const ServiceHero: React.FC<ServiceHeroProps> = ({ service, openBooking }) => {
  // Bespoke metric cards mapping for each service slug
  const getHeroMetrics = (slug: string) => {
    switch (slug) {
      case 'financial-consulting':
        return [
          { label: 'Revenue Growth', value: '+42.8% YoY' },
          { label: 'Cash Flow Runway', value: '22.4 Months' },
          { label: 'Gross Profit Margin', value: '76.2%' },
          { label: 'Enterprise Health Score', value: '98 / 100' }
        ];
      case 'ipo-advisory':
        return [
          { label: 'Oversubscription Rate', value: '8.4x Exit' },
          { label: 'Consolidation Speed', value: '75% Faster' },
          { label: ' prospectus queries', value: '0 Discrepancy' },
          { label: 'Underwriter Sync', value: 'Public Ready' }
        ];
      case 'accounting-bookkeeping':
        return [
          { label: 'Closing Time Speedup', value: '84% Faster' },
          { label: 'Bank Reconciliations', value: '100% Correct' },
          { label: 'Active Ledger Feeds', value: 'MFA Locked' },
          { label: 'Manual Errors Resolved', value: 'Zero Delta' }
        ];
      case 'virtual-cfo':
        return [
          { label: 'Series B Capital Close', value: '$24M Raised' },
          { label: 'Treasury Yield Gain', value: '+4.2% yield' },
          { label: 'Advisor Experience', value: '15+ Yrs Avg' },
          { label: 'COST-CONTROL KPI', value: '100% Active' }
        ];
      case 'tax-compliance':
        return [
          { label: 'R&D Credits Recovered', value: '$420K Claims' },
          { label: 'Effective Tax Rate', value: '-7.5% optimization' },
          { label: 'Audit representation', value: 'SOC2 Ready' },
          { label: 'GST compliance status', value: '100% Current' }
        ];
      case 'audit-assurance':
        return [
          { label: 'Statutory Duration', value: '4 Weeks Audit' },
          { label: 'Credit Facility open', value: '$15M Unlocked' },
          { label: 'Risk Assessment', value: 'Low Risk rating' },
          { label: 'Control validation', value: 'SOX Compliant' }
        ];
      case 'business-registration':
        return [
          { label: 'Delaware Flip Speed', value: '18 Days Setup' },
          { label: 'Capitalization Speed', value: '100% acceleration' },
          { label: 'Employer EIN Setup', value: 'Completed' },
          { label: 'Bank account activation', value: '1-Click Ready' }
        ];
      case 'fundraising-advisory':
        return [
          { label: 'Series A Closed', value: '$12M Round' },
          { label: 'Due Diligence Speed', value: '3 Weeks' },
          { label: 'Capital Valuation Comps', value: 'Locked' },
          { label: 'Venture Pitch model', value: 'Board Approved' }
        ];
      default:
        return [
          { label: 'Clients Served', value: '450+ Entities' },
          { label: 'Capital Raised', value: '₹1.8B+' },
          { label: 'Retention Rate', value: '99.4%' },
          { label: 'Industry Presence', value: '15+ Years' }
        ];
    }
  };

  const metrics = getHeroMetrics(service.slug);

  return (
    <section className="relative bg-slate-950 text-white pt-36 pb-24 md:pt-44 md:pb-32 overflow-hidden border-b border-slate-900">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(15,118,110,0.20),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_85%_60%,rgba(30,58,138,0.12),transparent)]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-teal-400 transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Services Hub
          </Link>

          <AnimatedSection delay={0}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/10 text-teal-400 border border-teal-500/20 backdrop-blur-sm shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Enterprise Financial Advisory
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none text-white">
              {service.title}
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {service.longDesc}
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="pt-2 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                onClick={openBooking}
                className="bg-teal-500 hover:bg-teal-600 text-slate-950 font-extrabold px-8 py-3 rounded-xl shadow-xl shadow-teal-500/10 hover:shadow-2xl hover:shadow-teal-500/20 hover:-translate-y-0.5 transition-all duration-200 h-12"
              >
                Book Discovery Session
              </Button>
              <Button
                onClick={() => {
                  const el = document.getElementById('case-studies-anchor');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                variant="outline"
                className="border-slate-700 hover:border-teal-500/50 hover:bg-teal-500/5 text-white font-bold px-8 h-12 rounded-xl transition"
              >
                View Case Studies
              </Button>
            </div>
          </AnimatedSection>
        </div>

        {/* Right Column: Floating Dashboard Mock */}
        <div className="lg:col-span-5 relative hidden lg:block">
          <AnimatedSection delay={0.3} direction="right" distance={40}>
            <div className="relative h-96 w-full rounded-3xl border border-slate-800 bg-slate-900/40 p-6 flex flex-col justify-center gap-6 shadow-2xl backdrop-blur-xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(15,118,110,0.15),transparent_70%)] animate-pulse" />
              
              {metrics.map((m, idx) => (
                <div key={idx} className="p-4 bg-slate-950/80 rounded-xl border border-slate-850 flex items-center justify-between hover:border-teal-500/35 transition duration-200">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="h-5 w-5 text-teal-400" />
                    <span className="text-xs text-slate-450 font-bold">{m.label}</span>
                  </div>
                  <span className="text-sm font-black text-white">{m.value}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* ── Trust Bar Row ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 pt-8 border-t border-slate-900 z-10 w-full">
        <AnimatedSection delay={0.2}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
            {[
              { label: 'Corporate Clients', value: 450, suffix: '+' },
              { label: 'Capital Raised', value: 1.8, prefix: '₹', suffix: 'B+' },
              { label: 'Client Retention', value: 99.4, suffix: '%' },
              { label: 'Advisory Experience', value: 15, suffix: '+ Yrs' }
            ].map((item, idx) => (
              <div key={idx} className="space-y-1">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">{item.label}</span>
                <span className="text-2xl font-black text-teal-400">
                  <CountUp target={item.value} prefix={item.prefix} suffix={item.suffix} decimals={item.value % 1 !== 0 ? 1 : 0} />
                </span>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

/* ────────────────────────────────────────────────────────────────
   2. BENEFITS GRID COMPONENT
   ──────────────────────────────────────────────────────────────── */

interface BenefitsGridProps {
  benefits: string[];
}

const BenefitsGrid: React.FC<BenefitsGridProps> = ({ benefits }) => {
  const getBenefitTitle = (idx: number) => {
    const titles = [
      'Capital Optimization',
      'Prioritized Resource Allocation',
      'Advanced Cash Forecasting',
      'Dynamic Scenario Analysis',
      'Risk Strategy Management',
      'Compliance Guardrail Assurance'
    ];
    return titles[idx] || `Operational Outcome ${idx + 1}`;
  };

  return (
    <section className="py-28 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <AnimatedSection className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Key Outcomes &amp; Benefits</h2>
          <p className="text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
            We formulate models, audits, and compliance grids built to scale enterprise value.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((benefit, idx) => (
            <AnimatedSection key={idx} delay={idx * 0.08} className="h-full">
              <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-2xl flex gap-4 items-start h-full hover:border-teal-500/20 hover:shadow-lg transition-all duration-300 group">
                <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center text-teal-600 border border-slate-200 group-hover:bg-teal-500 group-hover:text-slate-950 transition">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div className="flex-1 space-y-1">
                  <h4 className="text-sm font-bold text-slate-900">{getBenefitTitle(idx)}</h4>
                  <p className="text-xs text-slate-550 leading-relaxed">{benefit}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ────────────────────────────────────────────────────────────────
   3. LIFECYCLE TIMELINE COMPONENT
   ──────────────────────────────────────────────────────────────── */

interface LifecycleTimelineProps {
  process: { step: string; title: string; desc: string }[];
}

const LifecycleTimeline: React.FC<LifecycleTimelineProps> = ({ process }) => {
  return (
    <section className="py-28 bg-slate-50 border-b border-slate-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <AnimatedSection className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Advisory Lifecycle</h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            Our structured onboarding path to secure your operational treasury guidelines.
          </p>
        </AnimatedSection>

        <div className="relative">
          <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-500/50 via-slate-350/30 to-teal-500/50" />

          <div className="space-y-12">
            {process.map((step, idx) => {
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
                      <div className="bg-white p-6 rounded-2xl border border-slate-200/85 hover:border-teal-500/35 hover:shadow-lg transition-all duration-300 space-y-2">
                        <span className="text-[9px] font-bold text-teal-600 tracking-widest uppercase block">Stage {step.step}</span>
                        <h4 className="text-xs font-bold text-slate-900">{step.title}</h4>
                        <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">{step.desc}</p>
                        <div className="flex justify-between items-center text-[10px] text-slate-400 pt-3 border-t border-slate-100 mt-3 font-semibold uppercase">
                          <span>Duration: {idx === 0 ? '1-2 Weeks' : idx === 1 ? '3 Weeks' : 'Continuous'}</span>
                          <span>Deliverable: {idx === 0 ? 'Audit Intake' : 'Execution Plan'}</span>
                        </div>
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
  );
};

/* ────────────────────────────────────────────────────────────────
   4. CASE STUDY COMPONENT
   ──────────────────────────────────────────────────────────────── */

interface CaseStudyProps {
  caseStudies: {
    id: string;
    title: string;
    client: string;
    industry: string;
    challenge: string;
    solution: string;
    result: string;
    stats: { label: string; value: string }[];
  }[];
}

const CaseStudy: React.FC<CaseStudyProps> = ({ caseStudies }) => {
  return (
    <section id="case-studies-anchor" className="py-28 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <AnimatedSection className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center justify-center gap-2">
            <FileText className="h-6 w-6 text-teal-600 animate-pulse" />
            Strategic Case Studies
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            Reconciliation audits and capital restructurings driving enterprise value.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 gap-8">
          {caseStudies.map((cs) => (
            <AnimatedSection key={cs.id} delay={0.1}>
              <div className="bg-slate-950 text-white border border-slate-850 rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 h-40 w-40 bg-teal-500/5 rounded-full blur-2xl" />
                
                {/* Left details */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-teal-500/10 text-teal-400 border border-teal-500/20">
                      {cs.industry}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold">Partner Client: {cs.client}</span>
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-tight">{cs.title}</h3>
                  
                  <div className="space-y-4 text-xs text-slate-350 leading-relaxed border-t border-slate-900 pt-5">
                    <p><strong>The Challenge:</strong> {cs.challenge}</p>
                    <p><strong>The Solution:</strong> {cs.solution}</p>
                    <p><strong>The Result:</strong> {cs.result}</p>
                  </div>

                  <div className="p-4 bg-slate-900/60 border border-slate-850 rounded-2xl text-xs italic text-slate-400 relative">
                    &ldquo;Within six months Myras helped us reduce operating risks while preparing our capitalization runway.&rdquo;
                  </div>
                </div>

                {/* Right metric highlights */}
                <div className="lg:col-span-5 bg-slate-900/80 rounded-2xl p-6 border border-slate-850/80 flex flex-col justify-center gap-8 shadow-xl">
                  <div className="text-center text-[10px] uppercase font-bold text-slate-500 tracking-widest border-b border-slate-805 pb-3">
                    Performance Metrics Locked
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6">
                    {cs.stats.map((s, sIdx) => (
                      <div key={sIdx} className="text-center space-y-1.5">
                        <span className="text-3xl sm:text-4xl font-black text-teal-400 block tracking-tight">{s.value}</span>
                        <span className="text-[10px] uppercase font-bold text-slate-400 block leading-tight">{s.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-805 text-center text-[10px] text-slate-450 uppercase font-semibold">
                    Engagement Period: 5 Months
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ────────────────────────────────────────────────────────────────
   5. SERVICE FAQ COMPONENT (Accordion collapsible)
   ──────────────────────────────────────────────────────────────── */

interface ServiceFAQProps {
  faqs: { question: string; answer: string }[];
  activeFaq: number | null;
  setActiveFaq: (idx: number | null) => void;
}

const ServiceFAQ: React.FC<ServiceFAQProps> = ({ faqs, activeFaq, setActiveFaq }) => {
  return (
    <section className="py-28 bg-white border-b border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <AnimatedSection className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center justify-center gap-2">
            <HelpCircle className="h-6 w-6 text-teal-600" />
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            Direct insights regarding corporate models and pricing parameters.
          </p>
        </AnimatedSection>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <AnimatedSection key={idx} delay={idx * 0.08}>
                <div className={`border rounded-2xl px-6 bg-slate-50/50 hover:bg-slate-50 transition-all duration-300 ${
                  isOpen ? 'border-teal-500/40 bg-slate-50 shadow-xs border-l-4 border-l-teal-505' : 'border-slate-200/80'
                }`}>
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full flex justify-between items-center py-5 text-left text-xs font-bold text-slate-800 hover:text-teal-655 transition cursor-pointer"
                  >
                    <span className="flex-1 uppercase tracking-wider">{faq.question}</span>
                    <ChevronDown className={`h-4 w-4 text-slate-450 transition-transform duration-250 ${
                      isOpen ? 'rotate-180 text-teal-605' : ''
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
                        {faq.answer}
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
  );
};

/* ────────────────────────────────────────────────────────────────
   6. RELATED SERVICES COMPONENT
   ──────────────────────────────────────────────────────────────── */

interface RelatedServicesProps {
  relatedServices: ServiceType[];
}

const RelatedServices: React.FC<RelatedServicesProps> = ({ relatedServices }) => {
  return (
    <section className="py-28 bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <AnimatedSection className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Related Advisory Offerings</h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            Connect multiple statutory processes under one consolidated senior partner team.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {relatedServices.map((s) => (
            <AnimatedSection key={s.id}>
              <Link
                to={`/services/${s.slug}`}
                className="p-6 bg-white border border-slate-200/80 hover:border-teal-500/35 hover:shadow-xl transition rounded-2xl flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 bg-slate-950 text-teal-400 rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition">
                    <IconHelper name={s.icon} className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-900 group-hover:text-teal-650 transition block leading-tight">
                      {s.title}
                    </span>
                    <span className="text-[10px] text-slate-450 mt-1 block max-w-xs truncate">{s.shortDesc}</span>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-teal-650 transition transform group-hover:translate-x-1" />
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ────────────────────────────────────────────────────────────────
   7. SERVICE CTA COMPONENT
   ──────────────────────────────────────────────────────────────── */

interface ServiceCTAProps {
  openBooking: () => void;
  navigate: (path: string) => void;
}

const ServiceCTA: React.FC<ServiceCTAProps> = ({ openBooking, navigate }) => {
  return (
    <section className="py-32 bg-slate-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_110%,rgba(15,118,110,0.22),transparent)]" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        <AnimatedSection>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Ready to Improve Your Financial Strategy?
          </h2>
          <p className="text-base text-slate-400 max-w-xl mx-auto leading-relaxed mt-4">
            Schedule a baseline diagnostic with our senior advisors today.
          </p>
          <div className="pt-6 flex justify-center gap-4">
            <Button
              onClick={openBooking}
              className="bg-teal-500 hover:bg-teal-600 text-slate-950 font-extrabold h-12 px-8 rounded-xl transition duration-200 shadow-lg"
            >
              Book Consultation
            </Button>
            <Button
              onClick={() => navigate('/contact')}
              variant="outline"
              className="border-slate-700 hover:border-teal-500/50 hover:bg-teal-500/5 text-white font-bold h-12 px-8 rounded-xl transition"
            >
              Talk to an Advisor
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

const ROI_CARDS = [
  { title: 'Reduce Operating Costs', desc: 'Identify overhead leakages, vendor overcharges, and cloud infra runrate bloats.', metric: '15-25% typical drop' },
  { title: 'Optimize Cash Flow', desc: 'Refine working capital cycles, cash collection metrics, and payment term pipelines.', metric: '20%+ runway stretch' },
  { title: 'Improve Gross Margins', desc: 'Perform pricing diagnostics, COGS audits, and unit-economic parameter alignments.', metric: '5-12% rise in 6mos' },
  { title: 'Prepare for Fundraising', desc: 'Formulate board-ready institutional financials and scenario-modeled valuations.', metric: 'Series A/B ready' },
  { title: 'Optimize Tax Strategy', desc: 'Leverage R&D tax credits, local subsidiary tax benefits, and cross-border matches.', metric: 'Up to ₹15L saves' },
  { title: 'Strengthen Financial Controls', desc: 'Deploy division budgets, compliance guardrails, and CFO dashboard tracking.', metric: 'Zero leakage guarantee' }
];

/* ────────────────────────────────────────────────────────────────
   MAIN COMPONENT SHELL
   ──────────────────────────────────────────────────────────────── */

export const ServiceDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState('overview');

  const service = SERVICES.find((s) => s.slug === slug);

  React.useEffect(() => {
    const handleScroll = () => {
      const sections = ['overview', 'benefits', 'process', 'case-study', 'roi', 'faqs', 'related-services', 'cta'];
      let current = 'overview';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 220) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [slug]);

  if (!service) {
    return (
      <div className="pt-32 pb-20 text-center min-h-screen bg-slate-50 flex flex-col justify-center items-center">
        <h1 className="text-4xl font-extrabold text-slate-900">Service Not Found</h1>
        <p className="mt-2 text-slate-500">The requested advisory category does not exist.</p>
        <Link to="/services" className="mt-6 text-teal-650 font-bold hover:underline">
          Return to Services Hub
        </Link>
      </div>
    );
  }

  const relatedServicesData = SERVICES.filter((s) => service.relatedServices.includes(s.slug));

  const openBooking = () => {
    navigate(`${window.location.pathname}?book=true`);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const sidebarSections = [
    { id: 'overview', label: 'Overview' },
    { id: 'benefits', label: 'Outcomes' },
    { id: 'process', label: 'Lifecycle' },
    ...(service.caseStudies && service.caseStudies.length > 0 ? [{ id: 'case-study', label: 'Case Studies' }] : []),
    { id: 'roi', label: 'ROI Expectations' },
    ...(service.faqs && service.faqs.length > 0 ? [{ id: 'faqs', label: 'FAQs' }] : []),
    { id: 'related-services', label: 'Related Services' },
    { id: 'cta', label: 'Action Proposal' }
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      <SEOMetadata
        title={`${service.title} - Corporate Advisory Services`}
        description={service.shortDesc}
      />

      {/* Dynamic Service Hero (Overview ID inside) */}
      <div id="overview">
        <ServiceHero
          service={service}
          openBooking={openBooking}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Sticky Left Sidebar Navigation */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-28 space-y-4">
            <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-4">
                Service Workspace
              </span>
              <nav className="space-y-1">
                {sidebarSections.map((sec) => (
                  <button
                    key={sec.id}
                    onClick={() => scrollToSection(sec.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition flex items-center justify-between cursor-pointer ${
                      activeSection === sec.id
                        ? 'bg-teal-500/10 text-teal-700'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <span>{sec.label}</span>
                    {activeSection === sec.id && (
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
                    )}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Right Main Content */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* Outcomes & Benefits */}
            <div id="benefits">
              <BenefitsGrid benefits={service.benefits} />
            </div>

            {/* Advisory Lifecycle */}
            <div id="process">
              <LifecycleTimeline process={service.process} />
            </div>

            {/* Case Studies */}
            {service.caseStudies && service.caseStudies.length > 0 && (
              <div id="case-study">
                <CaseStudy caseStudies={service.caseStudies} />
              </div>
            )}

            {/* ROI Expectations */}
            <div id="roi">
              <section className="py-28 bg-white border border-slate-200/80 rounded-3xl shadow-sm">
                <div className="max-w-4xl mx-auto px-6 lg:px-8 space-y-16">
                  <AnimatedSection className="text-center max-w-2xl mx-auto space-y-4">
                    <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">What Results Can You Expect?</h2>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      Clear financial indicators engineered to protect working capital and optimize profitability.
                    </p>
                  </AnimatedSection>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {ROI_CARDS.map((card: { title: string; desc: string; metric: string }, idx: number) => (
                      <AnimatedSection key={idx} delay={idx * 0.05} className="h-full">
                        <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-2xl flex flex-col justify-between h-full hover:border-teal-500/25 hover:shadow-lg transition-all duration-300">
                          <div className="space-y-2">
                            <h4 className="text-xs font-bold text-slate-900">{card.title}</h4>
                            <p className="text-[11px] text-slate-500 leading-relaxed">{card.desc}</p>
                          </div>
                          <span className="text-[10px] font-bold text-teal-700 bg-teal-500/10 px-2.5 py-1 rounded-lg border border-teal-500/20 mt-4 self-start">
                            {card.metric}
                          </span>
                        </div>
                      </AnimatedSection>
                    ))}
                  </div>
                </div>
              </section>
            </div>

            {/* FAQs */}
            {service.faqs && service.faqs.length > 0 && (
              <div id="faqs">
                <ServiceFAQ
                  faqs={service.faqs}
                  activeFaq={activeFaq}
                  setActiveFaq={setActiveFaq}
                />
              </div>
            )}

            {/* Related Offerings */}
            {relatedServicesData.length > 0 && (
              <div id="related-services">
                <RelatedServices relatedServices={relatedServicesData} />
              </div>
            )}

            {/* CTA Retainer Proposal */}
            <div id="cta">
              <ServiceCTA openBooking={openBooking} navigate={navigate} />
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};
export default ServiceDetail;
