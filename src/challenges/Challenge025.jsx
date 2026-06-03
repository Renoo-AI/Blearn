import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge025 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="Chattr Fake Support" platform="mobile">
      <div className="p-6">
        <div className="bg-red-50 p-6 rounded-xl border border-red-200 mb-6">
            <h2 className="text-xl font-bold text-red-800 mb-2">Message from: Chattr_Admin</h2>
            <p className="text-sm text-red-600">"We detected unusual activity. Send your password to verify ownership or be banned."</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">How should you respond?</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Reply with a fake password to test them.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Report and block. Support never asks for passwords.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
