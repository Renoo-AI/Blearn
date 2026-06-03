import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge011 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="Awazoon Checkout Architecture" platform="web">
      <div className="max-w-xl mx-auto pt-4">
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6">
            <h2 className="text-xl font-bold mb-4">Checkout Flow</h2>
            <p className="text-sm text-gray-600">Need to calculate shipping, taxes, and process card.</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">Select Safest Architecture:</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Calculate total in mobile app, send final total to processor.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Calculate final total securely on server before processing.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
