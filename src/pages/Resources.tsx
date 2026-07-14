import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SEOMetadata } from '../components/common/SEOMetadata';
import { BLOGS } from '../constants';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AnimatedSection } from '../components/common/AnimatedSection';
import { CountUp } from '../components/common/CountUp';
import {
  ArrowRight, Search, Clock, Bookmark, ChevronDown, Percent,
  TrendingUp, Landmark, Flame, FileSpreadsheet, Briefcase, Network, Landmark as ComplianceIcon, Coins, Mail
} from 'lucide-react';

/* ─────────────────────── Local Extended Mock Data ─────────────────────── */

// Expanded mockup list to fill out different sections of the Knowledge Center
const EXTENDED_BLOGS = [
  ...BLOGS,
  {
    id: 'blog-4',
    title: 'Pre-IPO Readiness: Resolving Key Balance Sheet Discrepancies',
    slug: 'pre-ipo-balance-sheet-readiness',
    summary: 'A strategic blueprint detailing how pre-listing companies audit historical transactions and establish US GAAP/Ind AS compliance frameworks.',
    category: 'IPO',
    author: 'Rajiv Mehta, Managing Partner',
    date: 'May 12, 2026',
    readTime: '9 min read',
    image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=600&auto=format&fit=crop',
    trending: true,
    editorPick: true,
    views: '1.2k'
  },
  {
    id: 'blog-5',
    title: 'Delaware Flip Structuring for Cross-Border Tech Startups',
    slug: 'delaware-flip-structuring-cross-border',
    summary: 'Analyze the tax implications, equity valuation flips, and shareholder compliance actions required to flip an Indian entity into a Delaware parent.',
    category: 'Corporate Structuring',
    author: 'Meera Iyer, Tax Principal',
    date: 'April 28, 2026',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop',
    trending: true,
    editorPick: false,
    views: '980'
  },
  {
    id: 'blog-6',
    title: 'Valuation Methodologies: Discounted Cash Flow vs. Multiple Methods',
    slug: 'valuation-methodologies-dcf-vs-multiples',
    summary: 'A deep economic guide on applying DCF cash flows alongside EBITDA multiple models to secure defensible business valuations during fundraising.',
    category: 'Business Valuation',
    author: 'Sunil Sen, Senior Partner',
    date: 'March 14, 2026',
    readTime: '11 min read',
    image: 'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?q=80&w=600&auto=format&fit=crop',
    trending: false,
    editorPick: true,
    views: '840'
  }
];

const TOPICS = [
  { name: 'Fundraising', icon: Coins, count: 12, color: 'text-teal-400 bg-teal-500/10' },
  { name: 'IPO Advisory', icon: Landmark, count: 8, color: 'text-blue-400 bg-blue-500/10' },
  { name: 'Tax Strategy', icon: Percent, count: 15, color: 'text-purple-400 bg-purple-500/10' },
  { name: 'Compliance', icon: ComplianceIcon, count: 20, color: 'text-orange-400 bg-orange-500/10' },
  { name: 'Virtual CFO', icon: Briefcase, count: 18, color: 'text-emerald-400 bg-emerald-500/10' },
  { name: 'Startup Finance', icon: TrendingUp, count: 14, color: 'text-sky-400 bg-sky-500/10' },
  { name: 'Business Valuation', icon: FileSpreadsheet, count: 9, color: 'text-pink-400 bg-pink-500/10' },
  { name: 'Corporate Structuring', icon: Network, count: 11, color: 'text-indigo-400 bg-indigo-500/10' }
];

/* ─────────────────────── Component ─────────────────────── */

export const Resources: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'latest' | 'popular'>('latest');

  // Categories computed dynamically
  const categories = useMemo(() => {
    const raw = EXTENDED_BLOGS.map(b => b.category);
    return ['All', ...Array.from(new Set(raw))];
  }, []);

  // Filter and sort blogs
  const filteredBlogs = useMemo(() => {
    return EXTENDED_BLOGS.filter(b => {
      const matchesCategory = selectedCategory === 'All' || b.category === selectedCategory;
      const matchesSearch = b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            b.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            b.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'popular') {
        // Mock views sorting
        const vA = parseInt((a as any).views || '0');
        const vB = parseInt((b as any).views || '0');
        return vB - vA;
      }
      // Date sort
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  }, [selectedCategory, searchQuery, sortBy]);

  // Featured article (first one)
  const featuredArticle = useMemo(() => EXTENDED_BLOGS[0], []);

  // Trending articles (blogs 4 and 5)
  const trendingArticles = useMemo(() => {
    return EXTENDED_BLOGS.filter(b => (b as any).trending);
  }, []);

  return (
    <div className="overflow-hidden bg-slate-50">
      <SEOMetadata
        title="Executive Corporate Advisory Knowledge Center"
        description="Access strategic guides, research papers, tax compliance alerts, and IPO planning resources from the advisors at Myras Consulting."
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

        {/* Floating graphics */}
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
              <Bookmark className="h-3.5 w-3.5" />
              Corporate Intelligence
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1} duration={0.6}>
            <h1 className="text-5xl sm:text-6xl lg:text-6xl font-black tracking-tight leading-[1.08] text-white max-w-4xl mx-auto">
              Myras Consulting{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">
                Knowledge Center
              </span>
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.2} duration={0.6}>
            <p className="text-base sm:text-lg text-slate-400 leading-[1.8] max-w-3xl mx-auto">
              Strategic financial guidelines, venture financing dockets, cross-border subsidies, and tax restructuring insights written by experienced advisors trusted by 450+ growing businesses.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          FEATURED INSIGHT ROW (Large featured layout + trending sidebar)
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white border-b border-slate-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <AnimatedSection className="mb-8 flex items-center gap-2">
            <Flame className="h-5 w-5 text-orange-500 animate-pulse" />
            <h2 className="text-lg font-black text-slate-900 uppercase tracking-wider">Featured Intelligence</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Column: Large Editorial Featured Layout */}
            <div className="lg:col-span-8">
              <AnimatedSection direction="left" delay={0.1} className="h-full">
                <Link to="/resources" className="block group h-full">
                  <div className="h-full flex flex-col justify-between space-y-6">
                    <div className="overflow-hidden rounded-2xl h-80 relative shadow-md">
                      <img
                        src={featuredArticle.image}
                        alt={featuredArticle.title}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-bold text-teal-700 bg-teal-500/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
                          {featuredArticle.category}
                        </span>
                        <span className="flex items-center gap-1 text-[10px] text-slate-400 font-semibold">
                          <Clock className="h-3 w-3" />
                          {featuredArticle.readTime}
                        </span>
                      </div>
                      <h3 className="text-2xl font-black text-slate-900 leading-snug group-hover:text-teal-600 transition-colors">
                        {featuredArticle.title}
                      </h3>
                      <p className="text-sm text-slate-500 leading-relaxed max-w-2xl">
                        {featuredArticle.summary}
                      </p>
                    </div>

                    <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-full bg-slate-950 text-white flex items-center justify-center font-bold text-xs">
                          {featuredArticle.author.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </div>
                        <div>
                          <span className="text-xs font-bold text-slate-800 block leading-tight">{featuredArticle.author}</span>
                          <span className="text-[10px] text-slate-400">{featuredArticle.date}</span>
                        </div>
                      </div>
                      
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-650 group-hover:text-teal-700 transition">
                        Read Featured Insight
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            </div>

            {/* Right Column: Trending Sidebar */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
              <AnimatedSection direction="right" delay={0.2}>
                <div className="bg-slate-950 text-white rounded-2xl p-6 border border-slate-900 shadow-2xl h-full flex flex-col justify-between">
                  <div className="space-y-6">
                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-teal-400 block border-b border-slate-900 pb-3">
                      Trending This Month
                    </span>
                    
                    <div className="space-y-6 divide-y divide-slate-900">
                      {trendingArticles.map((t) => (
                        <Link key={t.id} to="/resources" className="block group pt-5 first:pt-0">
                          <div className="space-y-2">
                            <span className="text-[9px] font-bold text-teal-400 uppercase tracking-widest">{t.category}</span>
                            <h4 className="text-sm font-bold leading-snug group-hover:text-teal-400 transition-colors">
                              {t.title}
                            </h4>
                            <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                              {t.summary}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <Link
                    to="/resources"
                    className="mt-6 flex items-center justify-center gap-1.5 w-full py-2.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-xs font-bold text-white rounded-xl transition"
                  >
                    View All Popular Insights
                  </Link>
                </div>
              </AnimatedSection>
            </div>

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          FILTER & STICKY SEARCH BAR
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-8 bg-slate-100/50 border-b border-slate-200/50 sticky top-[60px] z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Categories Horizontal scrolling list */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCategory(c)}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer border ${
                  selectedCategory === c
                    ? 'bg-teal-500 text-slate-950 border-teal-500 shadow-md shadow-teal-500/10'
                    : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-550'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Search Field & Sort selection */}
          <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
            {/* Search Input */}
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
              <Input
                type="text"
                placeholder="Search insights..."
                value={searchQuery}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                className="pl-10 h-9.5 text-xs bg-white border-slate-250 rounded-xl focus-visible:ring-1 focus-visible:ring-teal-500 w-full shadow-xs"
              />
            </div>
            
            {/* Sort Select */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="appearance-none bg-white border border-slate-250 text-xs font-bold uppercase tracking-wider px-4 py-2.5 pr-8 rounded-xl shadow-xs focus:outline-none focus:ring-1 focus:ring-teal-500"
              >
                <option value="latest">Latest</option>
                <option value="popular">Popular</option>
              </select>
              <ChevronDown className="absolute right-3 top-3 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
            </div>

            {/* Total Results */}
            <span className="text-[10px] font-bold text-slate-450 uppercase tracking-widest hidden lg:inline">
              {filteredBlogs.length} Articles
            </span>
          </div>

        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          ARTICLE GRID (Responsive listings)
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredBlogs.length === 0 ? (
            <div className="text-center py-20 text-slate-450 text-sm bg-white border border-slate-200/80 rounded-3xl shadow-sm">
              No articles found matching &ldquo;<span className="font-semibold text-slate-700">{searchQuery}</span>&rdquo;
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBlogs.map((post, idx) => (
                <AnimatedSection key={post.id} delay={idx * 0.08}>
                  <Link to="/resources" className="block group h-full">
                    <Card className="border-slate-200/80 shadow-sm overflow-hidden bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col relative justify-between">
                      <div>
                        {/* Image with zoom and overlay */}
                        <div className="overflow-hidden h-52 relative">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent opacity-50" />
                        </div>
                        
                        <CardContent className="p-6 space-y-4">
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] font-bold text-teal-700 bg-teal-500/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
                              {post.category}
                            </span>
                            <span className="flex items-center gap-1 text-[10px] text-slate-450 font-semibold">
                              <Clock className="h-3 w-3" />
                              {post.readTime}
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-slate-800 tracking-tight leading-snug group-hover:text-teal-600 transition-colors">
                            {post.title}
                          </h3>
                          <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                            {post.summary}
                          </p>
                        </CardContent>
                      </div>

                      {/* Card Footer Author Profile */}
                      <CardContent className="p-6 pt-4 border-t border-slate-100 mt-auto flex items-center justify-between bg-white">
                        <div className="flex items-center gap-2">
                          <div className="h-7 w-7 rounded-full bg-slate-950 text-white flex items-center justify-center font-bold text-[10px] uppercase">
                            {post.author.split(' ').map(n => n[0]).join('').slice(0, 2)}
                          </div>
                          <div>
                            <span className="text-[10px] font-bold text-slate-700 block leading-tight">{post.author}</span>
                            <span className="text-[9px] text-slate-400">{post.date}</span>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-teal-600 group-hover:text-teal-700 transition flex items-center gap-1 shrink-0">
                          Read Article
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </span>
                      </CardContent>
                    </Card>
                  </Link>
                </AnimatedSection>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          POPULAR TOPICS (Interactive topic cards)
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Explore Popular Topics</h2>
            <p className="mt-4 text-base text-slate-500">
              Browse insights catalogued by specific enterprise advisory categories.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {TOPICS.map((topic, idx) => {
              const TopicIcon = topic.icon;
              return (
                <AnimatedSection key={idx} delay={idx * 0.08}>
                  <div
                    onClick={() => setSelectedCategory(topic.name)}
                    className="p-5 bg-slate-50 border border-slate-200/60 rounded-2xl hover:bg-slate-950 hover:border-slate-800 transition-all duration-300 group flex flex-col justify-between cursor-pointer min-h-[120px]"
                  >
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform ${topic.color}`}>
                      <TopicIcon className="h-5 w-5" />
                    </div>
                    <div className="flex justify-between items-end mt-4">
                      <span className="text-sm font-bold text-slate-950 group-hover:text-white transition-colors duration-250">
                        {topic.name}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400 group-hover:text-teal-400 transition-colors">
                        {topic.count} Posts
                      </span>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          TRUST METRICS ROW
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_110%,rgba(15,118,110,0.22),transparent)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { target: 15, suffix: '+ Yrs', label: 'Presence' },
            { target: 450, suffix: '+', label: 'Entities Advised' },
            { target: 1.8, decimals: 1, prefix: '$', suffix: 'B+', label: 'Runway Protected' },
            { target: 100, suffix: '+', label: 'Insights Published' }
          ].map((stat, idx) => (
            <AnimatedSection key={idx} delay={idx * 0.1}>
              <p className="text-3xl sm:text-4xl font-black text-teal-400 tracking-tight">
                <CountUp target={stat.target} decimals={stat.decimals} prefix={stat.prefix} suffix={stat.suffix} />
              </p>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">{stat.label}</p>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          NEWSLETTER (PREMIUM CTA)
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-32 bg-slate-950 text-white relative overflow-hidden">
        {/* Glowing backdrop blur */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_110%,rgba(15,118,110,0.25),transparent)]" />

        {/* Floating elements */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-12 right-[15%] h-20 w-20 rounded-full bg-teal-500/[0.04] blur-2xl pointer-events-none"
        />
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-12 left-[12%] h-28 w-28 rounded-full bg-sky-500/[0.03] blur-3xl pointer-events-none"
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          <AnimatedSection>
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-teal-500/[0.06] blur-3xl rounded-full scale-150" />
              <h2 className="relative text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                Join Thousands of Business Leaders Receiving Weekly Financial Insights
              </h2>
            </div>
            <p className="text-base text-slate-400 max-w-xl mx-auto leading-relaxed mt-4">
              Get our monthly analysis on venture financing dockets, cross-border flips, and changes to the corporate compliance code.
            </p>

            <div className="pt-6 max-w-md mx-auto">
              <form onSubmit={(e) => { e.preventDefault(); alert('Successfully Subscribed!'); }} className="flex gap-2 w-full">
                <Input
                  type="email"
                  placeholder="Enter corporate email address"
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
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};
