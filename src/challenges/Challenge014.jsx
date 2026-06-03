import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge014 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="Netflex Security Alerts" platform="web">
      <div className="max-w-xl mx-auto pt-4">
        <div className="bg-red-50 p-6 rounded-xl border border-red-200 mb-6">
            <h2 className="text-xl font-bold mb-4 text-red-800">Alert: New login from a TV in Paris.</h2>
            <p className="text-sm text-red-600">You live in Tokyo.</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">Immediate Response:</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Change password, sign out of all devices.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Ignore it, it's a glitch.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
