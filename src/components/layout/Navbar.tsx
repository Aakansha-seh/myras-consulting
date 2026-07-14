import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSearch } from '../../context/SearchContext';
import { SERVICES, INDUSTRIES } from '../../constants';
import { IconHelper } from '../common/IconHelper';
import { Search, Menu, X, ChevronDown, Calendar, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';

const SERVICES_CATEGORIES = [
  {
    title: 'Corporate Finance',
    description: 'Bespoke strategic planning, listings, and valuations',
    services: [
      { slug: 'financial-consulting', title: 'Financial Consulting', icon: 'TrendingUp', desc: 'Overhead audits & ledger planning' },
      { slug: 'virtual-cfo', title: 'Virtual CFO Services', icon: 'Users', desc: 'Ongoing strategic financial leadership' },
      { slug: 'ipo-advisory', title: 'IPO Advisory', icon: 'BarChart3', desc: 'Listing prospectus & compliance checks' }
    ]
  },
  {
    title: 'Compliance & Assurance',
    description: 'Corporate filings, statutory audits, and ledgers',
    services: [
      { slug: 'tax-compliance', title: 'Tax & Compliance', icon: 'ShieldCheck', desc: 'R&D credits & international setups' },
      { slug: 'audit-assurance', title: 'Audit & Assurance', icon: 'CheckSquare', desc: 'Independent statutory audits' },
      { slug: 'accounting-bookkeeping', title: 'Accounting & Bookkeeping', icon: 'BookOpen', desc: 'Precise cloud general ledgers' }
    ]
  },
  {
    title: 'Entity Growth',
    description: 'LLC registrations and fundraising data rooms',
    services: [
      { slug: 'fundraising-advisory', title: 'Fundraising & Strategy', icon: 'Award', desc: 'Pitch decks & dilution calculations' },
      { slug: 'business-registration', title: 'Business Registration', icon: 'Briefcase', desc: 'LLC / Pvt Ltd setup' }
    ]
  }
];

export const Navbar: React.FC = () => {
  const { setIsOpen: setSearchOpen } = useSearch();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'services' | 'industries' | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // Refs for hover intent on mega menu
  const servicesTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const industriesTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close dropdowns & mobile menu on navigation
  useEffect(() => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Track scrolling to apply shadow / style changes
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mega menu on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveDropdown(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const openBooking = () => {
    navigate(`${location.pathname}?book=true`);
  };

  // Hover-intent handlers to prevent flicker between trigger and panel
  const handleServicesEnter = useCallback(() => {
    if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
    setActiveDropdown('services');
  }, []);

  const handleServicesLeave = useCallback(() => {
    servicesTimeoutRef.current = setTimeout(() => setActiveDropdown(null), 120);
  }, []);

  const handleIndustriesEnter = useCallback(() => {
    if (industriesTimeoutRef.current) clearTimeout(industriesTimeoutRef.current);
    setActiveDropdown('industries');
  }, []);

  const handleIndustriesLeave = useCallback(() => {
    industriesTimeoutRef.current = setTimeout(() => setActiveDropdown(null), 120);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-900/80 border-b border-slate-800 shadow-lg backdrop-blur-xl py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="h-9 w-9 bg-teal-500 rounded-lg flex items-center justify-center font-bold text-white text-lg tracking-wider group-hover:bg-teal-600 transition shadow-inner">
              M
            </div>
            <span className="text-xl font-bold tracking-tight text-white group-hover:text-slate-200 transition">
              Myras<span className="text-teal-400 font-medium">Consulting</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">

            {/* Services Dropdown Trigger */}
            <div
              onMouseEnter={handleServicesEnter}
              onMouseLeave={handleServicesLeave}
            >
              <button
                className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-semibold transition relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:h-0.5 after:bg-teal-400 after:rounded-full after:transition-all after:duration-300 ${
                  location.pathname.startsWith('/services')
                    ? 'text-teal-400 after:w-4'
                    : 'text-slate-300 hover:text-white after:w-0 hover:after:w-4'
                }`}
                aria-expanded={activeDropdown === 'services'}
                aria-haspopup="true"
              >
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    activeDropdown === 'services' ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {/* Industries Dropdown Trigger */}
            <div
              onMouseEnter={handleIndustriesEnter}
              onMouseLeave={handleIndustriesLeave}
            >
              <button
                className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-semibold transition relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:h-0.5 after:bg-teal-400 after:rounded-full after:transition-all after:duration-300 ${
                  location.pathname.startsWith('/industries')
                    ? 'text-teal-400 after:w-4'
                    : 'text-slate-300 hover:text-white after:w-0 hover:after:w-4'
                }`}
                aria-expanded={activeDropdown === 'industries'}
                aria-haspopup="true"
              >
                Industries
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    activeDropdown === 'industries' ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            <Link
              to="/about"
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:h-0.5 after:bg-teal-400 after:rounded-full after:transition-all after:duration-300 ${
                location.pathname === '/about'
                  ? 'text-teal-400 after:w-4'
                  : 'text-slate-300 hover:text-white after:w-0 hover:after:w-4'
              }`}
            >
              About
            </Link>

            <Link
              to="/resources"
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:h-0.5 after:bg-teal-400 after:rounded-full after:transition-all after:duration-300 ${
                location.pathname === '/resources'
                  ? 'text-teal-400 after:w-4'
                  : 'text-slate-300 hover:text-white after:w-0 hover:after:w-4'
              }`}
            >
              Resources
            </Link>

            <Link
              to="/calculators"
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:h-0.5 after:bg-teal-400 after:rounded-full after:transition-all after:duration-300 ${
                location.pathname === '/calculators'
                  ? 'text-teal-400 after:w-4'
                  : 'text-slate-300 hover:text-white after:w-0 hover:after:w-4'
              }`}
            >
              Calculators
            </Link>

            <Link
              to="/portal"
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:h-0.5 after:bg-teal-400 after:rounded-full after:transition-all after:duration-300 ${
                location.pathname === '/portal'
                  ? 'text-teal-400 after:w-4'
                  : 'text-slate-300 hover:text-white after:w-0 hover:after:w-4'
              }`}
            >
              Portal
            </Link>

            <Link
              to="/contact"
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:h-0.5 after:bg-teal-400 after:rounded-full after:transition-all after:duration-300 ${
                location.pathname === '/contact'
                  ? 'text-teal-400 after:w-4'
                  : 'text-slate-300 hover:text-white after:w-0 hover:after:w-4'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Action Menu */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Search Input Bar Trigger */}
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 hover:border-slate-600 transition text-slate-400 text-xs w-44"
            >
              <Search className="h-4 w-4" />
              <span>Search site...</span>
              <kbd className="ml-auto font-mono text-[9px] px-1.5 py-0.5 rounded border border-slate-600 bg-slate-700">
                &ldquo;K
              </kbd>
            </button>

            {/* CTA Button */}
            <Button
              onClick={openBooking}
              className="bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold px-5 py-2 rounded-lg shadow-lg hover:shadow-teal-500/20 transition hover:scale-[1.03] active:scale-[0.97] gap-2 border-none h-10"
            >
              <Calendar className="h-4 w-4" />
              Book Consultation
            </Button>
          </div>

          {/* Mobile Menu Actions */}
          <div className="lg:hidden flex items-center gap-3">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800/60 border border-slate-700/50"
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800/60 border border-slate-700/50"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────────
          SERVICES MEGA MENU — Positioned relative to the full header,
          overlays page content via z-index, centered in the container
         ───────────────────────────────────────────────────────────────────── */}
      <div
        className="hidden lg:block"
        onMouseEnter={handleServicesEnter}
        onMouseLeave={handleServicesLeave}
      >
        <div
          className={`absolute left-0 right-0 flex justify-center transition-all duration-[180ms] ease-out ${
            activeDropdown === 'services'
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 -translate-y-2 pointer-events-none'
          }`}
          style={{ top: '100%', paddingTop: '8px' }}
        >
          <div
            className="
              w-[min(95vw,1280px)] min-w-0
              bg-slate-950/[0.97] backdrop-blur-2xl
              border border-slate-800/80
              shadow-[0_25px_60px_-12px_rgba(0,0,0,0.6)]
              rounded-2xl
              overflow-hidden
              box-border
            "
          >
            {/* Inner content with proper padding */}
            <div
              className="
                grid gap-10 p-8
                grid-cols-1
                xl:grid-cols-[1fr_340px]
                lg:grid-cols-[1fr_300px]
              "
            >
              {/* ── Left: Service Categories (3-column layout) ── */}
              <div>
                <div className="grid grid-cols-3 gap-6">
                  {SERVICES_CATEGORIES.map((cat, catIdx) => (
                    <div key={catIdx} className="space-y-4">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-teal-400 block border-b border-slate-800 pb-2">
                          {cat.title}
                        </span>
                        <p className="text-[9px] text-slate-400 mt-1 leading-relaxed">
                          {cat.description}
                        </p>
                      </div>

                      <div className="space-y-1">
                        {cat.services.map((s) => (
                          <Link
                            key={s.slug}
                            to={`/services/${s.slug}`}
                            className="
                              flex items-start gap-2.5 p-2 rounded-xl
                              border border-transparent
                              hover:bg-slate-900/60 hover:border-slate-850
                              transition-all duration-200 group
                            "
                          >
                            <div className="h-8 w-8 bg-slate-900 text-teal-400 rounded-lg flex items-center justify-center group-hover:bg-teal-500 group-hover:text-slate-950 transition shrink-0 border border-slate-800">
                              <IconHelper name={s.icon} className="h-4 w-4" />
                            </div>
                            <div className="min-w-0 pt-0.5">
                              <span className="text-[11px] font-bold text-white group-hover:text-teal-400 transition-colors block leading-tight">
                                {s.title}
                              </span>
                              <span className="text-[9px] text-slate-400 block mt-0.5 truncate leading-tight">
                                {s.desc}
                              </span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom link row */}
                <div className="mt-5 pt-4 border-t border-slate-800/60 flex items-center justify-between">
                  <Link
                    to="/services"
                    className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-teal-400 transition-colors duration-200 group"
                  >
                    View all services
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to="/calculators"
                    className="text-xs font-medium text-slate-500 hover:text-slate-300 transition-colors duration-200"
                  >
                    Financial Calculators →
                  </Link>
                </div>
              </div>

              {/* ── Right: Featured Card ── */}
              <div
                className="
                  bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-slate-800/30
                  rounded-xl p-6
                  border border-slate-700/40
                  ring-1 ring-teal-500/[0.08]
                  shadow-[inset_0_1px_0_0_rgba(255,255,255,0.03)]
                  flex flex-col justify-between
                  min-h-0
                "
              >
                <div>
                  <div className="inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.15em] bg-teal-500/15 text-teal-400 border border-teal-500/25">
                    Executive Suite
                  </div>
                  <h4 className="text-base font-bold text-white mt-4 leading-snug">
                    Virtual CFO &amp; Strategy
                  </h4>
                  <p className="text-[13px] text-slate-400 mt-2.5 leading-relaxed">
                    Scale with direct access to elite strategic financial guidance — without corporate overhead.
                  </p>

                  {/* Micro stats */}
                  <div className="grid grid-cols-2 gap-3 mt-5">
                    <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/30">
                      <div className="text-lg font-bold text-teal-400">450+</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">Clients served</div>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/30">
                      <div className="text-lg font-bold text-teal-400">99.4%</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">Retention rate</div>
                    </div>
                  </div>
                </div>

                <Link
                  to="/services/virtual-cfo"
                  className="
                    mt-6 flex items-center justify-center gap-2
                    w-full px-4 py-2.5
                    bg-teal-500/10 hover:bg-teal-500/20
                    text-teal-400 hover:text-teal-300
                    border border-teal-500/25 hover:border-teal-500/40
                    rounded-lg
                    text-xs font-bold
                    transition-all duration-200
                    group
                  "
                >
                  Explore Virtual CFO
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────────
          INDUSTRIES DROPDOWN — Standard dropdown panel
         ───────────────────────────────────────────────────────────────────── */}
      <div
        className="hidden lg:block"
        onMouseEnter={handleIndustriesEnter}
        onMouseLeave={handleIndustriesLeave}
      >
        <div
          className={`absolute left-0 right-0 flex justify-center transition-all duration-[180ms] ease-out ${
            activeDropdown === 'industries'
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 -translate-y-2 pointer-events-none'
          }`}
          style={{ top: '100%', paddingTop: '8px' }}
        >
          <div className="w-80 bg-slate-950/[0.97] backdrop-blur-2xl border border-slate-800/80 shadow-[0_25px_60px_-12px_rgba(0,0,0,0.6)] rounded-2xl p-4 space-y-1">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.name}
                to="/industries"
                className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-900/70 border border-transparent hover:border-slate-700/60 transition-all duration-200 group"
              >
                <div className="h-8 w-8 bg-slate-800/80 text-teal-400 rounded-lg flex items-center justify-center group-hover:bg-teal-500 group-hover:text-white transition-all duration-200 shrink-0 ring-1 ring-slate-700/50 group-hover:ring-teal-500/30">
                  <IconHelper name={ind.icon} className="h-4 w-4" />
                </div>
                <div className="text-xs font-bold text-white group-hover:text-teal-400 transition-colors duration-200">
                  {ind.name}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────────
          MOBILE DRAWER MENU
         ───────────────────────────────────────────────────────────────────── */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[60px] z-30 bg-slate-950 border-t border-slate-900 px-4 py-6 overflow-y-auto space-y-6 animate-in slide-in-from-right duration-250">
          <div className="flex flex-col gap-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-900 pb-1">
              Main Menu
            </div>
            <Link to="/" className="text-base font-bold text-white hover:text-teal-400 py-1.5">
              Home
            </Link>
            <Link to="/about" className="text-base font-bold text-white hover:text-teal-400 py-1.5">
              About
            </Link>
            <Link to="/services" className="text-base font-bold text-white hover:text-teal-400 py-1.5">
              Services Hub
            </Link>
            <Link to="/industries" className="text-base font-bold text-white hover:text-teal-400 py-1.5">
              Industries
            </Link>
            <Link to="/resources" className="text-base font-bold text-white hover:text-teal-400 py-1.5">
              Resources &amp; Blog
            </Link>
            <Link to="/calculators" className="text-base font-bold text-white hover:text-teal-400 py-1.5">
              Financial Calculators
            </Link>
            <Link to="/portal" className="text-base font-bold text-white hover:text-teal-400 py-1.5">
              Client Portal
            </Link>
            <Link to="/contact" className="text-base font-bold text-white hover:text-teal-400 py-1.5">
              Contact
            </Link>
          </div>

          {/* Mobile: Services grid */}
          <div className="flex flex-col gap-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-900 pb-1">
              Our Advisory Offerings
            </div>
            <div className="grid grid-cols-1 gap-2">
              {SERVICES.map((s) => (
                <Link
                  key={s.id}
                  to={`/services/${s.slug}`}
                  className="flex items-center gap-3 p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white hover:border-slate-700 transition-all duration-200"
                >
                  <div className="h-8 w-8 shrink-0 bg-slate-800 text-teal-400 rounded-lg flex items-center justify-center">
                    <IconHelper name={s.icon} className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-white text-[13px]">{s.title}</div>
                    <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{s.shortDesc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile: Featured CTA */}
          <div className="bg-slate-900/60 rounded-xl p-5 border border-slate-800">
            <div className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-widest bg-teal-500/20 text-teal-400 border border-teal-500/30">
              Featured
            </div>
            <h4 className="text-sm font-bold text-white mt-3">Virtual CFO &amp; Strategy</h4>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
              Scale with elite strategic financial guidance without corporate overhead.
            </p>
            <Link
              to="/services/virtual-cfo"
              className="mt-4 flex items-center gap-1.5 text-xs font-bold text-teal-400 hover:text-teal-300"
            >
              Learn more
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="pt-4 border-t border-slate-900">
            <Button
              onClick={() => {
                setMobileMenuOpen(false);
                openBooking();
              }}
              className="w-full bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold py-3 rounded-xl shadow-lg flex items-center justify-center gap-2 border-none"
            >
              <Calendar className="h-5 w-5" />
              Book Discovery Session
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
