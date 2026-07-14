import React from 'react';
import { SEOMetadata } from '../components/common/SEOMetadata';
import { FileText } from 'lucide-react';

export const Terms: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <SEOMetadata
        title="Terms & Conditions"
        description="Review the terms of service and corporate engagement conditions of Myras Consulting."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-6 text-slate-650 text-xs leading-relaxed">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
            <div className="h-10 w-10 bg-teal-50 text-teal-650 rounded-xl flex items-center justify-center">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Terms & Conditions</h1>
              <p className="text-[10px] text-slate-455 mt-0.5">Last updated: July 14, 2026</p>
            </div>
          </div>

          <p>
            By accessing our portals, utilizing our calculator engines, or engaging our advisory team, you agree to comply with the following corporate terms of service.
          </p>

          <h2 className="text-sm font-bold text-slate-900 pt-2">1. Advisory Disclaimer</h2>
          <p>
            Calculators and articles provided on our public website are tools for estimation and education. While we construct our mathematical formulas to match tax codes and standard interest calculations, they do not constitute formal binding financial audits or investment recommendations.
          </p>

          <h2 className="text-sm font-bold text-slate-900 pt-2">2. Portal Licensing</h2>
          <p>
            Portal accounts are licensed exclusively to authorized corporate representatives. Users are responsible for maintaining credentials and safeguarding uploaded documents. Any unauthorized access must be reported immediately.
          </p>

          <h2 className="text-sm font-bold text-slate-900 pt-2">3. Retainer & Payment Parameters</h2>
          <p>
            Engagement details, billing rates, retainer terms, and audit schedules are governed by dedicated corporate contracts signed directly between the client entity and Myras Consulting.
          </p>

          <h2 className="text-sm font-bold text-slate-900 pt-2">4. Applicable Jurisdiction</h2>
          <p>
            These terms are governed by the laws of India (for domestic operations) and the State of Delaware (for US operations) depending on the contract vehicle chosen during client setup.
          </p>
        </div>
      </div>
    </div>
  );
};
