import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge030 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="CloudBox Team Share" platform="web">
      <div className="max-w-xl mx-auto pt-4">
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6">
            <h2 className="text-xl font-bold mb-4">Share: "Final_Marketing_Designs_V3"</h2>
            <p className="text-sm text-gray-600">You are sharing this folder with the Sales team.</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">What permission level should the Sales team get?</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Editor (Read and Write)
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Viewer (Read Only)
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
