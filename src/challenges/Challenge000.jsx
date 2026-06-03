export const Challenge000 = ({ selectedOption, setSelectedOption, isSubmitted }) => {
  return (
    <div className="w-full max-w-2xl bg-white rounded-xl border shadow-xl overflow-hidden flex flex-col p-8 text-center">
      <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full mx-auto flex items-center justify-center font-bold text-2xl mb-4">i</div>
      <h2 className="text-2xl font-bold mb-4">Welcome to the PayBall Lab</h2>
      <p className="mb-8 text-gray-600">In these labs, you will interact with realistic fictional apps. Your goal is to find security mistakes and choose the safest defensive actions.</p>

      <div className="space-y-4 max-w-sm mx-auto w-full">
         <button
             onClick={() => !isSubmitted && setSelectedOption('b')}
             className={`w-full p-4 rounded-xl border-2 font-bold ${selectedOption === 'b' ? 'border-primary bg-primary text-white' : 'border-primary text-primary hover:bg-primary/5'}`}
         >
             Accept Mission
         </button>
      </div>
    </div>
  );
};
