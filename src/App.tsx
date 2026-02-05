import { useState } from 'react';
import Header from './components/Header';
import InputCard from './components/InputCard';
import ResultsPanel from './components/ResultsPanel';
import BreakdownTable from './components/BreakdownTable';
import SEOText from './components/SEOText';
import AdContainer from './components/AdContainer';
import Footer from './components/Footer';
import { calculateBudgetAllocation, BudgetAllocationInput } from './logic/budgetAllocationCalculations';

export default function App() {
    const [inputs, setInputs] = useState<BudgetAllocationInput>({ totalBudget: 50000, growthStage: 'growth', channelMix: 'balanced', acquisitionGoal: 'moderate' });
    const result = calculateBudgetAllocation(inputs);
    return (
        <div className="container">
            <Header /><AdContainer slot="top-banner" format="horizontal" /><ResultsPanel result={result} /><InputCard inputs={inputs} setInputs={setInputs} /><BreakdownTable result={result} /><AdContainer slot="mid-content" format="rectangle" /><SEOText /><Footer /><AdContainer slot="sticky-footer" format="horizontal" sticky />
        </div>
    );
}
