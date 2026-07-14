export interface GSTResult {
  originalAmount: number;
  gstAmount: number;
  totalAmount: number;
  cgst: number;
  sgst: number;
}

export interface EMIResult {
  monthlyPayment: number;
  totalInterest: number;
  totalPayment: number;
  amortizationSchedule: {
    month: number;
    principalPaid: number;
    interestPaid: number;
    remainingBalance: number;
  }[];
}

export interface BusinessLoanResult extends EMIResult {
  processingFeeAmount: number;
  effectiveAPR: number;
}

export interface BreakevenResult {
  breakevenUnits: number;
  breakevenRevenue: number;
  contributionMargin: number;
  contributionMarginRatio: number;
}

export interface MarginResult {
  grossProfit: number;
  grossMarginPercentage: number;
  operatingProfit: number;
  operatingMarginPercentage: number;
  netProfit: number;
  netMarginPercentage: number;
}

export interface WorkingCapitalResult {
  workingCapital: number;
  currentRatio: number;
}

// 1. GST Calculator
export const calculateGST = (amount: number, rate: number, isInclusive: boolean): GSTResult => {
  let originalAmount = 0;
  let gstAmount = 0;
  let totalAmount = 0;

  if (isInclusive) {
    totalAmount = amount;
    originalAmount = amount / (1 + rate / 100);
    gstAmount = totalAmount - originalAmount;
  } else {
    originalAmount = amount;
    gstAmount = (amount * rate) / 100;
    totalAmount = originalAmount + gstAmount;
  }

  return {
    originalAmount: Math.round(originalAmount * 100) / 100,
    gstAmount: Math.round(gstAmount * 100) / 100,
    totalAmount: Math.round(totalAmount * 100) / 100,
    cgst: Math.round((gstAmount / 2) * 100) / 100,
    sgst: Math.round((gstAmount / 2) * 100) / 100,
  };
};

// 2. EMI Calculator
export const calculateEMI = (principal: number, annualRate: number, tenureMonths: number): EMIResult => {
  const monthlyRate = annualRate / 12 / 100;
  let monthlyPayment = 0;

  if (monthlyRate === 0) {
    monthlyPayment = principal / tenureMonths;
  } else {
    monthlyPayment = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) / 
                     (Math.pow(1 + monthlyRate, tenureMonths) - 1);
  }

  const totalPayment = monthlyPayment * tenureMonths;
  const totalInterest = totalPayment - principal;

  const amortizationSchedule = [];
  let balance = principal;

  for (let i = 1; i <= tenureMonths; i++) {
    const interestPaid = balance * monthlyRate;
    const principalPaid = monthlyPayment - interestPaid;
    balance = balance - principalPaid;

    amortizationSchedule.push({
      month: i,
      principalPaid: Math.max(0, Math.round(principalPaid * 100) / 100),
      interestPaid: Math.max(0, Math.round(interestPaid * 100) / 100),
      remainingBalance: Math.max(0, Math.round(balance * 100) / 100),
    });
  }

  return {
    monthlyPayment: Math.round(monthlyPayment * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalPayment: Math.round(totalPayment * 100) / 100,
    amortizationSchedule,
  };
};

// 3. Business Loan Calculator
export const calculateBusinessLoan = (
  principal: number,
  annualRate: number,
  tenureMonths: number,
  processingFeePercent: number
): BusinessLoanResult => {
  const emiResult = calculateEMI(principal, annualRate, tenureMonths);
  const processingFeeAmount = (principal * processingFeePercent) / 100;
  
  // Dynamic estimation of Effective Annual Percentage Rate (APR) based on net cash flow
  // Net cash received = principal - fee
  // Total cash paid = EMI * tenureMonths
  const netPrincipal = principal - processingFeeAmount;
  
  // Approximate APR calculation
  const totalCost = emiResult.totalPayment + processingFeeAmount;
  const simpleInterestRate = ((totalCost - netPrincipal) / netPrincipal) / (tenureMonths / 12) * 100;
  
  return {
    ...emiResult,
    processingFeeAmount: Math.round(processingFeeAmount * 100) / 100,
    effectiveAPR: Math.round(simpleInterestRate * 100) / 100,
  };
};

// 4. Break-even Calculator
export const calculateBreakeven = (
  fixedCosts: number,
  variableCostPerUnit: number,
  sellingPricePerUnit: number
): BreakevenResult => {
  const contributionMargin = sellingPricePerUnit - variableCostPerUnit;
  const contributionMarginRatio = sellingPricePerUnit > 0 ? contributionMargin / sellingPricePerUnit : 0;
  
  const breakevenUnits = contributionMargin > 0 ? fixedCosts / contributionMargin : 0;
  const breakevenRevenue = contributionMarginRatio > 0 ? fixedCosts / contributionMarginRatio : 0;

  return {
    breakevenUnits: Math.round(breakevenUnits),
    breakevenRevenue: Math.round(breakevenRevenue * 100) / 100,
    contributionMargin: Math.round(contributionMargin * 100) / 100,
    contributionMarginRatio: Math.round(contributionMarginRatio * 10000) / 100, // percentage representation
  };
};

// 5. Profit Margin Calculator
export const calculateProfitMargin = (
  revenue: number,
  cogs: number,
  operatingExpenses: number,
  taxInterest: number
): MarginResult => {
  const grossProfit = revenue - cogs;
  const grossMarginPercentage = revenue > 0 ? (grossProfit / revenue) * 100 : 0;

  const operatingProfit = grossProfit - operatingExpenses;
  const operatingMarginPercentage = revenue > 0 ? (operatingProfit / revenue) * 100 : 0;

  const netProfit = operatingProfit - taxInterest;
  const netMarginPercentage = revenue > 0 ? (netProfit / revenue) * 100 : 0;

  return {
    grossProfit: Math.round(grossProfit * 100) / 100,
    grossMarginPercentage: Math.round(grossMarginPercentage * 100) / 100,
    operatingProfit: Math.round(operatingProfit * 100) / 100,
    operatingMarginPercentage: Math.round(operatingMarginPercentage * 100) / 100,
    netProfit: Math.round(netProfit * 100) / 100,
    netMarginPercentage: Math.round(netMarginPercentage * 100) / 100,
  };
};

// 6. Working Capital Calculator
export const calculateWorkingCapital = (
  currentAssets: {
    cash: number;
    receivables: number;
    inventory: number;
    other: number;
  },
  currentLiabilities: {
    payables: number;
    accruals: number;
    shortTermDebt: number;
    other: number;
  }
): WorkingCapitalResult => {
  const totalAssets = currentAssets.cash + currentAssets.receivables + currentAssets.inventory + currentAssets.other;
  const totalLiabilities = currentLiabilities.payables + currentLiabilities.accruals + currentLiabilities.shortTermDebt + currentLiabilities.other;
  
  const workingCapital = totalAssets - totalLiabilities;
  const currentRatio = totalLiabilities > 0 ? totalAssets / totalLiabilities : 0;

  return {
    workingCapital: Math.round(workingCapital * 100) / 100,
    currentRatio: Math.round(currentRatio * 100) / 100,
  };
};
