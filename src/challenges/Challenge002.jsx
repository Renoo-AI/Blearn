import { ProductLabShell } from '../components/ProductLabShell';
import { Wallet, User } from 'lucide-react';

export const Challenge002 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="PayBall Wallet" platform="mobile">
      <div className="p-6">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-gray-500" />
                </div>
                <div>
                    <div className="text-xs text-gray-500">Logged in as</div>
                    <div className="font-bold">User A</div>
                </div>
            </div>
        </div>

        <h3 className="font-bold text-gray-900 mb-4 px-1">Pending Transaction</h3>

        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 mb-8">
            <div className="flex justify-between items-end mb-6">
                <div>
                    <div className="text-sm text-gray-500 mb-1">Sending</div>
                    <div className="text-4xl font-black text-gray-900">$50.00</div>
                </div>
                <div className="text-right">
                    <div className="text-sm text-gray-500 mb-1">From</div>
                    <div className="font-bold flex items-center justify-end gap-1 text-red-500">
                        <Wallet className="w-4 h-4" /> Wallet B
                    </div>
                </div>
            </div>

            <div className="h-px bg-gray-100 w-full mb-4"></div>

            <div className="text-sm text-gray-500 mb-2">Internal System Request:</div>
            <code className="block bg-gray-50 p-3 rounded-lg text-xs font-mono text-gray-800 break-all border border-gray-200">
                POST /api/transfer<br/>
                &#123;<br/>
                &nbsp;&nbsp;"from": "Wallet B",<br/>
                &nbsp;&nbsp;"amount": 50<br/>
                &#125;
            </code>
        </div>

        <h3 className="font-bold text-gray-900 mb-4 px-1">Backend Security Rule</h3>
        <p className="text-sm text-gray-600 mb-4 px-1">Select the rule the PayBall server must enforce before processing this request:</p>

        <div className="space-y-3">
          <RuleButton
            id="a"
            text="Allow: The app sent the request, so the user must have clicked 'Send'."
            selectedOption={selectedOption}
            setSelectedOption={setSelectedOption}
            isSubmitted={isSubmitted}
            isCorrect={false}
          />
          <RuleButton
            id="b"
            text="Deny: Verify that the logged-in session ('User A') actually owns 'Wallet B'. Reject if they don't."
            selectedOption={selectedOption}
            setSelectedOption={setSelectedOption}
            isSubmitted={isSubmitted}
            isCorrect={true}
          />
        </div>
      </div>
    </ProductLabShell>
  );
};

function RuleButton({ id, text, selectedOption, setSelectedOption, isSubmitted, isCorrect }) {
    let classes = "w-full text-left p-4 rounded-2xl border-2 transition-all text-sm font-medium ";
    if (isSubmitted) {
        if (isCorrect) classes += "border-success bg-success/10 text-success-800";
        else if (selectedOption === id) classes += "border-error bg-error/10 text-error-800";
        else classes += "border-gray-200 bg-gray-50 opacity-50";
    } else {
        if (selectedOption === id) classes += "border-primary bg-primary/5 text-primary";
        else classes += "border-gray-200 bg-white hover:border-gray-300";
    }
    return (
        <button disabled={isSubmitted} onClick={() => setSelectedOption(id)} className={classes}>
            {text}
        </button>
    )
}
