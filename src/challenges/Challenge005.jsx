import { ProductLabShell } from '../components/ProductLabShell';
import { ClickableRiskArea } from '../components/ClickableRiskArea';
import { ShieldCheck, AlertTriangle } from 'lucide-react';

export const Challenge005 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="PayBall Security Center" platform="web">
      <div className="max-w-2xl mx-auto pt-8 px-6">
        <div className="flex items-center gap-3 mb-6">
            <ShieldCheck className="w-8 h-8 text-primary" />
            <h2 className="text-2xl font-bold">Incident Response Review</h2>
        </div>

        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8">
            <h3 className="font-bold text-red-800 flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5" /> Incident Report #8842
            </h3>
            <p className="text-sm text-red-900">User reports clicking a link in an SMS, entering their password on a site that looked like PayBall, but then realizing the URL was wrong and closing the tab. The login "failed" on the fake site.</p>
        </div>

        <h3 className="font-bold text-gray-900 mb-4">Required Remediation Actions:</h3>
        <p className="text-sm text-gray-600 mb-4">Select the most comprehensive and secure response to this incident.</p>

        <div className="space-y-4">
          <ClickableRiskArea
            isRisk={true}
            isSelected={selectedOption === 'a'}
            onClick={() => !isSubmitted && setSelectedOption('a')}
            showFeedback={isSubmitted}
          >
            <div className="bg-white p-5 rounded-xl border border-gray-200">
              <h4 className="font-bold mb-1">Option A: Monitor Only</h4>
              <p className="text-sm text-gray-600">Since the login failed on the fake site, the attacker likely didn't capture the credentials. Monitor the account for 24 hours.</p>
            </div>
          </ClickableRiskArea>

          <ClickableRiskArea
            isRisk={false}
            isSelected={selectedOption === 'b'}
            onClick={() => !isSubmitted && setSelectedOption('b')}
            showFeedback={isSubmitted}
          >
            <div className="bg-white p-5 rounded-xl border border-gray-200">
              <h4 className="font-bold mb-1">Option B: Full Reset</h4>
              <p className="text-sm text-gray-600">Assume credentials were captured by a keylogger on the phishing site. User must navigate to official app, change password immediately, and verify 2FA is active.</p>
            </div>
          </ClickableRiskArea>
        </div>
      </div>
    </ProductLabShell>
  );
};
