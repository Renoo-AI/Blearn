import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge013 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="Netflex Password Settings" platform="web">
      <div className="max-w-xl mx-auto pt-4">
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6">
            <h2 className="text-xl font-bold mb-4">Update Password</h2>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">Select Strongest Option:</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm font-mono ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                N3tfl3x!
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm font-mono ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                blue-coffee-mug-dancing-slowly
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('c')} className={`w-full text-left p-4 rounded-xl border text-sm font-mono ${selectedOption === 'c' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Password123
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
