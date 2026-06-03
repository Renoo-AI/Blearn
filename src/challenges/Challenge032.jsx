import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge032 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="Terminal City Permissions" platform="web">
      <div className="max-w-xl mx-auto pt-4">
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6">
            <h2 className="text-xl font-bold mb-4">File: db_config.yml</h2>
            <p className="font-mono text-sm bg-gray-100 p-3 border rounded text-red-600">
                -rwxrwxrwx 1 admin admin 4096 db_config.yml
            </p>
            <p className="text-xs text-gray-500 mt-2">Anyone on the server can read, write, and execute.</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">What should you do?</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Restrict permissions so only the Owner can read it (-rw-------).
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Leave it alone, it's just a config file.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
