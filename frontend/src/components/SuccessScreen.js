import React from 'react';

function SuccessScreen({ onDone }) {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-8 font-sans">
      <div className="w-full max-w-sm text-center">
        
        {/* Animated Checkmark Circle */}
        <div className="w-32 h-32 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-green-100 border-4 border-white animate-pulse">
          <span className="text-6xl text-green-500 font-black">✓</span>
        </div>

        <h1 className="text-4xl font-black text-gray-900 mb-4 leading-tight">
          All Set!
        </h1>
        <p className="text-gray-500 font-medium mb-12 text-lg">
          Your medication has been added successfully. We will remind you when it's time!
        </p>

        <button 
          onClick={onDone}
          className="w-full bg-blue-600 text-white py-6 rounded-[28px] font-black text-xl shadow-2xl shadow-blue-100 active:scale-95 transition-all"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default SuccessScreen;