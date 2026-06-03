import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge029 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="Chattr Security Center" platform="web">
      <div className="max-w-xl mx-auto pt-4">
        <div className="bg-red-50 p-6 rounded-xl border border-red-200 mb-6">
            <h2 className="text-xl font-bold text-red-800 mb-2">Incident: Compromised Account</h2>
            <p className="text-sm text-red-600">Your account was caught sending malicious links while you were offline.</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">Select immediate response plan:</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Change password, force logout, enable 2FA, warn friends.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Just delete the bad messages from your history.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
