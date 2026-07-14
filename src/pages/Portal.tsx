import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SEOMetadata } from '../components/common/SEOMetadata';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AnimatedSection } from '../components/common/AnimatedSection';
import { CountUp } from '../components/common/CountUp';
import {
  Shield, FolderUp, Send, Calendar, Download, Search, ChevronRight,
  FileText, MessageSquare, Sparkles, CheckCircle2, Paperclip, MoreVertical, Smile, Mic, Bot
} from 'lucide-react';

/* ─────────────────────── Mock Data ─────────────────────── */

const CALENDAR_EVENTS = [
  { title: 'GST Filing Deadline', date: 'July 20, 2026', time: '11:59 PM', type: 'Tax' },
  { title: 'Virtual CFO Board Review', date: 'July 25, 2026', time: '11:00 AM', type: 'Meeting' },
  { title: 'Tax Strategy Advisory Session', date: 'August 05, 2026', time: '3:30 PM', type: 'Advisory' }
];

const AI_INSIGHTS = [
  { text: 'Your GST filings are fully current. No tax liabilities pending.', type: 'success' },
  { text: 'Working capital efficiency improved by 18% month-over-month.', type: 'success' },
  { text: 'Cash runway remains healthy at 22.4 months. Burn rate is optimized.', type: 'success' }
];

const RECOMMENDED_ACTIONS = [
  { text: 'Review Capital Structure', desc: 'Assess equity allocation models for future capital listings.' },
  { text: 'Upload Q2 Statements', desc: 'Provide ledger data to reconcile quarterly cash burn forecasts.' }
];

const INITIAL_FILES = [
  { name: 'GSTR_Q1_Draft.xlsx', date: 'Jul 10, 2026', size: '2.4 MB', status: 'Approved', category: 'Tax', sharedBy: 'Sunil Sen, FCA' },
  { name: 'Delaware_Incorporation_2026.pdf', date: 'Jun 22, 2026', size: '1.8 MB', status: 'Approved', category: 'Legal', sharedBy: 'Meera Iyer, CPA' },
  { name: 'FY25_Audited_BalanceSheet.pdf', date: 'May 14, 2026', size: '8.4 MB', status: 'Awaiting Sign', category: 'Audit', sharedBy: 'Sunil Sen, FCA' }
];

const AUDIT_TASKS = [
  { title: 'GSTR-3B Reconciliation', status: 'Completed', date: 'July 14, 2026', priority: 'High', completion: '100%', color: 'text-teal-400 border-teal-500/30 bg-teal-500/5', advisor: 'Sunil Sen, FCA' },
  { title: 'Income Tax Return Form 6 Audit', status: 'In Progress', date: 'Target: July 31, 2026', priority: 'Critical', completion: '75%', color: 'text-yellow-400 border-yellow-500/30 bg-yellow-500/5', advisor: 'Sunil Sen, FCA' },
  { title: 'US Delaware Franchise Return Filing', status: 'Scheduled', date: 'Target: Sept 01, 2026', priority: 'Medium', completion: '10%', color: 'text-slate-450 border-slate-800 bg-slate-900/40', advisor: 'Meera Iyer, CPA' }
];

const TIMELINE_MILESTONES = [
  { title: 'Uploaded Audited Balance Sheet', date: 'July 12, 2026', desc: 'Secure ledger synchronization successfully locked.', status: 'completed' },
  { title: 'Tax Filing Process Initiated', date: 'July 14, 2026', desc: 'ITR-6 tax filings compiled by Sunil Sen.', status: 'completed' },
  { title: 'Executive Board Meeting', date: 'July 25, 2026', desc: 'Outlined treasury guidelines and cash projections.', status: 'upcoming' },
  { title: 'IPO Diligence Audits', date: 'August 15, 2026', desc: 'Pre-listing checks of equity capitalization models.', status: 'upcoming' }
];

/* ─────────────────────── Component ─────────────────────── */

export const Portal: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  
  // Document Vault State
  const [vaultFiles, setVaultFiles] = useState(INITIAL_FILES);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Chat State
  const [messages, setMessages] = useState<{ sender: 'user' | 'advisor'; text: string; time: string }[]>([
    { sender: 'advisor', text: 'Hello, we completed the reconciliation check of your HSR Bangalore subsidiary. GSTR-3B is ready for signature.', time: '10:24 AM' },
    { sender: 'user', text: 'Excellent, thank you Sunil. Are we eligible for the R&D credits this cycle?', time: '10:30 AM' },
    { sender: 'advisor', text: 'Yes, we identified $42,000 in qualifying engineer salaries. Document is uploaded to the Vault for your signature.', time: '10:32 AM' }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const filteredFiles = useMemo(() => {
    return vaultFiles.filter(f => {
      const matchesSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || f.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [vaultFiles, searchQuery, selectedCategory]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    
    setMessages((prev) => [...prev, { sender: 'user', text: newMessage, time: '10:36 AM' }]);
    setNewMessage('');
    
    // Simulate Advisor Auto-reply with typing indicator
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { sender: 'advisor', text: 'Understood. A senior partner will verify this parameter and update the docket.', time: '10:37 AM' }
      ]);
    }, 1500);
  };

  const handleFileUpload = () => {
    const mockFile = {
      name: 'Q2_Revenue_Projections.xlsx',
      date: 'Jul 14, 2026',
      size: '1.4 MB',
      status: 'Awaiting Sign',
      category: 'Tax',
      sharedBy: 'You'
    };
    setVaultFiles(prev => [mockFile, ...prev]);
    alert('Mock File Uploaded Successfully!');
  };

  return (
    <div className="overflow-hidden bg-slate-50 min-h-screen">
      <SEOMetadata
        title="Secure Client Portal Workspace"
        description="Access your corporate financial document vault, track compliance audit requests, and chat directly with your senior advisory partners."
      />

      {/* ════════════════════════════════════════════════════════════════
          DASHBOARD HERO & OVERVIEW CARDS (Homepage Dark Visual)
         ════════════════════════════════════════════════════════════════ */}
      <section className="relative bg-slate-950 text-white pt-36 pb-24 md:pt-40 md:pb-32 overflow-hidden border-b border-slate-900">
        {/* Radial Glow & Mesh background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(15,118,110,0.18),transparent)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_85%_60%,rgba(30,58,138,0.10),transparent)]" />
          <div className="absolute inset-0 opacity-[0.02]" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
          
          {/* Top Row: Meta details */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-900">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/10 text-teal-400 border border-teal-500/20 backdrop-blur-sm shadow-sm mb-3">
                <Shield className="h-3.5 w-3.5" />
                SECURE AES-256 ENCRYPTED WORKSPACE
              </div>
              <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                Enterprise Client Portal
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                Account Administration: <strong className="text-teal-400">SaaSify Private Limited</strong>
              </p>
            </div>
            
            {/* Online advisor info */}
            <div className="flex items-center gap-3 bg-slate-900/60 p-3.5 rounded-xl border border-slate-805/80">
              <div className="h-9 w-9 bg-teal-500 text-slate-950 font-black text-xs flex items-center justify-center rounded-full shadow-inner relative">
                SS
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 border border-slate-950 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Assigned Advisor</span>
                <span className="text-xs font-bold text-white block">Sunil Sen, FCA</span>
              </div>
            </div>
          </div>

          {/* KPI Dashboard Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[
              { label: 'Current Compliance', value: 98, suffix: '%', status: 'Healthy', color: 'text-teal-400' },
              { label: 'Documents Locked', value: 24, suffix: ' Files', status: 'AES Encrypted', color: 'text-white' },
              { label: 'Annual Revenue', value: 12.8, prefix: '₹', suffix: ' Cr', status: 'FY26 Forecast', color: 'text-white' },
              { label: 'Cash Runway', value: 22.4, suffix: ' Months', status: 'Burn Optimized', color: 'text-teal-400' },
              { label: 'Active Burn', value: 18400, prefix: '$', suffix: '/mo', status: 'Target: $20k', color: 'text-white' }
            ].map((kpi, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.08} className="h-full">
                <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-805/60 shadow-lg flex flex-col justify-between h-full group hover:border-teal-500/35 transition-all duration-300">
                  <span className="text-[9px] text-slate-550 font-bold uppercase tracking-wider block leading-tight">{kpi.label}</span>
                  <div className={`text-xl font-black tracking-tight mt-4 ${kpi.color}`}>
                    <CountUp target={kpi.value} prefix={kpi.prefix} suffix={kpi.suffix} decimals={kpi.value % 1 !== 0 ? 1 : 0} />
                  </div>
                  <span className="text-[9px] text-slate-500 font-semibold uppercase mt-2 tracking-wide block">{kpi.status}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>

        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          QUICK ACTIONS SECTION (Immediately below hero)
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-8 bg-white border-b border-slate-200/50 sticky top-[60px] z-30 shadow-xs backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap gap-2.5 justify-center w-full lg:w-auto">
            <button
              onClick={handleFileUpload}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-950 text-white hover:bg-slate-850 text-xs font-bold transition shadow-md hover:-translate-y-0.5"
            >
              <FolderUp className="h-3.5 w-3.5 text-teal-400" />
              Upload Documents
            </button>
            <button
              onClick={() => navigate('/?book=true')}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition hover:-translate-y-0.5"
            >
              <Calendar className="h-3.5 w-3.5 text-teal-500" />
              Book Advisory Call
            </button>
            <button
              onClick={() => setActiveTab('messenger')}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition hover:-translate-y-0.5"
            >
              <MessageSquare className="h-3.5 w-3.5 text-blue-500" />
              Message Advisor
            </button>
          </div>

          <div className="flex items-center gap-2 justify-center w-full lg:w-auto shrink-0">
            {/* Simple tab selector tabs */}
            {['overview', 'vault', 'tracker', 'messenger'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition ${
                  activeTab === tab
                    ? 'bg-teal-500/10 text-teal-700'
                    : 'text-slate-500 hover:text-slate-350'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          TAB CONTENT PORTAL LAYOUTS
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            
            {/* TAB: OVERVIEW */}
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                
                {/* Left Side: Tasks & Calendar Events */}
                <div className="lg:col-span-8 space-y-6">
                  {/* Task audit progress */}
                  <Card className="border-slate-200/80 shadow-sm">
                    <CardHeader className="border-b border-slate-100 pb-3">
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-sm font-black text-slate-900 uppercase tracking-wider">Regulatory Operations</CardTitle>
                        <span className="text-[10px] font-bold text-teal-600 bg-teal-500/10 px-2 py-0.5 rounded">Active Audit</span>
                      </div>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                      {AUDIT_TASKS.slice(0, 2).map((task, idx) => (
                        <div key={idx} className="space-y-2.5">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-bold text-slate-800">{task.title}</span>
                            <span className="text-[10px] font-bold text-slate-400">{task.completion} Done • {task.status}</span>
                          </div>
                          <div className="w-full bg-slate-150 rounded-full h-2 overflow-hidden border border-slate-200/60">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: task.completion }}
                              className="bg-teal-500 h-full rounded-full"
                            />
                          </div>
                          <div className="flex justify-between items-center text-[10px] text-slate-450">
                            <span>Deadline: {task.date}</span>
                            <span>Partner: {task.advisor}</span>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Client Milestones timeline */}
                  <Card className="border-slate-200/80 shadow-sm">
                    <CardHeader className="border-b border-slate-100 pb-3">
                      <CardTitle className="text-sm font-black text-slate-900 uppercase tracking-wider">Treasury Lifecycle Timeline</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 relative">
                      <div className="absolute left-[27px] top-6 bottom-6 w-0.5 bg-slate-200" />
                      <div className="space-y-6">
                        {TIMELINE_MILESTONES.map((m, idx) => (
                          <div key={idx} className="flex gap-4 relative">
                            <div className={`h-6 w-6 rounded-full border-2 flex items-center justify-center z-10 bg-white ${
                              m.status === 'completed' ? 'border-teal-500 text-teal-600' : 'border-slate-350 text-slate-400'
                            }`}>
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            </div>
                            <div>
                              <h4 className="text-xs font-bold text-slate-900">{m.title}</h4>
                              <p className="text-[10px] text-slate-450 mt-0.5">{m.date} • {m.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Side: AI Advisory & Upcoming events */}
                <div className="lg:col-span-4 space-y-6">
                  
                  {/* AI Advisory Panel */}
                  <Card className="bg-slate-950 text-white border-slate-800 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 h-32 w-32 bg-teal-500/5 rounded-full blur-2xl pointer-events-none" />
                    
                    <CardHeader className="border-b border-slate-850 pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                          <Bot className="h-4 w-4 text-teal-400 animate-pulse" />
                          AI Advisory
                        </CardTitle>
                        <span className="text-[9px] font-bold text-teal-400 bg-teal-400/10 px-2 py-0.5 rounded">Active Synapse</span>
                      </div>
                    </CardHeader>
                    <CardContent className="p-5 space-y-5">
                      
                      {/* Identified Tax Savings Widget */}
                      <div className="p-4 bg-slate-900/60 border border-slate-850 rounded-xl flex items-center justify-between">
                        <div>
                          <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Identified Tax Savings</span>
                          <span className="text-lg font-black text-white block mt-1">₹3,20,000</span>
                        </div>
                        <Sparkles className="h-6 w-6 text-teal-400" />
                      </div>

                      {/* Diagnostic Bullets */}
                      <div className="space-y-3">
                        {AI_INSIGHTS.map((insight, idx) => (
                          <div key={idx} className="flex gap-2.5 items-start text-[11px] leading-relaxed text-slate-400">
                            <CheckCircle2 className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />
                            <p>{insight.text}</p>
                          </div>
                        ))}
                      </div>

                      {/* Suggested Actions */}
                      <div className="pt-3 border-t border-slate-850 space-y-2">
                        <span className="text-[9px] text-slate-550 font-bold uppercase tracking-wider">Recommended Advisory Tasks</span>
                        {RECOMMENDED_ACTIONS.map((action, idx) => (
                          <div key={idx} className="flex justify-between items-center bg-slate-900/40 p-2.5 rounded-lg border border-slate-850/80 hover:border-teal-550/30 cursor-pointer transition duration-200">
                            <div>
                              <span className="text-xs font-bold text-white block">{action.text}</span>
                              <span className="text-[9px] text-slate-500 mt-0.5 block">{action.desc}</span>
                            </div>
                            <ChevronRight className="h-4 w-4 text-slate-550" />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Calendar deadlines events */}
                  <Card className="border-slate-200/80 shadow-sm">
                    <CardHeader className="border-b border-slate-100 pb-3">
                      <CardTitle className="text-sm font-black text-slate-900 uppercase tracking-wider">Regulatory Events Calendar</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 space-y-4">
                      {CALENDAR_EVENTS.map((event, idx) => (
                        <div key={idx} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-200/60 hover:shadow-xs transition">
                          <div>
                            <span className="text-xs font-bold text-slate-900 block leading-tight">{event.title}</span>
                            <span className="text-[10px] text-slate-450 block mt-1">{event.date} • {event.time}</span>
                          </div>
                          <span className="text-[9px] font-bold text-teal-700 bg-teal-500/10 px-2 py-0.5 rounded uppercase">
                            {event.type}
                          </span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

              </motion.div>
            )}

            {/* TAB: VAULT */}
            {activeTab === 'vault' && (
              <motion.div
                key="vault"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                
                {/* File Upload drag and drop */}
                <div className="lg:col-span-4">
                  <div
                    onClick={handleFileUpload}
                    className="border-dashed border-2 border-slate-350 shadow-xs hover:border-teal-500/50 bg-white hover:bg-slate-50 transition cursor-pointer p-8 rounded-2xl text-center flex flex-col items-center justify-center min-h-[250px] relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 h-24 w-24 bg-teal-500/[0.02] rounded-full blur-2xl" />
                    <FolderUp className="h-10 w-10 text-slate-450 mb-4 animate-bounce" />
                    <h4 className="text-sm font-bold text-slate-900">Upload Corporate Filings</h4>
                    <p className="text-[10px] text-slate-500 mt-1 max-w-[200px] leading-relaxed">
                      Drag and drop tax statements, local invoices, or share capitalization logs.
                    </p>
                    <span className="mt-4 text-[9px] font-black text-teal-650 bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/20">
                      SECURE FILE LOCK
                    </span>
                  </div>
                </div>

                {/* File Listings & Search Filters */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <div className="relative w-full">
                      <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
                      <Input
                        type="text"
                        placeholder="Search document vault registry..."
                        value={searchQuery}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                        className="pl-10 h-10 border-slate-200 rounded-xl focus-visible:ring-1 focus-visible:ring-teal-500 text-xs w-full shadow-xs bg-white"
                      />
                    </div>
                    
                    <div className="flex gap-1.5 shrink-0">
                      {['All', 'Tax', 'Legal', 'Audit'].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition ${
                            selectedCategory === cat
                              ? 'bg-slate-950 text-white'
                              : 'bg-white border border-slate-200 text-slate-550'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Card className="border-slate-200/80 shadow-sm overflow-hidden bg-white">
                    <div className="divide-y divide-slate-100">
                      {filteredFiles.map((file, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 hover:bg-slate-50 transition group cursor-pointer">
                          <div className="flex items-center gap-3.5 min-w-0">
                            <div className="h-9 w-9 rounded-xl bg-slate-950/5 text-slate-600 flex items-center justify-center group-hover:bg-teal-500 group-hover:text-slate-950 transition">
                              <FileText className="h-4.5 w-4.5" />
                            </div>
                            <div className="min-w-0">
                              <span className="text-xs font-bold text-slate-900 block truncate leading-tight">{file.name}</span>
                              <span className="text-[10px] text-slate-450 mt-1 block">
                                {file.date} • {file.size} • Category: <strong>{file.category}</strong>
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 shrink-0">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                              file.status === 'Approved' ? 'bg-teal-50 text-teal-655 border border-teal-100' : 'bg-yellow-50 text-yellow-655 border border-yellow-100'
                            }`}>
                              {file.status}
                            </span>
                            <span className="text-[10px] text-slate-400 hidden sm:inline">Shared: {file.sharedBy}</span>
                            <button className="h-8 w-8 hover:bg-slate-100 rounded-full flex items-center justify-center text-slate-500 transition" aria-label="Download">
                              <Download className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>

              </motion.div>
            )}

            {/* TAB: TRACKER */}
            {activeTab === 'tracker' && (
              <motion.div
                key="tracker"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <Card className="border-slate-200/80 shadow-sm">
                  <CardHeader className="border-b border-slate-100 pb-3">
                    <CardTitle className="text-sm font-black text-slate-900 uppercase tracking-wider">Regulatory Compliance Timelines</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-8">
                      {AUDIT_TASKS.map((task, idx) => (
                        <div key={idx} className="space-y-3">
                          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                            <div>
                              <span className="text-xs font-bold text-slate-900 block leading-tight">{task.title}</span>
                              <span className="text-[10px] text-slate-450 block mt-1">Responsible Partner: <strong>{task.advisor}</strong></span>
                            </div>
                            <div className="flex items-center gap-2.5">
                              <span className={`px-2 py-0.5 rounded-[5px] text-[8px] font-bold uppercase tracking-wider border ${task.color}`}>
                                {task.priority} Priority
                              </span>
                              <span className="text-xs font-bold text-slate-800">{task.completion} Complete</span>
                            </div>
                          </div>

                          <div className="w-full bg-slate-150 rounded-full h-2 overflow-hidden border border-slate-200/60">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: task.completion }}
                              className="bg-teal-500 h-full rounded-full"
                            />
                          </div>

                          <div className="flex justify-between items-center text-[10px] text-slate-450">
                            <span>Deadline Status: {task.date}</span>
                            <span>Compliance Status: {task.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* TAB: MESSENGER */}
            {activeTab === 'messenger' && (
              <motion.div
                key="messenger"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
                className="max-w-4xl mx-auto"
              >
                <Card className="border-slate-200/80 shadow-lg h-[500px] flex flex-col justify-between overflow-hidden bg-white">
                  
                  {/* Chat header */}
                  <div className="bg-slate-950 text-white p-4 flex items-center justify-between border-b border-slate-900">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-teal-500 text-slate-950 font-black text-sm flex items-center justify-center rounded-full shadow-inner relative">
                        SS
                        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 border border-slate-950 animate-pulse" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">Sunil Sen, FCA</h4>
                        <span className="text-slate-450 text-[10px] block mt-0.5">Primary Advisory Partner</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button className="h-8 w-8 hover:bg-slate-900 rounded-full flex items-center justify-center text-slate-400 transition">
                        <Bot className="h-4.5 w-4.5" />
                      </button>
                      <button className="h-8 w-8 hover:bg-slate-900 rounded-full flex items-center justify-center text-slate-400 transition">
                        <MoreVertical className="h-4.5 w-4.5" />
                      </button>
                    </div>
                  </div>

                  {/* Messaging content area */}
                  <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/60">
                    {messages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`flex flex-col max-w-[75%] ${
                          msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                        }`}
                      >
                        <div
                          className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                            msg.sender === 'user'
                              ? 'bg-slate-950 text-white rounded-br-none shadow-md shadow-slate-950/5'
                              : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-none shadow-xs'
                          }`}
                        >
                          {msg.text}
                        </div>
                        <span className="text-[9px] text-slate-400 mt-1">{msg.time}</span>
                      </div>
                    ))}

                    {/* Typing Indicator */}
                    {isTyping && (
                      <div className="flex items-center gap-1.5 mr-auto">
                        <div className="h-6 w-6 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold text-[8px] uppercase">
                          SS
                        </div>
                        <div className="bg-white border border-slate-200/60 px-3 py-2 rounded-2xl rounded-bl-none flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" />
                          <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce delay-150" />
                          <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce delay-300" />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Suggested Quick Replies */}
                  <div className="px-4 py-2 border-t border-slate-100 bg-white flex gap-2 overflow-x-auto whitespace-nowrap">
                    {[
                      'Confirm GST Draft',
                      'Request Audit Extension',
                      'Discuss R&D Tax Credits'
                    ].map((reply) => (
                      <button
                        key={reply}
                        onClick={() => setNewMessage(reply)}
                        className="px-3 py-1 rounded-full border border-slate-200 hover:border-teal-500/50 hover:bg-teal-500/5 text-[10px] font-bold text-slate-600 transition duration-200 cursor-pointer"
                      >
                        {reply}
                      </button>
                    ))}
                  </div>

                  {/* Input Form */}
                  <form onSubmit={handleSendMessage} className="p-3.5 border-t border-slate-100 flex gap-2.5 bg-white items-center">
                    <button type="button" className="h-9 w-9 hover:bg-slate-50 rounded-xl border border-slate-200/60 flex items-center justify-center text-slate-550 transition">
                      <Paperclip className="h-4 w-4" />
                    </button>
                    <Input
                      type="text"
                      placeholder="Type secure response to advisory board..."
                      value={newMessage}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewMessage(e.target.value)}
                      className="h-10 text-xs border-slate-200 focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                    />
                    <button type="button" className="h-9 w-9 hover:bg-slate-50 rounded-xl border border-slate-200/60 flex items-center justify-center text-slate-550 transition">
                      <Smile className="h-4 w-4" />
                    </button>
                    <button type="button" className="h-9 w-9 hover:bg-slate-50 rounded-xl border border-slate-200/60 flex items-center justify-center text-slate-550 transition">
                      <Mic className="h-4 w-4" />
                    </button>
                    <Button type="submit" className="bg-slate-950 hover:bg-slate-900 text-white h-10 px-5 rounded-xl transition duration-200 shadow-md">
                      <Send className="h-4 w-4" />
                    </Button>
                  </form>
                </Card>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </section>

    </div>
  );
};
