import { GutterGuardResult } from '../logic/gutterGuardCalculations';

interface ResultsPanelProps {
    result: GutterGuardResult;
}

export default function ResultsPanel({ result }: ResultsPanelProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    return (
        <div className="card" style={{ background: 'var(--color-accent)', color: 'white' }}>
            <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: 'var(--space-2)' }}>
                    Estimated Gutter Guard Installation Cost
                </p>
                <p style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
                    {formatCurrency(result.totalLow)} – {formatCurrency(result.totalHigh)}
                </p>
                <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>
                    {result.guardTypeLabel}
                </p>
                <p style={{ fontSize: '0.875rem', opacity: 0.9, marginTop: 'var(--space-2)' }}>
                    Typical Install Time: {result.installTimeframe}
                </p>
                <p style={{ fontSize: '0.75rem', opacity: 0.8, marginTop: 'var(--space-2)' }}>
                    {result.maintenanceNote}
                </p>
            </div>
        </div>
    );
}
