import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SEOMetadata } from '../components/common/SEOMetadata';
import { SERVICES } from '../constants';
import { IconHelper } from '../components/common/IconHelper';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '@/components/ui/button';
import { Briefcase, ArrowRight } from 'lucide-react';

export const ServicesHub: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <SEOMetadata
        title="Corporate Services & Growth Advisory Suite"
        description="Explore our full corporate advisory offerings: Virtual CFO retainer plans, IPO preparation, corporate tax compliance audits, and accounting solutions."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/10 text-teal-700 border border-teal-500/20 mb-3">
            <Briefcase className="h-3.5 w-3.5" />
            Core Capabilities
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            Our Corporate Advisory Services
          </h1>
          <p className="mt-4 text-base text-slate-500">
            We deliver strategic institutional financial oversight. Explore our structured packages engineered to de-risk filings and maximize equity valuation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((s) => (
            <Card
              key={s.id}
              className="border-slate-200/80 hover:border-teal-500/35 hover:shadow-xl transition-all duration-300 group flex flex-col justify-between overflow-hidden bg-white"
            >
              <CardContent className="p-6 flex flex-col justify-between h-full space-y-6">
                <div className="space-y-4">
                  <div className="h-10 w-10 bg-slate-900 text-teal-400 rounded-lg flex items-center justify-center group-hover:bg-teal-500 group-hover:text-white transition shadow">
                    <IconHelper name={s.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 tracking-tight group-hover:text-teal-600 transition">
                    {s.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                    {s.shortDesc}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={`/services/${s.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 hover:text-teal-650 transition group/link"
                  >
                    Explore Service Details
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover/link:translate-x-0.5" />
                  </Link>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest bg-slate-50 border border-slate-100 px-2 py-0.5 rounded">
                    Advisory
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Global Assurance Block */}
        <div className="mt-20 bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(15,118,110,0.18),rgba(255,255,255,0))]" />
          <div className="relative z-10 max-w-2xl">
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight">Need a dedicated Virtual CFO configuration?</h3>
            <p className="text-slate-400 text-xs mt-3 leading-relaxed">
              We design continuous retainers covering board reporting, liquidity planning, fundraising prep, and executive advisory syncs. Let&apos;s build a structure that fits your scale.
            </p>
          </div>
          <Button
            onClick={() => navigate('/?book=true')}
            className="relative z-10 bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold px-8 py-3.5 rounded-xl border-none shadow-xl hover:shadow-teal-500/20 transition duration-200"
          >
            Schedule Advisory Briefing
          </Button>
        </div>
      </div>
    </div>
  );
};
