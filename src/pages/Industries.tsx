import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SEOMetadata } from '../components/common/SEOMetadata';
import { INDUSTRIES } from '../constants';
import { IconHelper } from '../components/common/IconHelper';
import { Button } from '@/components/ui/button';
import { Building, ShieldCheck } from 'lucide-react';

export const Industries: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <SEOMetadata
        title="Industries & Sectors Driven"
        description="We serve technology startups, healthcare, retail, manufacturing, professional services, real estate, and hospitality sectors with customized tax and CFO advisory."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/10 text-teal-700 border border-teal-500/20 mb-3">
            <Building className="h-3.5 w-3.5" />
            Vertical Expertise
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            Sectors We Drive
          </h1>
          <p className="mt-4 text-base text-slate-500">
            Different business models demand unique accounting logic and tax treatment. We build customized workflows that suit your vertical rules.
          </p>
        </div>

        {/* Industry Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INDUSTRIES.map((ind) => (
            <div
              key={ind.name}
              className="bg-white border border-slate-200/85 hover:border-teal-500/35 hover:shadow-xl transition-all duration-300 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="h-10 w-10 bg-slate-900 text-teal-400 rounded-lg flex items-center justify-center shadow">
                  <IconHelper name={ind.icon} className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-950">{ind.name}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{ind.desc}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-teal-700">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="h-4 w-4" />
                  Tailored Models Available
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Consultation Callout */}
        <div className="mt-20 text-center bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(15,118,110,0.18),rgba(255,255,255,0))]" />
          <h3 className="text-xl sm:text-2xl font-bold relative z-10">Don&apos;t see your industry listed?</h3>
          <p className="text-slate-400 text-xs mt-3 max-w-lg mx-auto relative z-10 leading-relaxed">
            Our advisory partners advise on custom joint-ventures, cross-border holding grids, and complex asset structures. Let&apos;s evaluate your needs.
          </p>
          <Button
            onClick={() => navigate('/?book=true')}
            className="mt-6 relative z-10 bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold px-8 py-3 rounded-lg border-none shadow-xl hover:shadow-teal-500/20 transition"
          >
            Request Custom Consultation
          </Button>
        </div>
      </div>
    </div>
  );
};
