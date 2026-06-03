import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge034 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="Terminal City Terminal" platform="web">
      <div className="max-w-xl mx-auto pt-4">
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6">
            <h2 className="text-xl font-bold mb-4">Administrative Tasks</h2>
            <p className="text-sm text-gray-600">You need to read a protected log file.</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">What is the safest approach?</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Log in completely as the 'root' superuser to do all tasks.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Log in as a normal user, and use 'sudo' only for specific commands.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
