import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge022 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="BlueBank Transfer" platform="mobile">
      <div className="p-6">
        <div className="bg-red-50 p-6 rounded-xl border border-red-200 mb-6 text-center">
            <h2 className="text-2xl font-bold mb-2 text-red-800">Transfer $10,000</h2>
            <p className="text-sm text-red-600 mb-4">To: Unknown Offshore Account</p>
            <button className="bg-red-600 text-white font-bold py-3 px-8 rounded-full opacity-50">Send Now</button>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">What is the safest flow for high-risk actions?</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Transfer immediately to save the user time.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Require a 'step-up' authentication (like a 2FA code or FaceID).
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
