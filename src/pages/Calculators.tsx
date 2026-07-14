import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { SEOMetadata } from '../components/common/SEOMetadata';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { AnimatedSection } from '../components/common/AnimatedSection';
import {
  calculateGST, calculateEMI, calculateBusinessLoan, calculateBreakeven,
  calculateProfitMargin, calculateWorkingCapital
} from '../services/calculators';
import {
  Calculator, Percent, Coins, TrendingUp, DollarSign, ArrowRight,
  Share2, Printer, BookOpen, Activity, Landmark
} from 'lucide-react';

export const Calculators: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const currentTab = searchParams.get('tab') || 'gst';

  const setTab = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  const openBooking = () => {
    setSearchParams({ tab: currentTab, book: 'true' });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Calculator URL copied to clipboard!');
  };

  // 1. GST State
  const [gstAmount, setGstAmount] = useState(100000);
  const [gstRate, setGstRate] = useState(18);
  const [gstInclusive, setGstInclusive] = useState(false);
  const gstResult = calculateGST(gstAmount, gstRate, gstInclusive);

  // 2. EMI State
  const [emiPrincipal, setEmiPrincipal] = useState(1000000);
  const [emiRate, setEmiRate] = useState(9.5);
  const [emiTenure, setEmiTenure] = useState(48); // months
  const emiResult = calculateEMI(emiPrincipal, emiRate, emiTenure);

  // 3. Business Loan State
  const [loanPrincipal, setLoanPrincipal] = useState(2500000);
  const [loanRate, setLoanRate] = useState(12.5);
  const [loanTenure, setLoanTenure] = useState(36); // months
  const [loanProcessingFee, setLoanProcessingFee] = useState(2.0); // %
  const loanResult = calculateBusinessLoan(loanPrincipal, loanRate, loanTenure, loanProcessingFee);

  // 4. Break-even State
  const [beFixedCosts, setBeFixedCosts] = useState(250000);
  const [beVariableCost, setBeVariableCost] = useState(120);
  const [beSellingPrice, setBeSellingPrice] = useState(200);
  const beResult = calculateBreakeven(beFixedCosts, beVariableCost, beSellingPrice);

  // 5. Profit Margin State
  const [pmRevenue, setPmRevenue] = useState(1000000);
  const [pmCogs, setPmCogs] = useState(450000);
  const [pmOpex, setPmOpex] = useState(300000);
  const [pmInterestTax, setPmInterestTax] = useState(50000);
  const pmResult = calculateProfitMargin(pmRevenue, pmCogs, pmOpex, pmInterestTax);

  // 6. Working Capital State
  const [wcCash, setWcCash] = useState(120000);
  const [wcReceivables, setWcReceivables] = useState(180000);
  const [wcInventory, setWcInventory] = useState(150000);
  const [wcOtherAssets, setWcOtherAssets] = useState(30000);

  const [wcPayables, setWcPayables] = useState(100000);
  const [wcAccruals, setWcAccruals] = useState(40000);
  const [wcShortDebt, setWcShortDebt] = useState(60000);
  const [wcOtherLiab, setWcOtherLiab] = useState(10000);

  const wcResult = calculateWorkingCapital(
    { cash: wcCash, receivables: wcReceivables, inventory: wcInventory, other: wcOtherAssets },
    { payables: wcPayables, accruals: wcAccruals, shortTermDebt: wcShortDebt, other: wcOtherLiab }
  );

  return (
    <div className="overflow-hidden bg-slate-50">
      <SEOMetadata
        title="Interactive Financial Calculators"
        description="Free, reusable financial planning calculators including GST, EMI, Business Loan, Profit Margin, Break-even, and Working Capital calculation engines."
      />

      {/* ════════════════════════════════════════════════════════════════
          HERO SECTION (Consistent Dark Background Overlay)
         ════════════════════════════════════════════════════════════════ */}
      <section className="relative bg-slate-950 text-white pt-36 pb-24 md:pt-44 md:pb-32 flex items-center overflow-hidden">
        {/* Subtle mesh background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(15,118,110,0.20),transparent)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_80%_50%,rgba(30,58,138,0.10),transparent)]" />
          <div className="absolute inset-0 opacity-[0.02]" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <AnimatedSection delay={0}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/10 text-teal-400 border border-teal-500/20 mb-3">
              <Calculator className="h-3.5 w-3.5" />
              Advisory Utilities
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-4xl font-extrabold text-white tracking-tight sm:text-5xl lg:text-6xl">
              Corporate Financial Calculators
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
              Professional planning utilities constructed to compute corporate tax liabilities, lending yields, margins, and operational liquidity metrics.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          TAB SELECTION & EXPORT OPTIONS
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-8 bg-white border-b border-slate-200/50 sticky top-[60px] z-30 shadow-xs backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          
          {/* Custom Tab Headers with Icons */}
          <div className="flex flex-wrap items-center gap-2 justify-center w-full lg:w-auto">
            {[
              { id: 'gst', name: 'GST Tool', icon: Percent },
              { id: 'emi', name: 'EMI Estimator', icon: Coins },
              { id: 'loan', name: 'Business Loan', icon: DollarSign },
              { id: 'breakeven', name: 'Break-even', icon: TrendingUp },
              { id: 'profit', name: 'Margin Analysis', icon: Activity },
              { id: 'capital', name: 'Working Capital', icon: Landmark }
            ].map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setTab(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-1.5 border ${
                    currentTab === tab.id
                      ? 'bg-teal-500 border-teal-500 text-slate-950 shadow-md shadow-teal-500/10'
                      : 'bg-white border-slate-200 text-slate-550 hover:bg-slate-50'
                  }`}
                >
                  <TabIcon className="h-3.5 w-3.5" />
                  {tab.name}
                </button>
              );
            })}
          </div>

          {/* Export / Actions Panel */}
          <div className="flex items-center gap-3 w-full lg:w-auto justify-center shrink-0">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition"
            >
              <Printer className="h-3.5 w-3.5" />
              Print
            </button>
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition"
            >
              <Share2 className="h-3.5 w-3.5" />
              Share
            </button>
            <Button
              onClick={() => navigate('/?book=true')}
              className="bg-slate-950 hover:bg-slate-800 text-white font-bold h-9 px-4 rounded-xl text-xs transition"
            >
              Book Discovery
            </Button>
          </div>

        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          CALCULATORS WORKSPACE
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Tab 1: GST Calculator */}
          {currentTab === 'gst' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Inputs */}
              <div className="lg:col-span-5 space-y-6">
                <Card className="border-slate-200/80 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold flex items-center gap-2">
                      <Percent className="h-5 w-5 text-teal-600" />
                      GST Configurator
                    </CardTitle>
                    <CardDescription className="text-xs">Adjust transaction size and compliance rates.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Transaction Amount</Label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-3 text-slate-400 font-bold text-xs">₹</span>
                        <Input
                          type="number"
                          value={gstAmount}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setGstAmount(Number(e.target.value))}
                          className="pl-7 h-10 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                        />
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1">Example: ₹1,00,000 for raw service retainers.</p>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-slate-600 uppercase tracking-wide">GST Tax Rate</Label>
                      <div className="grid grid-cols-5 gap-2">
                        {[5, 12, 18, 28].map((rate) => (
                          <button
                            key={rate}
                            onClick={() => setGstRate(rate)}
                            className={`py-2 text-xs font-bold rounded-xl border transition-all duration-200 cursor-pointer ${
                              gstRate === rate
                                ? 'bg-slate-950 border-slate-950 text-white'
                                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            {rate}%
                          </button>
                        ))}
                        <Input
                          type="number"
                          placeholder="Custom"
                          value={gstRate}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setGstRate(Number(e.target.value))}
                          className="text-center h-10 px-1 text-xs border-slate-200 rounded-xl"
                        />
                      </div>
                    </div>

                    <div className="space-y-2 pt-2">
                      <Label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Tax Type</Label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setGstInclusive(false)}
                          className={`py-2.5 text-xs font-bold rounded-xl border transition-all duration-200 cursor-pointer ${
                            !gstInclusive
                              ? 'bg-slate-950 border-slate-950 text-white'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          GST Exclusive (+)
                        </button>
                        <button
                          onClick={() => setGstInclusive(true)}
                          className={`py-2.5 text-xs font-bold rounded-xl border transition-all duration-200 cursor-pointer ${
                            gstInclusive
                              ? 'bg-slate-950 border-slate-950 text-white'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          GST Inclusive (-)
                        </button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Educational Panel */}
                <Card className="border-slate-200/80 shadow-sm bg-teal-500/[0.02]">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <BookOpen className="h-4 w-4 text-teal-600" />
                      Executive Advisory Note
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-xs text-slate-500 leading-relaxed space-y-2">
                    <p>
                      <strong>GST splits:</strong> Tax rates of 18% are default for most consultancy and SaaS models, while 28% applies to high-luxury assets.
                    </p>
                    <p>
                      Ensure CGST and SGST splits are correctly listed on tax invoices to allow cross-state input tax credit (ITC) reconciliation.
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Summary and Charts */}
              <div className="lg:col-span-7 space-y-6">
                <Card className="bg-slate-950 text-white border-slate-800 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 h-40 w-40 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
                  
                  <CardHeader className="border-b border-slate-850 pb-4">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-lg font-bold text-teal-400">GST Invoice Split</CardTitle>
                      <span className="text-[10px] font-bold text-slate-500 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">Calculated</span>
                    </div>
                  </CardHeader>
                  <CardContent className="p-7 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 font-bold uppercase">Pre-Tax Amount</span>
                        <p className="text-xl font-bold">₹{gstResult.originalAmount.toLocaleString('en-IN')}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 font-bold uppercase">GST Tax Fraction</span>
                        <p className="text-xl font-bold text-teal-400">₹{gstResult.gstAmount.toLocaleString('en-IN')}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 font-bold uppercase">Gross Total</span>
                        <p className="text-2xl font-black text-white">₹{gstResult.totalAmount.toLocaleString('en-IN')}</p>
                      </div>
                    </div>

                    {/* Interactive Split Bar Chart (SVG-based) */}
                    <div className="space-y-2 pt-4 border-t border-slate-850">
                      <span className="text-[10px] text-slate-400 font-bold uppercase">Tax Allocation Ratio</span>
                      <div className="h-6 w-full bg-slate-900 rounded-xl overflow-hidden flex">
                        <div
                          className="bg-teal-500 h-full flex items-center justify-center text-[9px] font-bold text-slate-950 transition-all duration-300"
                          style={{ width: `${(gstResult.originalAmount / gstResult.totalAmount) * 100}%` }}
                        >
                          Net Base (₹{gstResult.originalAmount.toLocaleString('en-IN')})
                        </div>
                        <div
                          className="bg-emerald-400 h-full flex items-center justify-center text-[9px] font-bold text-slate-950 transition-all duration-300"
                          style={{ width: `${(gstResult.gstAmount / gstResult.totalAmount) * 100}%` }}
                        >
                          GST Tax (₹{gstResult.gstAmount.toLocaleString('en-IN')})
                        </div>
                      </div>
                    </div>

                    {/* CGST / SGST breakdown */}
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-850 text-xs">
                      <div className="flex justify-between bg-slate-900/40 p-3 rounded-lg border border-slate-850">
                        <span className="text-slate-450">CGST (50% of Tax)</span>
                        <span className="font-bold text-white">₹{gstResult.cgst.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between bg-slate-900/40 p-3 rounded-lg border border-slate-850">
                        <span className="text-slate-450">SGST (50% of Tax)</span>
                        <span className="font-bold text-white">₹{gstResult.sgst.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

            </div>
          )}

          {/* Tab 2: EMI Estimator */}
          {currentTab === 'emi' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Inputs */}
              <div className="lg:col-span-5 space-y-6">
                <Card className="border-slate-200/80 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold flex items-center gap-2">
                      <Coins className="h-5 w-5 text-teal-600" />
                      EMI Configurator
                    </CardTitle>
                    <CardDescription className="text-xs">Estimate borrowing charges and payments.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Loan Amount</Label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-3 text-slate-400 font-bold text-xs">₹</span>
                        <Input
                          type="number"
                          value={emiPrincipal}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmiPrincipal(Number(e.target.value))}
                          className="pl-7 h-10 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Interest Rate (%)</Label>
                        <Input
                          type="number"
                          step="0.1"
                          value={emiRate}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmiRate(Number(e.target.value))}
                          className="h-10 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Tenure (Months)</Label>
                        <Input
                          type="number"
                          value={emiTenure}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmiTenure(Number(e.target.value))}
                          className="h-10 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Educational Note */}
                <Card className="border-slate-200/80 shadow-sm bg-teal-500/[0.02]">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <BookOpen className="h-4 w-4 text-teal-600" />
                      Advisor Solvency Note
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-xs text-slate-500 leading-relaxed">
                    Corporate debt servicing charges should ideally stay below 30% of operating cash flow to prevent margin squeezes during low-liquidity cycles.
                  </CardContent>
                </Card>
              </div>

              {/* Summary and Charts */}
              <div className="lg:col-span-7">
                <Card className="bg-slate-950 text-white border-slate-800 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 h-40 w-40 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
                  
                  <CardHeader className="border-b border-slate-850 pb-4">
                    <CardTitle className="text-lg font-bold text-teal-400">Monthly Debt Service</CardTitle>
                  </CardHeader>
                  <CardContent className="p-7 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 font-bold uppercase">Monthly EMI</span>
                        <p className="text-xl font-bold">₹{emiResult.monthlyPayment.toLocaleString('en-IN')}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 font-bold uppercase">Total Interest</span>
                        <p className="text-xl font-bold text-teal-400">₹{emiResult.totalInterest.toLocaleString('en-IN')}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 font-bold uppercase">Total Repayment</span>
                        <p className="text-2xl font-black text-white">₹{emiResult.totalPayment.toLocaleString('en-IN')}</p>
                      </div>
                    </div>

                    {/* Interest to Principal Allocation Ratio (SVG-based) */}
                    <div className="space-y-2 pt-4 border-t border-slate-850">
                      <span className="text-[10px] text-slate-400 font-bold uppercase">Payment Distribution Ratio</span>
                      <div className="h-6 w-full bg-slate-900 rounded-xl overflow-hidden flex">
                        <div
                          className="bg-teal-500 h-full flex items-center justify-center text-[9px] font-bold text-slate-950 transition-all duration-300"
                          style={{ width: `${(emiPrincipal / emiResult.totalPayment) * 100}%` }}
                        >
                          Principal (₹{emiPrincipal.toLocaleString('en-IN')})
                        </div>
                        <div
                          className="bg-emerald-400 h-full flex items-center justify-center text-[9px] font-bold text-slate-950 transition-all duration-300"
                          style={{ width: `${(emiResult.totalInterest / emiResult.totalPayment) * 100}%` }}
                        >
                          Interest (₹{emiResult.totalInterest.toLocaleString('en-IN')})
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

            </div>
          )}

          {/* Tab 3: Business Loan */}
          {currentTab === 'loan' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Inputs */}
              <div className="lg:col-span-5 space-y-6">
                <Card className="border-slate-200/80 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-teal-600" />
                      Business Loan Configurator
                    </CardTitle>
                    <CardDescription className="text-xs">Analyze borrowing metrics including processing costs and effective rates.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Principal Capital</Label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-3 text-slate-400 font-bold text-xs">₹</span>
                        <Input
                          type="number"
                          value={loanPrincipal}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLoanPrincipal(Number(e.target.value))}
                          className="pl-7 h-10 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Rate (%)</Label>
                        <Input
                          type="number"
                          step="0.1"
                          value={loanRate}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLoanRate(Number(e.target.value))}
                          className="h-10 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Tenure (Months)</Label>
                        <Input
                          type="number"
                          value={loanTenure}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLoanTenure(Number(e.target.value))}
                          className="h-10 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Processing Fee (%)</Label>
                      <Input
                        type="number"
                        step="0.1"
                        value={loanProcessingFee}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLoanProcessingFee(Number(e.target.value))}
                        className="h-10 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Educational Note */}
                <Card className="border-slate-200/80 shadow-sm bg-teal-500/[0.02]">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <BookOpen className="h-4 w-4 text-teal-600" />
                      Advisor Yield Note
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-xs text-slate-500 leading-relaxed">
                    Always inspect the **Effective APR**. Processing fees and documentation charges deducted from the principal amount significantly increase your actual financing costs.
                  </CardContent>
                </Card>
              </div>

              {/* Summary and Charts */}
              <div className="lg:col-span-7">
                <Card className="bg-slate-950 text-white border-slate-800 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 h-40 w-40 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
                  
                  <CardHeader className="border-b border-slate-850 pb-4">
                    <CardTitle className="text-lg font-bold text-teal-400">Total Lending Yield</CardTitle>
                  </CardHeader>
                  <CardContent className="p-7 space-y-6">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center sm:text-left">
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 font-bold uppercase">Monthly EMI</span>
                        <p className="text-lg font-bold">₹{loanResult.monthlyPayment.toLocaleString('en-IN')}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 font-bold uppercase">Processing Fee</span>
                        <p className="text-lg font-bold text-teal-400">₹{loanResult.processingFeeAmount.toLocaleString('en-IN')}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 font-bold uppercase">Total Repayment</span>
                        <p className="text-lg font-bold text-white">₹{loanResult.totalPayment.toLocaleString('en-IN')}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 font-bold uppercase">Effective APR</span>
                        <p className="text-xl font-black text-teal-450">{loanResult.effectiveAPR}%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

            </div>
          )}

          {/* Tab 4: Break-even */}
          {currentTab === 'breakeven' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Inputs */}
              <div className="lg:col-span-5 space-y-6">
                <Card className="border-slate-200/80 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-teal-600" />
                      Break-even Configurator
                    </CardTitle>
                    <CardDescription className="text-xs">Estimate the sales target needed to balance overheads.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Fixed Costs (Overhead)</Label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-3 text-slate-400 font-bold text-xs">₹</span>
                        <Input
                          type="number"
                          value={beFixedCosts}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setBeFixedCosts(Number(e.target.value))}
                          className="pl-7 h-10 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Variable Cost / Unit</Label>
                        <Input
                          type="number"
                          value={beVariableCost}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setBeVariableCost(Number(e.target.value))}
                          className="h-10 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Selling Price / Unit</Label>
                        <Input
                          type="number"
                          value={beSellingPrice}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setBeSellingPrice(Number(e.target.value))}
                          className="h-10 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Educational Note */}
                <Card className="border-slate-200/80 shadow-sm bg-teal-500/[0.02]">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <BookOpen className="h-4 w-4 text-teal-600" />
                      Advisor Pricing Note
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-xs text-slate-500 leading-relaxed">
                    Contribution margin ratios above 40% are highly healthy. If your margin is thin, small cost spikes in supply chain syncs can quickly create operational deficits.
                  </CardContent>
                </Card>
              </div>

              {/* Summary and Charts */}
              <div className="lg:col-span-7">
                <Card className="bg-slate-950 text-white border-slate-800 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 h-40 w-40 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
                  
                  <CardHeader className="border-b border-slate-850 pb-4">
                    <CardTitle className="text-lg font-bold text-teal-400">Break-even Targets</CardTitle>
                  </CardHeader>
                  <CardContent className="p-7 space-y-6">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center sm:text-left">
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 font-bold uppercase">Break-even Units</span>
                        <p className="text-lg font-bold text-white">{beResult.breakevenUnits.toLocaleString()} Units</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 font-bold uppercase">Break-even Revenue</span>
                        <p className="text-lg font-bold text-teal-400">₹{beResult.breakevenRevenue.toLocaleString('en-IN')}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 font-bold uppercase">Unit Contribution</span>
                        <p className="text-lg font-bold">₹{beResult.contributionMargin}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 font-bold uppercase">Contribution Margin %</span>
                        <p className="text-xl font-black text-teal-450">{beResult.contributionMarginRatio}%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

            </div>
          )}

          {/* Tab 5: Margin Analysis */}
          {currentTab === 'profit' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Inputs */}
              <div className="lg:col-span-5 space-y-6">
                <Card className="border-slate-200/80 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold flex items-center gap-2">
                      <Activity className="h-5 w-5 text-teal-600" />
                      Margin Configurator
                    </CardTitle>
                    <CardDescription className="text-xs">Deconstruct operational receipts and cost structures.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Gross Revenue</Label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-3 text-slate-400 font-bold text-xs">₹</span>
                        <Input
                          type="number"
                          value={pmRevenue}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPmRevenue(Number(e.target.value))}
                          className="pl-7 h-10 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label className="text-xs font-bold text-slate-600 uppercase tracking-wide">COGS</Label>
                        <Input
                          type="number"
                          value={pmCogs}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPmCogs(Number(e.target.value))}
                          className="h-10 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-bold text-slate-600 uppercase tracking-wide">OPEX</Label>
                        <Input
                          type="number"
                          value={pmOpex}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPmOpex(Number(e.target.value))}
                          className="h-10 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Tax &amp; Debt</Label>
                        <Input
                          type="number"
                          value={pmInterestTax}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPmInterestTax(Number(e.target.value))}
                          className="h-10 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Educational Note */}
                <Card className="border-slate-200/80 shadow-sm bg-teal-500/[0.02]">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <BookOpen className="h-4 w-4 text-teal-600" />
                      Advisor Margin Note
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-xs text-slate-500 leading-relaxed">
                    Verify that your **Operating Margin (EBITDA)** is positive. High Gross Margins can hide massive operational overheads in SaaS setups.
                  </CardContent>
                </Card>
              </div>

              {/* Summary and Charts */}
              <div className="lg:col-span-7">
                <Card className="bg-slate-950 text-white border-slate-800 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 h-40 w-40 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
                  
                  <CardHeader className="border-b border-slate-850 pb-4">
                    <CardTitle className="text-lg font-bold text-teal-400">Profit Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent className="p-7 space-y-6">
                    <div className="grid grid-cols-3 gap-6 text-center sm:text-left">
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 font-bold uppercase">Gross Margin</span>
                        <p className="text-xl font-bold text-teal-400">{pmResult.grossMarginPercentage}%</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 font-bold uppercase">Operating Margin</span>
                        <p className="text-xl font-bold text-white">{pmResult.operatingMarginPercentage}%</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 font-bold uppercase">Net Margin</span>
                        <p className="text-xl font-bold text-emerald-400">{pmResult.netMarginPercentage}%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

            </div>
          )}

          {/* Tab 6: Working Capital */}
          {currentTab === 'capital' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Inputs Current Assets */}
              <div className="lg:col-span-3 space-y-6">
                <Card className="border-slate-200/80 shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-bold text-slate-800">Current Assets</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-1">
                      <Label className="text-[10px] font-bold text-slate-500 uppercase">Cash &amp; Equivalents</Label>
                      <Input
                        type="number"
                        value={wcCash}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setWcCash(Number(e.target.value))}
                        className="h-9 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[10px] font-bold text-slate-500 uppercase">Accounts Receivable</Label>
                      <Input
                        type="number"
                        value={wcReceivables}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setWcReceivables(Number(e.target.value))}
                        className="h-9 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[10px] font-bold text-slate-500 uppercase">Inventory Value</Label>
                      <Input
                        type="number"
                        value={wcInventory}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setWcInventory(Number(e.target.value))}
                        className="h-9 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[10px] font-bold text-slate-500 uppercase">Other Liquid Assets</Label>
                      <Input
                        type="number"
                        value={wcOtherAssets}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setWcOtherAssets(Number(e.target.value))}
                        className="h-9 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Inputs Current Liabilities */}
              <div className="lg:col-span-3 space-y-6">
                <Card className="border-slate-200/80 shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-bold text-slate-800">Current Liabilities</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-1">
                      <Label className="text-[10px] font-bold text-slate-500 uppercase">Accounts Payable</Label>
                      <Input
                        type="number"
                        value={wcPayables}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setWcPayables(Number(e.target.value))}
                        className="h-9 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[10px] font-bold text-slate-500 uppercase">Accrued Expenses</Label>
                      <Input
                        type="number"
                        value={wcAccruals}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setWcAccruals(Number(e.target.value))}
                        className="h-9 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[10px] font-bold text-slate-500 uppercase">Short-term Debt</Label>
                      <Input
                        type="number"
                        value={wcShortDebt}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setWcShortDebt(Number(e.target.value))}
                        className="h-9 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[10px] font-bold text-slate-500 uppercase">Other Obligations</Label>
                      <Input
                        type="number"
                        value={wcOtherLiab}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setWcOtherLiab(Number(e.target.value))}
                        className="h-9 border-slate-200 text-xs focus-visible:ring-1 focus-visible:ring-teal-500 rounded-xl"
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Summary Results & Visualizations */}
              <div className="lg:col-span-6 space-y-6">
                <Card className="bg-slate-950 text-white border-slate-800 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 h-40 w-40 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
                  
                  <CardHeader className="border-b border-slate-850 pb-4">
                    <CardTitle className="text-lg font-bold text-teal-400">Solvency Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6">
                    <div className="grid grid-cols-2 gap-6 text-center sm:text-left">
                      <div>
                        <p className="text-[10px] text-slate-500 font-bold uppercase">Net Working Capital</p>
                        <p className={`text-2xl font-black mt-1 ${wcResult.workingCapital >= 0 ? 'text-teal-450' : 'text-red-400'}`}>
                          ₹{wcResult.workingCapital.toLocaleString('en-IN')}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500 font-bold uppercase">Current Ratio</p>
                        <p className="text-2xl font-black mt-1 text-white">{wcResult.currentRatio}</p>
                      </div>
                    </div>

                    {/* Benchmarking Comparison bar */}
                    <div className="pt-4 border-t border-slate-850 space-y-2">
                      <div className="flex justify-between text-[10px] text-slate-450 font-bold">
                        <span>YOUR RATIO vs INDUSTRY BENCHMARK</span>
                        <span className={wcResult.currentRatio >= 1.5 ? 'text-teal-400' : 'text-red-400'}>
                          {wcResult.currentRatio >= 1.5 ? 'Healthy' : 'Below Standard'}
                        </span>
                      </div>
                      <div className="h-4 w-full bg-slate-900 rounded-xl overflow-hidden flex">
                        <div
                          className="bg-teal-500 h-full flex items-center justify-center text-[9px] font-bold text-slate-950 transition-all duration-300"
                          style={{ width: `${Math.min(100, (wcResult.currentRatio / 3.0) * 100)}%` }}
                        >
                          You: {wcResult.currentRatio}
                        </div>
                      </div>
                      <div className="flex justify-between text-[9px] text-slate-500">
                        <span>Min Target: 1.5</span>
                        <span>Industry Avg: 1.8</span>
                        <span>Max Cap: 3.0</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

            </div>
          )}

        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          ADVISORY CTA SECTION
         ════════════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-slate-950 text-white relative border-t border-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_110%,rgba(15,118,110,0.25),transparent)]" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <AnimatedSection>
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                Need a Customized Financial Model?
              </h2>
              <p className="text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
                Our advisory team builds board-ready financial models, valuation templates, forecasting systems, and due diligence workbooks tailored to your business.
              </p>
              <div className="pt-4 flex justify-center">
                <Button
                  onClick={openBooking}
                  className="bg-teal-500 hover:bg-teal-600 text-slate-950 font-extrabold px-10 py-4 rounded-xl shadow-xl shadow-teal-500/10 hover:shadow-2xl hover:shadow-teal-500/20 hover:-translate-y-0.5 transition-all duration-200 h-14 text-base"
                >
                  Book Discovery Session
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};
