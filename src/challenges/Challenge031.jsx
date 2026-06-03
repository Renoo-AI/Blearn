import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge031 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="CloudBox Link Settings" platform="web">
      <div className="max-w-xl mx-auto pt-4">
        <div className="bg-red-50 p-6 rounded-xl border border-red-200 mb-6">
            <h2 className="text-xl font-bold text-red-800 mb-2">Employee_Salaries_2024.xlsx</h2>
            <p className="text-sm text-red-600">Link Access: "Anyone with the link can view"</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">Why is this a severe security risk?</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                The link might expire too soon.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                There is no authentication. If the link leaks, anyone can see the salaries.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
