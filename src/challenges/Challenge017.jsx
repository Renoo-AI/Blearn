import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge017 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="Netflex Lockdown" platform="web">
      <div className="max-w-xl mx-auto pt-4">
        <div className="bg-red-50 p-6 rounded-xl border border-red-200 mb-6">
            <h2 className="text-xl font-bold mb-4 text-red-800">Account Compromised</h2>
            <p className="text-sm text-red-600">Hacker has your password and is watching a movie right now.</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">Correct sequence to lock them out:</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                1. Change password. 2. Sign out of all active devices.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                1. Sign out of all active devices.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
