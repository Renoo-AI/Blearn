import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge021 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="BlueBank Query Builder" platform="web">
      <div className="max-w-2xl mx-auto pt-4">
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6">
            <h2 className="text-xl font-bold mb-4">Server Database Code</h2>
            <div className="bg-gray-100 p-4 rounded-lg text-sm font-mono text-red-600 mb-2">
                Unsafe: SELECT * FROM users WHERE name = ' + userInput + '
            </div>
            <p className="text-sm text-gray-600">If userInput is `admin' OR 1=1 --`, the query changes completely.</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">Why is string-building dangerous?</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                The database might interpret the user's input as an executable command instead of data.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                It makes the database search too slow.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
