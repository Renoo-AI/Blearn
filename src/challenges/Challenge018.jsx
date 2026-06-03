import { ProductLabShell } from '../components/ProductLabShell';
import { ClickableRiskArea } from '../components/ClickableRiskArea';
import { Smartphone, Server, Database } from 'lucide-react';

export const Challenge018 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="BlueBank Architecture Map" platform="web">
      <div className="max-w-3xl mx-auto pt-4">
        <h2 className="text-xl font-bold mb-8 text-center">Which layer must be treated as completely untrusted?</h2>

        <div className="flex justify-between items-center gap-4">
            <ClickableRiskArea
                isRisk={true}
                isSelected={selectedOption === 'a'}
                onClick={() => !isSubmitted && setSelectedOption('a')}
                showFeedback={isSubmitted}
            >
                <div className="flex flex-col items-center p-6 border rounded-xl bg-white w-40">
                    <Smartphone className="w-12 h-12 text-blue-500 mb-2" />
                    <h3 className="font-bold">Client App</h3>
                    <p className="text-xs text-gray-500 text-center">Mobile device</p>
                </div>
            </ClickableRiskArea>

            <div className="flex-1 h-1 bg-gray-300"></div>

            <ClickableRiskArea
                isRisk={false}
                isSelected={selectedOption === 'b'}
                onClick={() => !isSubmitted && setSelectedOption('b')}
                showFeedback={isSubmitted}
            >
                <div className="flex flex-col items-center p-6 border rounded-xl bg-white w-40">
                    <Server className="w-12 h-12 text-green-500 mb-2" />
                    <h3 className="font-bold">Bank Server</h3>
                    <p className="text-xs text-gray-500 text-center">Backend API</p>
                </div>
            </ClickableRiskArea>

            <div className="flex-1 h-1 bg-gray-300"></div>

            <ClickableRiskArea
                isRisk={false}
                isSelected={selectedOption === 'c'}
                onClick={() => !isSubmitted && setSelectedOption('c')}
                showFeedback={isSubmitted}
            >
                <div className="flex flex-col items-center p-6 border rounded-xl bg-white w-40">
                    <Database className="w-12 h-12 text-purple-500 mb-2" />
                    <h3 className="font-bold">Database</h3>
                    <p className="text-xs text-gray-500 text-center">Data Storage</p>
                </div>
            </ClickableRiskArea>
        </div>
      </div>
    </ProductLabShell>
  );
};
