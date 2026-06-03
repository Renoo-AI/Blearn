import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge028 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="Chattr 2FA Alerts" platform="mobile">
      <div className="p-6">
        <div className="bg-red-50 p-6 rounded-xl border border-red-200 mb-6">
            <h2 className="text-xl font-bold text-red-800 mb-2">Message from: Dave</h2>
            <p className="text-sm text-red-600">"Hey, I accidentally put your number in for my login, can you send me that code?"</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">What is actually happening?</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Typo. Send them the code to help out.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                The "friend" is an attacker trying to bypass your 2FA.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
