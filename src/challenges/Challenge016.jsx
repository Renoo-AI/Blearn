import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge016 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="netflex-billing-update.com" platform="web">
      <div className="max-w-xl mx-auto pt-4">
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6 text-center">
            <h2 className="text-xl font-bold mb-4 text-red-600">Netflex billing failed.</h2>
            <p className="text-sm text-gray-600">Update card below.</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">Safest Response:</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Go directly to netflex.com in browser.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Click the link and enter card.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
