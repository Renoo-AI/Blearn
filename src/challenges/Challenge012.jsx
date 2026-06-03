import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge012 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="Netflex Error Reporting" platform="web">
      <div className="max-w-xl mx-auto pt-4">
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6">
            <h2 className="text-xl font-bold mb-4">Login Attempt</h2>
            <p className="text-sm text-gray-600">User entered valid email but wrong password.</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">Select Secure Error Message:</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Error: Incorrect password for this email.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Error: Invalid email or password.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
