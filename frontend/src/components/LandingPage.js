import React from 'react';

function LandingPage({ onGetStarted }) {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-8 font-sans">
      
      {/* Top Section: Logo (Matches Login/Signup Exactly) */}
      <div className="text-center mb-10">
        <div className="w-28 h-28 mx-auto mb-6 rounded-full overflow-hidden shadow-xl shadow-gray-100">
          <img 
            src="/logo.jpg" 
            alt="MedAssist Logo" 
            className="w-full h-full object-cover" 
          />
        </div>

        {/* Brand Section - Large & Bold as requested */}
        <h1 className="text-5xl font-black text-gray-900 tracking-tighter leading-none mb-3">
          MedAssist
        </h1>
        
        <h2 className="text-2xl font-extrabold text-gray-700 leading-tight">
          Never miss your <br/> medication again.
        </h2>

        <p className="text-gray-500 text-lg font-medium leading-relaxed max-w-[280px] mx-auto mt-6">
          Intelligent reminders and automatic tracking for your health.
        </p>
      </div>

      {/* Bottom Section: Action Button */}
      <div className="w-full max-w-xs flex flex-col items-center mt-6">
        <button 
          onClick={onGetStarted}
          className="w-full bg-blue-600 text-white py-6 rounded-[24px] font-black text-2xl shadow-2xl shadow-blue-100 active:scale-95 transition-all duration-300"
        >
          Get Started
        </button>
        
        {/* Progress Indicators */}
        <div className="flex items-center gap-3 mt-8">
          <div className="w-10 h-2 bg-blue-600 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
        </div>
        
        <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.25em] mt-10">
          Simple • Reliable • Secure
        </p>
      </div>

    </div>
  );
}

export default LandingPage;