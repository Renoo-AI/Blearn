import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge020 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="BlueBank Network Traffic" platform="web">
      <div className="max-w-xl mx-auto pt-4">
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6">
            <h2 className="text-xl font-bold mb-4">Intercepted Request</h2>
            <pre className="bg-gray-100 p-4 rounded-lg text-xs font-mono text-gray-800">
POST /api/settings
&#123;
  "theme": "dark",
  "isAdmin": false
&#125;
            </pre>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">Identify the critical flaw:</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                The app is deciding the user's role (`isAdmin`).
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                The request is missing a password.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
