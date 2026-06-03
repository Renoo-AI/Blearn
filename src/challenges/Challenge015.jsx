import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge015 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="Netflex Session Control" platform="web">
      <div className="max-w-xl mx-auto pt-4">
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6">
            <h2 className="text-xl font-bold mb-4">Hotel TV Session</h2>
            <p className="text-sm text-gray-600">You logged into a public TV and forgot to log out.</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">How does the next guest access your account?</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                They guess your password.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                The TV retains your valid 'session token'.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
