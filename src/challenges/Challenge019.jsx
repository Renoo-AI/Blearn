import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge019 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="BlueBank Transfer Form" platform="mobile">
      <div className="p-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6">
            <h2 className="text-xl font-bold mb-4">Transfer Amount</h2>
            <input type="text" className="w-full border rounded-lg p-3 bg-gray-50 mb-2" value="-$10,000" disabled />
            <p className="text-xs text-red-500 font-bold">App UI blocked this, but hacker sent raw API request.</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">Is UI blocking enough?</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Yes, the UI blocked the letters/negatives.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                No, the server MUST also validate the input.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
