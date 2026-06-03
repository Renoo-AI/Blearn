import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge033 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="Terminal City Logs" platform="web">
      <div className="max-w-xl mx-auto pt-4">
        <div className="bg-gray-900 p-6 rounded-xl border border-gray-700 mb-6">
            <h2 className="text-xl font-bold mb-4 text-white">auth.log</h2>
            <div className="font-mono text-xs text-green-400 space-y-1">
                <p>08:01:01 Failed login admin</p>
                <p>08:01:01 Failed login admin</p>
                <p>08:01:01 Failed login admin</p>
                <p className="text-gray-500">... repeated 500 times in one minute</p>
            </div>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">What is happening?</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                A brute-force or credential stuffing attack by an automated bot.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                The admin forgot their password and is typing very fast.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
