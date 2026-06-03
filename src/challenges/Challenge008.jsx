import { ProductLabShell } from '../components/ProductLabShell';

export const Challenge008 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <ProductLabShell appName="Awazoon Cart Logic" platform="web">
      <div className="max-w-xl mx-auto pt-4">
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6">
            <h2 className="text-xl font-bold mb-4">Cart Total: $100.00</h2>
            <div className="bg-gray-100 p-4 rounded-lg font-mono text-sm text-gray-800 mb-4">
                POST /api/cart/apply-coupon<br/>
                &#123; "code": "SAVE10", "discount": 100 &#125;
            </div>
            <p className="text-sm text-red-600 font-bold">Alert: User manipulated the client request.</p>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-700">Select Backend Rule:</h3>
            <button onClick={() => !isSubmitted && setSelectedOption('a')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'a' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Accept the `discount` value sent by the app.
            </button>
            <button onClick={() => !isSubmitted && setSelectedOption('b')} className={`w-full text-left p-4 rounded-xl border text-sm ${selectedOption === 'b' ? 'border-primary bg-primary/10' : 'bg-white'}`}>
                Ignore app's `discount` value. Look up code in DB.
            </button>
        </div>
      </div>
    </ProductLabShell>
  );
};
