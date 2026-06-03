import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge010 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="Awazoon Review System" platform="web">
      <div className="max-w-xl mx-auto pt-4">
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6">
            <h2 className="text-xl font-bold mb-4">Abuse Detected</h2>
            <p className="text-sm text-gray-600">User attempting to post 500 reviews per hour on their own product.</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">Select Defense Mechanism:</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Require CAPTCHA for every review.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Require a 'Verified Purchase' to leave a review.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
