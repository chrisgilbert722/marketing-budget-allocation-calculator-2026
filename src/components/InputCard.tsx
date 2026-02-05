import { BudgetAllocationInput } from '../logic/budgetAllocationCalculations';

interface InputCardProps { inputs: BudgetAllocationInput; setInputs: React.Dispatch<React.SetStateAction<BudgetAllocationInput>>; }

export default function InputCard({ inputs, setInputs }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group"><label>Total Marketing Budget ($)</label><input type="number" min="0" step="5000" value={inputs.totalBudget} onChange={e => setInputs(prev => ({ ...prev, totalBudget: Number(e.target.value) }))} /></div>
                <div className="input-group"><label>Growth Stage</label>
                    <select value={inputs.growthStage} onChange={e => setInputs(prev => ({ ...prev, growthStage: e.target.value }))}>
                        <option value="startup">Startup / Pre-Revenue</option>
                        <option value="growth">Growth Stage</option>
                        <option value="mature">Mature / Established</option>
                        <option value="enterprise">Enterprise</option>
                    </select>
                </div>
                <div className="input-group"><label>Channel Mix Preference</label>
                    <select value={inputs.channelMix} onChange={e => setInputs(prev => ({ ...prev, channelMix: e.target.value }))}>
                        <option value="paid-heavy">Paid-Heavy</option>
                        <option value="balanced">Balanced</option>
                        <option value="organic-heavy">Organic-Heavy</option>
                        <option value="brand-heavy">Brand-Heavy</option>
                    </select>
                </div>
                <div className="input-group"><label>Customer Acquisition Goal</label>
                    <select value={inputs.acquisitionGoal} onChange={e => setInputs(prev => ({ ...prev, acquisitionGoal: e.target.value }))}>
                        <option value="conservative">Conservative</option>
                        <option value="moderate">Moderate</option>
                        <option value="aggressive">Aggressive</option>
                        <option value="hyper-growth">Hyper-Growth</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
