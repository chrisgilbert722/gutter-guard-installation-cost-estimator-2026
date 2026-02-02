export interface GutterGuardInput {
    linearFeet: number;
    guardType: 'mesh-screen' | 'micro-mesh' | 'reverse-curve' | 'foam-insert' | 'brush-insert';
    stories: '1' | '2' | '3+';
    gutterCondition: 'good' | 'needs-cleaning' | 'needs-repair';
    installation: 'diy' | 'professional';
    complexity: 'simple' | 'moderate' | 'complex';
    region: 'low' | 'average' | 'high';
}

export interface GutterGuardResult {
    totalLow: number;
    totalHigh: number;
    materialsLow: number;
    materialsHigh: number;
    laborLow: number;
    laborHigh: number;
    prepWorkLow: number;
    prepWorkHigh: number;
    guardTypeLabel: string;
    installTimeframe: string;
    maintenanceNote: string;
}

export function calculateGutterGuardCost(input: GutterGuardInput): GutterGuardResult {
    // Base cost per linear foot by guard type (materials only for DIY, installed for professional)
    const guardTypeCosts: Record<string, { matLow: number; matHigh: number; installLow: number; installHigh: number; label: string; maintenance: string }> = {
        'mesh-screen': {
            matLow: 1, matHigh: 3,
            installLow: 3, installHigh: 7,
            label: 'Basic Mesh Screen',
            maintenance: 'Clean 1-2x yearly; may need replacement every 5-10 years'
        },
        'micro-mesh': {
            matLow: 4, matHigh: 8,
            installLow: 8, installHigh: 15,
            label: 'Micro-Mesh',
            maintenance: 'Minimal maintenance; occasional debris brushing; 20+ year lifespan'
        },
        'reverse-curve': {
            matLow: 5, matHigh: 10,
            installLow: 15, installHigh: 25,
            label: 'Reverse Curve / Surface Tension',
            maintenance: 'Very low maintenance; professional cleaning every 2-3 years recommended'
        },
        'foam-insert': {
            matLow: 2, matHigh: 4,
            installLow: 4, installHigh: 8,
            label: 'Foam Insert',
            maintenance: 'Replace every 3-5 years; can retain moisture and seeds'
        },
        'brush-insert': {
            matLow: 2, matHigh: 5,
            installLow: 3, installHigh: 6,
            label: 'Brush Insert',
            maintenance: 'Remove and clean annually; replace every 5-8 years'
        }
    };

    // Stories multiplier (for professional installation)
    const storiesMultipliers: Record<string, number> = {
        '1': 1.0,
        '2': 1.20,
        '3+': 1.40
    };

    // Complexity multiplier
    const complexityMultipliers: Record<string, number> = {
        'simple': 1.0,
        'moderate': 1.10,
        'complex': 1.25
    };

    // Region multiplier
    const regionMultipliers: Record<string, number> = {
        'low': 1.0,
        'average': 1.15,
        'high': 1.30
    };

    // Gutter condition prep costs (per LF)
    const conditionCosts: Record<string, { low: number; high: number }> = {
        'good': { low: 0, high: 0 },
        'needs-cleaning': { low: 1, high: 2 },
        'needs-repair': { low: 2, high: 5 }
    };

    const lf = input.linearFeet;
    const guardCost = guardTypeCosts[input.guardType];
    const storiesMult = storiesMultipliers[input.stories];
    const complexityMult = complexityMultipliers[input.complexity];
    const regionMult = regionMultipliers[input.region];
    const prepCost = conditionCosts[input.gutterCondition];

    let materialsLow: number;
    let materialsHigh: number;
    let laborLow: number;
    let laborHigh: number;

    if (input.installation === 'diy') {
        // DIY: Materials only, no labor multipliers
        materialsLow = Math.round(guardCost.matLow * lf);
        materialsHigh = Math.round(guardCost.matHigh * lf);
        laborLow = 0;
        laborHigh = 0;
    } else {
        // Professional: Full installed price with multipliers
        const baseLow = guardCost.installLow * lf;
        const baseHigh = guardCost.installHigh * lf;

        const combinedMult = storiesMult * complexityMult * regionMult;
        const adjustedLow = baseLow * combinedMult;
        const adjustedHigh = baseHigh * combinedMult;

        // Split into materials (~35%) and labor (~65%)
        materialsLow = Math.round(adjustedLow * 0.35);
        materialsHigh = Math.round(adjustedHigh * 0.35);
        laborLow = Math.round(adjustedLow * 0.65);
        laborHigh = Math.round(adjustedHigh * 0.65);
    }

    // Prep work costs
    const prepWorkLow = Math.round(prepCost.low * lf);
    const prepWorkHigh = Math.round(prepCost.high * lf);

    // Total
    const totalLow = materialsLow + laborLow + prepWorkLow;
    const totalHigh = materialsHigh + laborHigh + prepWorkHigh;

    // Install timeframe
    let installTimeframe: string;
    if (input.installation === 'diy') {
        if (lf <= 100) {
            installTimeframe = '2–4 hours (DIY)';
        } else if (lf <= 200) {
            installTimeframe = '4–8 hours (DIY)';
        } else {
            installTimeframe = '1–2 days (DIY)';
        }
    } else {
        if (lf <= 150) {
            installTimeframe = '2–4 hours';
        } else if (lf <= 300) {
            installTimeframe = '4–6 hours';
        } else {
            installTimeframe = '1 day';
        }
    }

    return {
        totalLow,
        totalHigh,
        materialsLow,
        materialsHigh,
        laborLow,
        laborHigh,
        prepWorkLow,
        prepWorkHigh,
        guardTypeLabel: guardCost.label,
        installTimeframe,
        maintenanceNote: guardCost.maintenance
    };
}
