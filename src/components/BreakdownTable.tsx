import { GutterGuardResult } from '../logic/gutterGuardCalculations';

interface BreakdownTableProps {
    result: GutterGuardResult;
}

export default function BreakdownTable({ result }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Category</th>
                        <th>Low Estimate</th>
                        <th>High Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Materials (Guards)</td>
                        <td>{formatCurrency(result.materialsLow)}</td>
                        <td>{formatCurrency(result.materialsHigh)}</td>
                    </tr>
                    <tr>
                        <td>Labor</td>
                        <td>{formatCurrency(result.laborLow)}</td>
                        <td>{formatCurrency(result.laborHigh)}</td>
                    </tr>
                    <tr>
                        <td>Prep Work (Cleaning/Repair)</td>
                        <td>{formatCurrency(result.prepWorkLow)}</td>
                        <td>{formatCurrency(result.prepWorkHigh)}</td>
                    </tr>
                    <tr style={{ fontWeight: 600 }}>
                        <td>Total Estimated Cost</td>
                        <td>{formatCurrency(result.totalLow)}</td>
                        <td>{formatCurrency(result.totalHigh)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
