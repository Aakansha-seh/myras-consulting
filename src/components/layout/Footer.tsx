import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    console.log('Newsletter signup:', email);
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900/40 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Newsletter Section - Full-Width Highlighted Row Above Columns */}
        <div className="mb-16 p-8 rounded-2xl bg-gradient-to-r from-slate-900/60 via-slate-900/40 to-slate-800/10 border border-slate-800/80 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.03)] relative overflow-hidden">
          <div className="absolute top-0 right-0 h-32 w-32 bg-teal-500/5 rounded-full blur-2xl" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-xl text-center lg:text-left space-y-2">
              <h3 className="text-lg font-bold text-white tracking-tight">Subscribe to our Advisory Newsletter</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Weekly strategic reports, regulatory tax alerts, and macro economic analysis delivered straight to your inbox.
              </p>
            </div>
            <div className="w-full lg:w-auto shrink-0 min-w-[320px]">
              {subscribed ? (
                <div className="p-3.5 bg-teal-500/10 border border-teal-500/30 rounded-xl text-teal-400 text-sm font-semibold text-center animate-in fade-in duration-300">
                  Subscription successful! Welcome to Myras Advisory.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2 w-full">
                  <Input
                    type="email"
                    placeholder="Enter corporate email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-slate-950/80 border-slate-800 text-sm placeholder-slate-500 text-white h-11 px-4 rounded-xl focus-visible:ring-1 focus-visible:ring-teal-500 w-full"
                    required
                  />
                  <Button
                    type="submit"
                    className="bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold h-11 px-5 rounded-xl transition hover:scale-[1.03] active:scale-[0.97]"
                  >
                    <span className="hidden sm:inline mr-1">Subscribe</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Main Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand block */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="h-9 w-9 bg-teal-500 rounded-lg flex items-center justify-center font-bold text-white text-lg tracking-wider group-hover:bg-teal-600 transition shadow-inner">
                M
              </div>
              <span className="text-xl font-bold tracking-tight text-white group-hover:text-slate-200 transition">
                Myras<span className="text-teal-400 font-medium">Consulting</span>
              </span>
            </Link>
            <p className="text-xs leading-[1.7] text-slate-400 max-w-sm">
              Myras Consulting is a premier financial and corporate growth advisory firm. We act as long-term strategic co-pilots for startups, SMEs, and growing enterprises globally.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-lg bg-slate-900/80 hover:bg-teal-500 hover:text-slate-955 flex items-center justify-center transition-all duration-200 hover:scale-110 hover:-translate-y-0.5 text-slate-400"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4.5 w-4.5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-lg bg-slate-900/80 hover:bg-teal-500 hover:text-slate-955 flex items-center justify-center transition-all duration-200 hover:scale-110 hover:-translate-y-0.5 text-slate-400"
                aria-label="Twitter"
              >
                <Twitter className="h-4.5 w-4.5" />
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-[11px] text-slate-500 pt-2">
              <ShieldCheck className="h-4 w-4 text-teal-400 shrink-0" />
              <span>SOC2 Certified Operations • ADA WCAG 2.2 Compliant</span>
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-5">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <span className="h-1 w-1 bg-teal-400 rounded-full" />
              Company
            </h4>
            <ul className="space-y-3 text-xs">
              <li>
                <Link to="/about" className="hover:text-teal-400 transition relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 hover:after:w-full after:bg-teal-400 after:transition-all after:duration-300 pb-0.5">About Our Firm</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-teal-400 transition relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 hover:after:w-full after:bg-teal-400 after:transition-all after:duration-300 pb-0.5">Services Hub</Link>
              </li>
              <li>
                <Link to="/industries" className="hover:text-teal-400 transition relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 hover:after:w-full after:bg-teal-400 after:transition-all after:duration-300 pb-0.5">Industries We Serve</Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-teal-400 transition relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 hover:after:w-full after:bg-teal-400 after:transition-all after:duration-300 pb-0.5">Insights & Blog</Link>
              </li>
              <li>
                <Link to="/calculators" className="hover:text-teal-400 transition relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 hover:after:w-full after:bg-teal-400 after:transition-all after:duration-300 pb-0.5">Financial Calculators</Link>
              </li>
            </ul>
          </div>

          {/* Contact coordinates */}
          <div className="space-y-5">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <span className="h-1 w-1 bg-teal-400 rounded-full" />
              Contact Us
            </h4>
            <ul className="space-y-4 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4.5 w-4.5 text-teal-400 shrink-0 mt-0.5" />
                <span>
                  <strong>HQ India:</strong> 4th Floor, Sector 3, HSR Layout, Bengaluru, KA 560102
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4.5 w-4.5 text-teal-400 shrink-0 mt-0.5" />
                <span>
                  <strong>US Office:</strong> 1209 North Orange St, Wilmington, DE 19801
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4.5 w-4.5 text-teal-400 shrink-0" />
                <span>+91 80 4910 2030</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4.5 w-4.5 text-teal-400 shrink-0" />
                <span>partner@myrasconsulting.com</span>
              </li>
            </ul>
          </div>

          {/* Core Values short block */}
          <div className="space-y-5">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <span className="h-1 w-1 bg-teal-400 rounded-full" />
              Our Standard
            </h4>
            <p className="text-xs text-slate-400 leading-[1.7]">
              Adhering strictly to Indian GAAP, Ind AS, US GAAP, and SEC compliance regulations. Built to secure your capitalization tables.
            </p>
          </div>
        </div>

        {/* Gradient Divider */}
        <div className="mt-16 mb-8 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />

        {/* Bottom footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} Myras Consulting Private Limited. All rights reserved.</p>
          <p className="text-slate-600 hidden md:inline">Built with precision in Bengaluru & Wilmington</p>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-slate-350 transition relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 hover:after:w-full after:bg-slate-500 after:transition-all after:duration-300 pb-0.5">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-slate-350 transition relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 hover:after:w-full after:bg-slate-500 after:transition-all after:duration-300 pb-0.5">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
