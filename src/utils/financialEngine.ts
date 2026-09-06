export type CreditTier = '750+' | '700-749' | 'sub-700' | 'unknown';

export interface BorrowerInputs {
  netMonthlyIncome: number;
  currentMonthlyEmis: number;
  mandatoryLivingExpenses: number;
  requestedLoanAmount: number;
  creditTier: CreditTier;
  tenureMonths?: number; // Defaults to 48 months
}

export type VerdictType = 'CLEAR_TO_BORROW' | 'BORROW_LESS' | 'DO_NOT_BORROW';

export interface RateBand {
  minRate: number;
  maxRate: number;
  baseRate: number;
  processingFeePct: number;
  allInApr: number;
  tierLabel: string;
}

export interface StressTestResult {
  passed: boolean;
  stressedIncome: number;
  totalCommitments: number;
  remainingSurplus: number;
  percentageDrop: number;
  explanation: string;
}

export interface EvaluationResult {
  // Capacity Outputs
  bankFoirPct: number; // 50% or 60%
  bankMaxAllowableTotalEmi: number;
  bankMaxNewEmi: number;
  bankSanctionLimit: number;

  emergencyBuffer: number; // 15% of net income
  borrowerTotalCommitted: number;
  borrowerSafeMonthlyCapacity: number;
  borrowerSafeLimit: number;

  // Loan & EMI Outputs
  tenureMonths: number;
  requestedLoanEmi: number;
  currentFoirPct: number;
  projectedFoirPct: number;

  // Rate & APR Outputs
  rates: RateBand;

  // Stress Test
  stressTest: StressTestResult;

  // Verdict
  verdict: VerdictType;
  verdictHeadline: string;
  verdictReason: string;

  // Negotiation Card Details
  negotiationPoints: [string, string, string];
  verbatimScript: string;
  memoReference: string;
}

/**
 * Formats a number to Indian Rupee denomination (e.g. 1,20,000 or 45,00,000)
 */
export function formatINR(num: number): string {
  if (isNaN(num) || num === null || num === undefined) return '0';
  const rounded = Math.round(num).toString();
  const lastThree = rounded.substring(rounded.length - 3);
  const otherNumbers = rounded.substring(0, rounded.length - 3);
  return otherNumbers !== ''
    ? otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + lastThree
    : lastThree;
}

/**
 * Parses user formatted string like "1,20,000" or "4500000" back to number
 */
export function parseFormattedINR(str: string): number {
  if (!str) return 0;
  return parseInt(str.toString().replace(/[^0-9]/g, ''), 10) || 0;
}

/**
 * Standard reducing balance Monthly EMI calculation formula
 * E = [P * r * (1 + r)^n] / [(1 + r)^n - 1]
 */
export function calculateMonthlyEMI(
  principal: number,
  annualRatePct: number,
  months: number
): number {
  if (principal <= 0 || annualRatePct <= 0 || months <= 0) return 0;
  const monthlyRate = annualRatePct / 100 / 12;
  const factor = Math.pow(1 + monthlyRate, months);
  const emi = (principal * monthlyRate * factor) / (factor - 1);
  return Math.round(emi);
}

/**
 * Reverse calculate loan principal from a given target monthly EMI
 */
export function calculatePrincipalFromEMI(
  targetEmi: number,
  annualRatePct: number,
  months: number
): number {
  if (targetEmi <= 0 || annualRatePct <= 0 || months <= 0) return 0;
  const monthlyRate = annualRatePct / 100 / 12;
  const factor = Math.pow(1 + monthlyRate, months);
  const principal = (targetEmi * (factor - 1)) / (monthlyRate * factor);
  return Math.round(principal);
}

/**
 * Rate Matrix & All-in APR Calculator
 * Processing fee amortized over standard 48-month tenure
 */
export function getRateBand(tier: CreditTier, months = 48): RateBand {
  let minRate: number;
  let maxRate: number;
  let baseRate: number;
  let processingFeePct: number;
  let tierLabel: string;

  switch (tier) {
    case '750+':
      minRate = 10.5;
      maxRate = 12.0;
      baseRate = 10.75;
      processingFeePct = 1.0;
      tierLabel = 'Prime Corporate (750+)';
      break;
    case '700-749':
      minRate = 12.5;
      maxRate = 14.5;
      baseRate = 13.0;
      processingFeePct = 1.5;
      tierLabel = 'Good Standing (700–749)';
      break;
    case 'sub-700':
      minRate = 16.0;
      maxRate = 20.0;
      baseRate = 17.5;
      processingFeePct = 2.5;
      tierLabel = 'Sub-Prime High Spread (<700)';
      break;
    case 'unknown':
    default:
      minRate = 13.5;
      maxRate = 15.5;
      baseRate = 14.0;
      processingFeePct = 2.0;
      tierLabel = 'Market Median (Unrated/Average)';
      break;
  }

  // Annualized impact of processing fee over tenure in years
  const tenureYears = months / 12;
  const amortizedFeeAnnualized = processingFeePct / tenureYears;
  const allInApr = +(baseRate + amortizedFeeAnnualized).toFixed(2);

  return {
    minRate,
    maxRate,
    baseRate,
    processingFeePct,
    allInApr,
    tierLabel,
  };
}

/**
 * Dynamic Pure Evaluation Engine
 * Zero hardcoded outcomes — entirely derived from user financial inputs
 */
export function evaluateBorrowerProfile(inputs: BorrowerInputs): EvaluationResult {
  const {
    netMonthlyIncome,
    currentMonthlyEmis,
    mandatoryLivingExpenses,
    requestedLoanAmount,
    creditTier,
  } = inputs;

  const tenureMonths = inputs.tenureMonths || 48;
  const rates = getRateBand(creditTier, tenureMonths);

  // 1. Bank's Max Capacity:
  // 50% FOIR for incomes < ₹50k, 60% FOIR for incomes >= ₹50k
  const bankFoirPct = netMonthlyIncome < 50000 ? 50 : 60;
  const bankMaxAllowableTotalEmi = Math.round(netMonthlyIncome * (bankFoirPct / 100));
  const bankMaxNewEmi = Math.max(0, bankMaxAllowableTotalEmi - currentMonthlyEmis);
  const bankSanctionLimit = calculatePrincipalFromEMI(
    bankMaxNewEmi,
    rates.baseRate,
    tenureMonths
  );

  // 2. Borrower's Safe Capacity:
  // (Net Income) - (Existing EMIs + Living Expenses + 15% emergency buffer)
  const emergencyBuffer = Math.round(netMonthlyIncome * 0.15);
  const borrowerTotalCommitted =
    currentMonthlyEmis + mandatoryLivingExpenses + emergencyBuffer;
  const borrowerSafeMonthlyCapacity = Math.round(netMonthlyIncome - borrowerTotalCommitted);

  const borrowerSafeLimit =
    borrowerSafeMonthlyCapacity > 0
      ? calculatePrincipalFromEMI(borrowerSafeMonthlyCapacity, rates.baseRate, tenureMonths)
      : 0;

  // 3. Requested Loan EMI & FOIR ratios
  const requestedLoanEmi = calculateMonthlyEMI(
    requestedLoanAmount,
    rates.baseRate,
    tenureMonths
  );

  const safeIncome = netMonthlyIncome > 0 ? netMonthlyIncome : 1;
  const currentFoirPct = +((currentMonthlyEmis / safeIncome) * 100).toFixed(1);
  const projectedFoirPct = +(
    ((currentMonthlyEmis + requestedLoanEmi) / safeIncome) *
    100
  ).toFixed(1);

  // 4. Stress Test: Income drops by 15%
  const percentageDrop = 15;
  const stressedIncome = Math.round(netMonthlyIncome * (1 - percentageDrop / 100));
  const totalCommitmentsWithNewLoan =
    currentMonthlyEmis + requestedLoanEmi + mandatoryLivingExpenses;
  const remainingSurplus = stressedIncome - totalCommitmentsWithNewLoan;
  const stressPassed = remainingSurplus >= 0;

  const stressTestExplanation = stressPassed
    ? `If your monthly income declines by 15% to ₹${formatINR(
        stressedIncome
      )}, your household will still retain a surplus cushion of ₹${formatINR(
        remainingSurplus
      )}/mo after paying all living costs and the new EMI.`
    : `A 15% income contraction to ₹${formatINR(
        stressedIncome
      )} would push your budget into a deficit of -₹${formatINR(
        Math.abs(remainingSurplus)
      )}/mo. You would need to dip into savings to service this loan.`;

  const stressTest: StressTestResult = {
    passed: stressPassed,
    stressedIncome,
    totalCommitments: totalCommitmentsWithNewLoan,
    remainingSurplus,
    percentageDrop,
    explanation: stressTestExplanation,
  };

  // 5. Dynamic Verdict Logic:
  let verdict: VerdictType;
  let verdictHeadline: string;
  let verdictReason: string;

  if (borrowerSafeMonthlyCapacity <= 0) {
    verdict = 'DO_NOT_BORROW';
    verdictHeadline = 'Do Not Borrow — Budget Exhaustion';
    verdictReason = `Your current EMIs (₹${formatINR(
      currentMonthlyEmis
    )}) and living expenses (₹${formatINR(
      mandatoryLivingExpenses
    )}) plus essential 15% emergency reserve (₹${formatINR(
      emergencyBuffer
    )}) already consume ${((borrowerTotalCommitted / safeIncome) * 100).toFixed(
      1
    )}% of your income. Taking any new debt introduces critical default risk.`;
  } else if (requestedLoanEmi > borrowerSafeMonthlyCapacity) {
    verdict = 'BORROW_LESS';
    verdictHeadline = 'Borrow Less — EMI Exceeds Safe Cushion';
    verdictReason = `Requested loan of ₹${formatINR(
      requestedLoanAmount
    )} demands an EMI of ₹${formatINR(
      requestedLoanEmi
    )}/mo, which exceeds your calculated safe surplus ceiling of ₹${formatINR(
      borrowerSafeMonthlyCapacity
    )}/mo. We recommend capping your loan to ₹${formatINR(
      borrowerSafeLimit
    )} to protect household solvency.`;
  } else {
    verdict = 'CLEAR_TO_BORROW';
    verdictHeadline = 'Clear to Borrow — Prudent Financial Capacity';
    verdictReason = `Your requested loan installment of ₹${formatINR(
      requestedLoanEmi
    )}/mo comfortably fits within your available safe capacity of ₹${formatINR(
      borrowerSafeMonthlyCapacity
    )}/mo. Total projected FOIR remains disciplined at ${projectedFoirPct}%, maintaining your 15% emergency liquidity reserve.`;
  }

  // 6. Negotiation Card Data Generation
  const memoRef = `MANDATE-${Math.floor(1000 + Math.random() * 9000)}-${tenureMonths}M`;

  const negotiationPoints: [string, string, string] = [
    `Low Risk FOIR: Proposed loan installment brings total household FOIR to ${projectedFoirPct}%, well under the bank's maximum allowable threshold of ${bankFoirPct}%.`,
    `Ring-Fenced Solvency: Borrower maintains a strict ₹${formatINR(
      emergencyBuffer
    )}/mo (15%) liquid emergency cushion, proving high resilience against unexpected financial shocks.`,
    `Credit Spread Discipline: Credit profile (${rates.tierLabel}) warrants benchmark corridor of ${rates.minRate}%–${rates.maxRate}%, with administrative fee strictly capped at ${rates.processingFeePct}%.`,
  ];

  const verbatimScript = `"I am applying for a sanction of ₹${formatINR(
    requestedLoanAmount
  )} over ${tenureMonths} months. Based on verified monthly cashflow, my total debt-to-income ratio is ${projectedFoirPct}%, which complies with RBI prudent underwriting. My credit profile falls under ${rates.tierLabel}, qualifying for your prime corridor of ${rates.minRate}% to ${rates.maxRate}% with processing fees capped at ${rates.processingFeePct}%. I am ready to formalize if these terms are matched."`;

  return {
    bankFoirPct,
    bankMaxAllowableTotalEmi,
    bankMaxNewEmi,
    bankSanctionLimit,
    emergencyBuffer,
    borrowerTotalCommitted,
    borrowerSafeMonthlyCapacity,
    borrowerSafeLimit,
    tenureMonths,
    requestedLoanEmi,
    currentFoirPct,
    projectedFoirPct,
    rates,
    stressTest,
    verdict,
    verdictHeadline,
    verdictReason,
    negotiationPoints,
    verbatimScript,
    memoReference: memoRef,
  };
}
