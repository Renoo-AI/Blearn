import { ProductLabShell } from '../components/ProductLabShell';
import { ClickableRiskArea } from '../components/ClickableRiskArea';
import { User } from 'lucide-react';

export const Challenge004 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="PayBall Messages" platform="mobile">
      <div className="flex flex-col h-full bg-gray-50">
        <div className="bg-white p-4 border-b flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
            <User className="w-6 h-6 text-gray-500" />
          </div>
          <div>
            <div className="font-bold">Buyer123</div>
            <div className="text-xs text-gray-500">Offline</div>
          </div>
        </div>

        <div className="flex-1 p-4 space-y-4 overflow-y-auto">
          <div className="flex justify-end">
             <div className="bg-primary text-white rounded-2xl rounded-tr-sm p-3 max-w-[80%] text-sm">
               Hi, are you still interested in buying the laptop?
             </div>
          </div>
          <div className="flex justify-start">
             <div className="bg-white border border-gray-200 text-gray-800 rounded-2xl rounded-tl-sm p-3 max-w-[85%] text-sm shadow-sm">
               Yes! I just sent the money. Here is the receipt screenshot. Please ship today!
               <div className="mt-2 border border-gray-200 rounded p-2 bg-gray-50">
                 <div className="font-bold text-lg text-center text-success mb-1">Transfer Complete</div>
                 <div className="text-center text-gray-500 text-xs mb-2">To: Your Account</div>
                 <div className="text-center font-bold text-2xl mb-2">$500.00</div>
                 <div className="text-xs text-gray-400 text-center">Status: Cleared</div>
               </div>
             </div>
          </div>
        </div>

        <div className="bg-white p-4 border-t border-gray-200 space-y-3 pb-8">
          <p className="text-sm font-bold text-gray-700">What is the only reliable way to verify this?</p>
          <ClickableRiskArea
            isRisk={true}
            isSelected={selectedOption === 'a'}
            onClick={() => !isSubmitted && setSelectedOption('a')}
            showFeedback={isSubmitted}
          >
            <div className="bg-gray-50 border border-gray-200 p-3 rounded-lg text-sm text-center">
              Trust the screenshot and ship the item
            </div>
          </ClickableRiskArea>

          <ClickableRiskArea
            isRisk={false}
            isSelected={selectedOption === 'b'}
            onClick={() => !isSubmitted && setSelectedOption('b')}
            showFeedback={isSubmitted}
          >
            <div className="bg-gray-50 border border-gray-200 p-3 rounded-lg text-sm text-center font-medium">
              Check your actual PayBall transaction history
            </div>
          </ClickableRiskArea>
        </div>
      </div>
    </ProductLabShell>
  );
};
