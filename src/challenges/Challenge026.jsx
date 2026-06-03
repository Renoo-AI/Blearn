import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge026 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="Chattr Messages" platform="mobile">
      <div className="p-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6">
            <h2 className="text-xl font-bold mb-2">Message from: BestFriend</h2>
            <p className="text-sm text-gray-600 mb-4">"Look at this funny game!"</p>
            <div className="bg-gray-100 p-3 rounded font-mono text-sm border border-gray-300">
                Attachment: game.zip
            </div>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">Should you open it?</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                No. Verify with them out-of-band (e.g., call them).
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Yes, it's from a friend.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
