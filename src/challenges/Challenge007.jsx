import { ProductLabShell } from '../components/ProductLabShell';
import { ClickableRiskArea } from '../components/ClickableRiskArea';
import { Store } from 'lucide-react';

export const Challenge007 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="Awazoon Seller Profile" platform="web">
      <div className="max-w-2xl mx-auto pt-4">
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6 flex items-center gap-4">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center"><Store className="w-8 h-8 text-gray-500" /></div>
            <div>
                <h2 className="text-2xl font-bold">TechDeals_2024</h2>
                <p className="text-sm text-gray-500">Joined: Today</p>
            </div>
        </div>

        <div className="space-y-4">
            <h3 className="font-bold text-gray-700">Select Action:</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Buy the items quickly before they sell out.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Avoid the listing and report the seller.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
