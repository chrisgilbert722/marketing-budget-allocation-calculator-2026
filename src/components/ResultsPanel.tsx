import { BudgetAllocationResult } from '../logic/budgetAllocationCalculations';
interface ResultsPanelProps { result: BudgetAllocationResult; }
const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
export default function ResultsPanel({ result }: ResultsPanelProps) {
    return (
        <div className="results-panel">
            <h2>Recommended Budget Allocation</h2>
            <div className="hero-number">{fmt(result.paidSpendLow)} – {fmt(result.paidSpendHigh)}</div>
            <div className="hero-label">Paid channel allocation range</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{fmt(result.organicSpendLow)} – {fmt(result.organicSpendHigh)}</div><div className="stat-label">Organic Channels</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.brandSpendLow)} – {fmt(result.brandSpendHigh)}</div><div className="stat-label">Brand Building</div></div>
                <div className="secondary-stat"><div className="stat-value">{result.riskConcentrationLow.toFixed(0)}% – {result.riskConcentrationHigh.toFixed(0)}%</div><div className="stat-label">Risk Concentration</div></div>
            </div>
        </div>
    );
}
