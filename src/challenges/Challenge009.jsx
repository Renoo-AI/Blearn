import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge009 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="awazoon.com/orders/506" platform="web">
      <div className="max-w-xl mx-auto pt-4">
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6 text-center">
            <h2 className="text-xl font-bold mb-2">Order #506</h2>
            <p className="text-sm text-gray-500">Requested by User A. Order belongs to User B.</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">Select Server Response:</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Show the receipt for order 506.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Check ownership. Return Access Denied error.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
