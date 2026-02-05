export interface BudgetAllocationInput {
  totalBudget: number;
  growthStage: string;
  channelMix: string;
  acquisitionGoal: string;
}

export interface BudgetAllocationResult {
  paidSpendLow: number;
  paidSpendHigh: number;
  organicSpendLow: number;
  organicSpendHigh: number;
  brandSpendLow: number;
  brandSpendHigh: number;
  riskConcentrationLow: number;
  riskConcentrationHigh: number;
  breakdown: { label: string; valueLow: string; valueHigh: string }[];
}

const STAGE_WEIGHTS: Record<string, { paid: [number, number]; organic: [number, number]; brand: [number, number] }> = {
  'startup': { paid: [0.50, 0.65], organic: [0.20, 0.30], brand: [0.10, 0.20] },
  'growth': { paid: [0.40, 0.55], organic: [0.25, 0.35], brand: [0.15, 0.25] },
  'mature': { paid: [0.25, 0.40], organic: [0.30, 0.40], brand: [0.25, 0.35] },
  'enterprise': { paid: [0.20, 0.35], organic: [0.30, 0.40], brand: [0.30, 0.40] },
};

const MIX_ADJUSTMENTS: Record<string, { paid: number; organic: number; brand: number }> = {
  'paid-heavy': { paid: 1.15, organic: 0.85, brand: 0.90 },
  'balanced': { paid: 1.0, organic: 1.0, brand: 1.0 },
  'organic-heavy': { paid: 0.80, organic: 1.20, brand: 1.05 },
  'brand-heavy': { paid: 0.85, organic: 0.90, brand: 1.25 },
};

const GOAL_MULTIPLIERS: Record<string, number> = {
  'conservative': 0.90,
  'moderate': 1.0,
  'aggressive': 1.10,
  'hyper-growth': 1.20,
};

export function calculateBudgetAllocation(input: BudgetAllocationInput): BudgetAllocationResult {
  const stage = STAGE_WEIGHTS[input.growthStage] ?? STAGE_WEIGHTS['growth']!;
  const mix = MIX_ADJUSTMENTS[input.channelMix] ?? MIX_ADJUSTMENTS['balanced']!;
  const goalMult = GOAL_MULTIPLIERS[input.acquisitionGoal] ?? 1.0;

  const paidPctLow = Math.min(stage.paid[0] * mix.paid * goalMult, 0.85);
  const paidPctHigh = Math.min(stage.paid[1] * mix.paid * goalMult, 0.85);
  const organicPctLow = stage.organic[0] * mix.organic;
  const organicPctHigh = stage.organic[1] * mix.organic;
  const brandPctLow = stage.brand[0] * mix.brand;
  const brandPctHigh = stage.brand[1] * mix.brand;

  const paidSpendLow = input.totalBudget * paidPctLow;
  const paidSpendHigh = input.totalBudget * paidPctHigh;
  const organicSpendLow = input.totalBudget * organicPctLow;
  const organicSpendHigh = input.totalBudget * organicPctHigh;
  const brandSpendLow = input.totalBudget * brandPctLow;
  const brandSpendHigh = input.totalBudget * brandPctHigh;

  const maxChannelLow = Math.max(paidPctLow, organicPctLow, brandPctLow);
  const maxChannelHigh = Math.max(paidPctHigh, organicPctHigh, brandPctHigh);
  const riskConcentrationLow = maxChannelLow * 100;
  const riskConcentrationHigh = maxChannelHigh * 100;

  const breakdown: BudgetAllocationResult['breakdown'] = [
    { label: 'Total Marketing Budget', valueLow: fmt(input.totalBudget), valueHigh: fmt(input.totalBudget) },
    { label: 'Paid Channels', valueLow: `${fmt(paidSpendLow)} (${(paidPctLow * 100).toFixed(0)}%)`, valueHigh: `${fmt(paidSpendHigh)} (${(paidPctHigh * 100).toFixed(0)}%)` },
    { label: 'Organic Channels', valueLow: `${fmt(organicSpendLow)} (${(organicPctLow * 100).toFixed(0)}%)`, valueHigh: `${fmt(organicSpendHigh)} (${(organicPctHigh * 100).toFixed(0)}%)` },
    { label: 'Brand Building', valueLow: `${fmt(brandSpendLow)} (${(brandPctLow * 100).toFixed(0)}%)`, valueHigh: `${fmt(brandSpendHigh)} (${(brandPctHigh * 100).toFixed(0)}%)` },
    { label: 'Risk Concentration', valueLow: `${riskConcentrationLow.toFixed(0)}%`, valueHigh: `${riskConcentrationHigh.toFixed(0)}%` },
  ];

  return { paidSpendLow, paidSpendHigh, organicSpendLow, organicSpendHigh, brandSpendLow, brandSpendHigh, riskConcentrationLow, riskConcentrationHigh, breakdown };
}

function fmt(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}
