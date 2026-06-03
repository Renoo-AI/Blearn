import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge023 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="BlueBank Quick Pay Audit" platform="web">
      <div className="max-w-xl mx-auto pt-4">
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6">
            <h2 className="text-xl font-bold mb-4">Quick Pay Feature</h2>
            <p className="text-sm text-gray-600">Users send money by tapping a name. We need to ensure it's secure.</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">Select the essential combination of defenses:</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Server validates amount &gt; 0, verifies sender owns account, app requires FaceID for large amounts.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                App validates amount &gt; 0, app checks sender account, fast processing.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
