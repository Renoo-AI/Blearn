import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge027 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="Chattr Privacy Settings" platform="mobile">
      <div className="p-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6">
            <h2 className="text-xl font-bold mb-4">Profile Visibility</h2>
            <p className="text-sm text-gray-600">Oversharing allows attackers to build convincing profiles.</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">Which info MUST be kept private?</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Phone number, home address, birth date.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Favorite movie and music.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
