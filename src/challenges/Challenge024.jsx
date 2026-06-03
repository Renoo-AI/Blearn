import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge024 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="Chattr Inbox" platform="mobile">
      <div className="p-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6">
            <h2 className="text-xl font-bold mb-4">Inbox Overview</h2>
            <p className="text-sm text-gray-600">You see links, images, and friend requests from people you don't know.</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">What is the biggest vulnerability?</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                The server speed.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Human trust. Attackers exploit emotions.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
