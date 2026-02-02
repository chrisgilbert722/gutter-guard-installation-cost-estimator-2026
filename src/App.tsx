import { useState } from 'react';
import Header from './components/Header';
import InputCard from './components/InputCard';
import ResultsPanel from './components/ResultsPanel';
import AdContainer from './components/AdContainer';
import BreakdownTable from './components/BreakdownTable';
import SEOText from './components/SEOText';
import Footer from './components/Footer';
import { GutterGuardInput, calculateGutterGuardCost } from './logic/gutterGuardCalculations';

const defaultValues: GutterGuardInput = {
    linearFeet: 150,
    guardType: 'micro-mesh',
    stories: '1',
    gutterCondition: 'needs-cleaning',
    installation: 'professional',
    complexity: 'moderate',
    region: 'average'
};

export default function App() {
    const [values, setValues] = useState<GutterGuardInput>(defaultValues);
    const result = calculateGutterGuardCost(values);

    return (
        <div className="container">
            <Header />
            <InputCard values={values} onChange={setValues} />
            <ResultsPanel result={result} />
            <AdContainer slot="native-mid" format="horizontal" />
            <BreakdownTable result={result} />
            <SEOText />
            <Footer />
            <AdContainer slot="sticky-footer" format="horizontal" sticky />
        </div>
    );
}
