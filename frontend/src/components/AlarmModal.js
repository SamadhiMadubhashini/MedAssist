import React from 'react';

function AlarmModal({ medication, onStop }) {
  if (!medication) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-blue-600 flex flex-col items-center justify-center p-8 text-white animate-pulse">
      <div className="text-8xl mb-8 animate-bounce">⏰</div>
      <h1 className="text-4xl font-black text-center uppercase tracking-tighter mb-2">
        Medicine Reminder!
      </h1>
      <p className="text-xl text-blue-100 mb-8 text-center">
        It's time to take <span className="font-bold text-white">{medication.name}</span> ({medication.dosage})
      </p>

      <button 
        onClick={onStop}
        className="w-full max-w-xs bg-white text-blue-600 py-5 rounded-[30px] font-black text-2xl shadow-2xl active:scale-95 transition-all"
      >
        STOP ALARM
      </button>
    </div>
  );
}

export default AlarmModal;