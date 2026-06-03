import { ClickableRiskArea } from '../components/ClickableRiskArea';
import { ProductLabShell } from '../components/ProductLabShell';
import { ShieldAlert } from 'lucide-react';

export const Challenge001 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="https://payball-secure-login.com" platform="web">
      {/* Fake Address Bar Overlay trick */}
      <div className="absolute top-0 left-0 right-0 -mt-[48px] bg-transparent h-12 flex items-center justify-center pointer-events-none z-10">
        <div className="pointer-events-auto mt-[2px]">
            <ClickableRiskArea
            isRisk={true}
            isSelected={selectedOption === 'domain'}
            onClick={() => !isSubmitted && setSelectedOption('domain')}
            showFeedback={isSubmitted}
            >
                <div className="px-4 py-1 text-xs font-mono text-center opacity-0">
                    payball-secure-login.com
                </div>
            </ClickableRiskArea>
        </div>
      </div>

      <div className="max-w-md mx-auto pt-8 px-6 pb-12">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white font-bold text-2xl">P</div>
          <h1 className="text-2xl font-bold text-gray-900">Sign in to PayBall</h1>
        </div>

        <ClickableRiskArea
          isRisk={true}
          isSelected={selectedOption === 'urgency'}
          onClick={() => !isSubmitted && setSelectedOption('urgency')}
          showFeedback={isSubmitted}
        >
          <div className="bg-red-50 text-red-700 p-4 rounded-xl mb-6 flex gap-3 text-sm border border-red-100">
            <ShieldAlert className="w-5 h-5 flex-shrink-0" />
            <p><strong>URGENT:</strong> Your account will be permanently suspended in 2 hours. Log in immediately to verify your identity.</p>
          </div>
        </ClickableRiskArea>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <ClickableRiskArea
            isRisk={false}
            isSelected={selectedOption === 'email'}
            onClick={() => !isSubmitted && setSelectedOption('email')}
            showFeedback={isSubmitted}
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 px-1">Email or mobile number</label>
              <input type="text" disabled className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-50 text-gray-500 cursor-not-allowed" value="user@example.com" />
            </div>
          </ClickableRiskArea>

          <ClickableRiskArea
            isRisk={false}
            isSelected={selectedOption === 'password'}
            onClick={() => !isSubmitted && setSelectedOption('password')}
            showFeedback={isSubmitted}
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 px-1">Password</label>
              <input type="password" disabled className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-50 text-gray-500 cursor-not-allowed" value="........" />
            </div>
          </ClickableRiskArea>

          <button disabled className="w-full bg-blue-600 text-white font-bold rounded-lg px-4 py-3 mt-6 opacity-50 cursor-not-allowed">
            Next
          </button>
        </form>
      </div>
    </ProductLabShell>
  );
};
