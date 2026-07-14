import React from 'react';
import { SEOMetadata } from '../components/common/SEOMetadata';
import { Shield } from 'lucide-react';

export const Privacy: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <SEOMetadata
        title="Privacy Policy"
        description="Read the privacy guidelines and corporate data protection statements of Myras Consulting."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-6 text-slate-650 text-xs leading-relaxed">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
            <div className="h-10 w-10 bg-teal-50 text-teal-650 rounded-xl flex items-center justify-center">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Privacy Policy</h1>
              <p className="text-[10px] text-slate-450 mt-0.5">Last updated: July 14, 2026</p>
            </div>
          </div>

          <p>
            At Myras Consulting, we hold the privacy of our corporate clients, stakeholders, and visitors in the highest regard. This policy details how we collect, process, secure, and store your data when utilizing our services and visiting our website.
          </p>

          <h2 className="text-sm font-bold text-slate-900 pt-2">1. Information Collection</h2>
          <p>
            We collect information provided directly by clients during discovery calls, form submissions, and portal registration. This includes full name, company name, corporate email address, contact numbers, and any financial ledgers or accounting details transmitted.
          </p>

          <h2 className="text-sm font-bold text-slate-900 pt-2">2. Processing Objectives</h2>
          <p>
            Client details are processed exclusively to perform our advisory obligations: building financial models, organizing IPO filings, managing bookkeeping ledgers, coordinating tax calculations, and addressing client contact requests. We never license or sell client records to advertising syndicates.
          </p>

          <h2 className="text-sm font-bold text-slate-900 pt-2">3. Security Frameworks</h2>
          <p>
            Our portals and file directories leverage AES-256 bit encryption protocols. Multi-factor authentication is enforced across all accounting configurations, safeguarding corporate ledger histories from unauthorized extraction.
          </p>

          <h2 className="text-sm font-bold text-slate-900 pt-2">4. Disclosures & Legal Auditing</h2>
          <p>
            Data disclosures occur only with explicit client consent or when legally compelled under regulatory frameworks (such as state audits or tax authority directives).
          </p>
        </div>
      </div>
    </div>
  );
};
