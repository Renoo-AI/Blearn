import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge035 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="ByteOS Post-Mortem" platform="web">
      <div className="max-w-xl mx-auto pt-4">
        <div className="bg-blue-50 p-6 rounded-xl border border-blue-200 mb-6">
            <h2 className="text-xl font-bold text-blue-900 mb-4">Final Review</h2>
            <p className="text-sm text-blue-800">An attacker phishes an admin, steals their password, logs in, and tries to download the database.</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">What combination of concepts stops this?</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Awareness training (stops phishing) + 2FA (stops stolen password) + Least Privilege (limits DB access).
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                A stronger password and a faster server.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
