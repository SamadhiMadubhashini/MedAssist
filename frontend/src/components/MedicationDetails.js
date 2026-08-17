import React from 'react';

function MedicationDetails({ medication, onBack }) {
  if (!medication) return null;

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* 1. Header with Back Button */}
      <div className="p-6 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-10">
        <button onClick={onBack} className="text-gray-900 font-bold flex items-center gap-2">
          <span className="text-xl">←</span> Back
        </button>
        <h2 className="text-gray-400 font-bold text-sm uppercase tracking-widest">Details</h2>
        <div className="w-10"></div> {/* Spacer */}
      </div>

      {/* 2. Medicine Image & Basic Info */}
      <div className="px-8 flex flex-col items-center">
        <div className="w-48 h-48 bg-blue-50 rounded-[40px] overflow-hidden shadow-2xl shadow-blue-100 border-4 border-white mb-6">
          {medication.medicineImage ? (
            <img src={medication.medicineImage} alt={medication.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl">💊</div>
          )}
        </div>
        
        <h1 className="text-4xl font-black text-gray-900 text-center uppercase tracking-tight">
          {medication.name}
        </h1>
        <p className="text-blue-600 font-black mt-2 bg-blue-50 px-4 py-1 rounded-full text-sm">
          {medication.dosage} • {medication.form}
        </p>
      </div>

      {/* 3. Detailed Info Sections */}
      <div className="px-8 mt-10 space-y-8 pb-10">
        
        {/* Reminder Times */}
        <div>
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Daily Schedule</label>
          <div className="grid grid-cols-2 gap-3 mt-3">
            {medication.times && medication.times.map((time, index) => (
              <div key={index} className="bg-gray-50 p-4 rounded-2xl flex items-center gap-3 border border-gray-100">
                <span className="text-lg">⏰</span>
                <span className="font-bold text-gray-700">{time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Instructions */}
        <div>
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Instructions</label>
          <div className="bg-blue-50/50 p-6 rounded-[28px] mt-2 border border-blue-50 shadow-inner">
            <p className="text-gray-700 font-semibold leading-relaxed italic">
              "{medication.instructions || "No special instructions provided."}"
            </p>
          </div>
        </div>

        {/* Duration Info */}
        <div className="bg-slate-900 p-6 rounded-[30px] flex items-center justify-between text-white shadow-xl shadow-slate-200">
          <div>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest leading-none">Status</p>
            <p className="text-xl font-bold mt-1">Ongoing Treatment</p>
          </div>
          <div className="text-right">
            <p className="text-blue-400 text-2xl font-black leading-none">{medication.duration}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Days Left</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default MedicationDetails;