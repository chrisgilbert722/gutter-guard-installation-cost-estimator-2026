import { GutterGuardInput } from '../logic/gutterGuardCalculations';

interface InputCardProps {
    values: GutterGuardInput;
    onChange: (values: GutterGuardInput) => void;
}

export default function InputCard({ values, onChange }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div>
                    <label htmlFor="linearFeet">Total Gutter Length (linear ft)</label>
                    <input
                        type="number"
                        id="linearFeet"
                        min="20"
                        max="1000"
                        value={values.linearFeet}
                        onChange={(e) => onChange({ ...values, linearFeet: Number(e.target.value) })}
                    />
                </div>
                <div>
                    <label htmlFor="guardType">Guard Type</label>
                    <select
                        id="guardType"
                        value={values.guardType}
                        onChange={(e) => onChange({ ...values, guardType: e.target.value as GutterGuardInput['guardType'] })}
                    >
                        <option value="mesh-screen">Basic Mesh Screen</option>
                        <option value="micro-mesh">Micro-Mesh</option>
                        <option value="reverse-curve">Reverse Curve / Surface Tension</option>
                        <option value="foam-insert">Foam Insert</option>
                        <option value="brush-insert">Brush Insert</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="stories">Home Stories</label>
                    <select
                        id="stories"
                        value={values.stories}
                        onChange={(e) => onChange({ ...values, stories: e.target.value as GutterGuardInput['stories'] })}
                    >
                        <option value="1">1 Story</option>
                        <option value="2">2 Stories</option>
                        <option value="3+">3+ Stories</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="gutterCondition">Current Gutter Condition</label>
                    <select
                        id="gutterCondition"
                        value={values.gutterCondition}
                        onChange={(e) => onChange({ ...values, gutterCondition: e.target.value as GutterGuardInput['gutterCondition'] })}
                    >
                        <option value="good">Good (Ready for guards)</option>
                        <option value="needs-cleaning">Needs Cleaning</option>
                        <option value="needs-repair">Needs Minor Repair</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="installation">Installation Method</label>
                    <select
                        id="installation"
                        value={values.installation}
                        onChange={(e) => onChange({ ...values, installation: e.target.value as GutterGuardInput['installation'] })}
                    >
                        <option value="professional">Professional Installation</option>
                        <option value="diy">DIY (Materials Only)</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="complexity">Roof/Gutter Complexity</label>
                    <select
                        id="complexity"
                        value={values.complexity}
                        onChange={(e) => onChange({ ...values, complexity: e.target.value as GutterGuardInput['complexity'] })}
                    >
                        <option value="simple">Simple (straight runs)</option>
                        <option value="moderate">Moderate (some corners)</option>
                        <option value="complex">Complex (many corners, angles)</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="region">Location / Labor Cost</label>
                    <select
                        id="region"
                        value={values.region}
                        onChange={(e) => onChange({ ...values, region: e.target.value as GutterGuardInput['region'] })}
                    >
                        <option value="low">Low Cost Area</option>
                        <option value="average">Average Cost Area</option>
                        <option value="high">High Cost Area</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
