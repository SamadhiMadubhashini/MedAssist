import React, { useState, useEffect } from 'react';

function AddMedicationStep2({ onNext, onBack, medicationData }) {
  const [data, setData] = useState({
    totalQuantity: '',
    dosagePerIntake: '',
    timesPerDay: '',
  });

  const [daysRemaining, setDaysRemaining] = useState(0);

  useEffect(() => {
    if (data.totalQuantity && data.dosagePerIntake && data.timesPerDay) {
      const dailyUsage = data.dosagePerIntake * data.timesPerDay;
      const duration = Math.floor(data.totalQuantity / dailyUsage);
      setDaysRemaining(duration > 0 ? duration : 0);
    } else {
      setDaysRemaining(0);
    }
  }, [data]);

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* Header */}
      <div className="p-6 flex items-center justify-between">
        <button onClick={onBack} className="text-gray-900 font-bold flex items-center gap-2">
          <span className="text-xl">←</span> Back
        </button>
        <span className="text-gray-400 font-bold text-sm uppercase tracking-widest">Step 2/3</span>
      </div>

      <div className="px-8 mt-4">
        <h1 className="text-3xl font-black text-gray-900 leading-tight">
          Supply & <br/> Dosage
        </h1>
        <p className="text-gray-500 mt-2 font-medium">
          Set your supply levels to get refill alerts.
        </p>
      </div>

      <div className="px-8 mt-10 space-y-6 flex-grow">
        {/* Total Quantity */}
        <div>
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Total Quantity (Pills/ml)</label>
          <input 
            type="number" 
            placeholder="e.g. 30" 
            className="w-full bg-gray-50 p-5 rounded-2xl mt-2 outline-none border border-gray-100 focus:ring-2 focus:ring-blue-600 transition-all text-lg font-bold text-gray-900"
            value={data.totalQuantity}
            onChange={(e) => setData({...data, totalQuantity: e.target.value})}
          />
        </div>

        {/* Dosage per intake */}
        <div>
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Dosage per intake</label>
          <input 
            type="number" 
            placeholder="e.g. 1" 
            className="w-full bg-gray-50 p-5 rounded-2xl mt-2 outline-none border border-gray-100 focus:ring-2 focus:ring-blue-600 transition-all text-lg font-bold text-gray-900"
            value={data.dosagePerIntake}
            onChange={(e) => setData({...data, dosagePerIntake: e.target.value})}
          />
        </div>

        {/* Times per day */}
        <div>
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Times per day</label>
          <input 
            type="number" 
            placeholder="e.g. 2" 
            className="w-full bg-gray-50 p-5 rounded-2xl mt-2 outline-none border border-gray-100 focus:ring-2 focus:ring-blue-600 transition-all text-lg font-bold text-gray-900"
            value={data.timesPerDay}
            onChange={(e) => setData({...data, timesPerDay: e.target.value})}
          />
        </div>

        {/* Updated Calculation Result with SVG Calendar Symbol */}
        {daysRemaining > 0 && (
          <div className="bg-blue-50 p-6 rounded-[24px] border border-blue-100 flex items-center gap-4 animate-in fade-in zoom-in duration-300">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="text-blue-600 font-black text-lg leading-none">
                Supply Duration
              </p>
              <p className="text-blue-400 font-bold text-sm mt-1">
                Lasts for {daysRemaining} days
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer Button */}
      <div className="p-8">
        <button 
          onClick={() => onNext({ ...data, duration: daysRemaining })}
          disabled={!data.totalQuantity || !data.dosagePerIntake || !data.timesPerDay}
          className="w-full bg-blue-600 text-white py-5 rounded-[24px] font-black text-xl shadow-xl shadow-blue-100 active:scale-95 disabled:opacity-30 transition-all"
        >
          Next Step
        </button>
      </div>
    </div>
  );
}

export default AddMedicationStep2;