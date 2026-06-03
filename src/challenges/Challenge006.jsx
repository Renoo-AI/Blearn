import { ProductLabShell } from '../components/ProductLabShell';
import { ClickableRiskArea } from '../components/ClickableRiskArea';
import { ShoppingCart, Star } from 'lucide-react';

export const Challenge006 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="Awazoon.com" platform="web">
      <div className="max-w-4xl mx-auto pt-4 flex gap-8">
        <div className="flex-1 bg-white p-6 rounded-xl border border-gray-200">
            <div className="w-full h-48 bg-gray-100 rounded-lg mb-4 flex items-center justify-center text-gray-400">Product Image</div>
            <h2 className="text-2xl font-bold mb-2">Super Fast Charger 100W</h2>
            <p className="text-2xl text-red-600 font-bold mb-4">$12.99</p>

            <ClickableRiskArea
                isRisk={true}
                isSelected={selectedOption === 'reviews'}
                onClick={() => !isSubmitted && setSelectedOption('reviews')}
                showFeedback={isSubmitted}
            >
                <div className="p-3 border rounded-lg bg-gray-50 flex items-center gap-2 mb-4 cursor-pointer">
                    <div className="flex text-yellow-400"><Star fill="currentColor" className="w-4 h-4"/><Star fill="currentColor" className="w-4 h-4"/><Star fill="currentColor" className="w-4 h-4"/><Star fill="currentColor" className="w-4 h-4"/><Star fill="currentColor" className="w-4 h-4"/></div>
                    <span className="font-bold text-blue-600 hover:underline text-sm">45,000 Reviews</span>
                </div>
            </ClickableRiskArea>

            <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 rounded-full mb-2">Add to Cart</button>
        </div>
      </div>
    </ProductLabShell>
  );
};
