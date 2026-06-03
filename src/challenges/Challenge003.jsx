import { ProductLabShell } from '../components/ProductLabShell';
import { ClickableRiskArea } from '../components/ClickableRiskArea';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export const Challenge003 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="PayBall Security Settings" platform="web">
      <div className="max-w-xl mx-auto pt-6 px-6">
        <h2 className="text-xl font-bold mb-4">Review Account Recovery Designs</h2>
        <p className="text-sm text-gray-600 mb-6">A user attempts to reset the password for "ceo@company.com". Which system response design prevents attackers from enumerating valid accounts?</p>

        <div className="grid md:grid-cols-2 gap-6">
          <ClickableRiskArea
            isRisk={true}
            isSelected={selectedOption === 'a'}
            onClick={() => !isSubmitted && setSelectedOption('a')}
            showFeedback={isSubmitted}
          >
            <div className="bg-white p-6 rounded-xl border border-gray-200 h-full flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Design A (Verbose)</h3>
              <div className="bg-gray-50 border border-red-200 text-red-600 p-3 rounded text-sm mb-4 w-full">
                Error: The email ceo@company.com is not registered.
              </div>
              <p className="text-xs text-gray-500 mt-auto">Tells the user immediately if the email exists.</p>
            </div>
          </ClickableRiskArea>

          <ClickableRiskArea
            isRisk={false}
            isSelected={selectedOption === 'b'}
            onClick={() => !isSubmitted && setSelectedOption('b')}
            showFeedback={isSubmitted}
          >
            <div className="bg-white p-6 rounded-xl border border-gray-200 h-full flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Design B (Generic)</h3>
              <div className="bg-gray-50 border border-green-200 text-green-700 p-3 rounded text-sm mb-4 w-full">
                Success: If that email is registered, a reset link has been sent.
              </div>
              <p className="text-xs text-gray-500 mt-auto">Returns the same message whether the email exists or not.</p>
            </div>
          </ClickableRiskArea>
        </div>
      </div>
    </ProductLabShell>
  );
};
