import React, { useState } from 'react';

function AddMedicationStep1({ onNext, onBack }) {
  const [medData, setMedData] = useState({
    name: '',
    dosage: '',
    form: 'Tablet' // Default selection [cite: 37]
  });

  const medicationForms = [
    { id: 'tablet', label: 'Tablet', icon: '💊' },
    { id: 'capsule', label: 'Capsule', icon: '💊' },
    { id: 'syrup', label: 'Syrup', icon: '🧪' },
    { id: 'injection', label: 'Injection', icon: '💉' }
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* Header with Back Button  */}
      <div className="p-6 flex items-center justify-between">
        <button onClick={onBack} className="text-gray-600 font-bold flex items-center gap-2">
          <span className="text-xl">←</span> Back
        </button>
        <span className="text-gray-400 font-bold text-sm">Step 1/3</span>
      </div>

      <div className="px-8 mt-4">
        <h1 className="text-3xl font-black text-gray-900 leading-tight">
          Medication <br/> Details
        </h1>
        <p className="text-gray-500 mt-2 font-medium">Please enter the basic info of your medicine.</p>
      </div>

      <div className="px-8 mt-10 space-y-8">
        {/* Medicine Name Input [cite: 18] */}
        <div>
          <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Medicine Name</label>
          <input 
            type="text" 
            placeholder="e.g. Metformin" 
            className="w-full bg-slate-50 p-5 rounded-2xl mt-2 outline-none border border-slate-100 focus:ring-2 focus:ring-blue-600 transition-all text-lg font-bold"
            value={medData.name}
            onChange={(e) => setMedData({...medData, name: e.target.value})}
          />
        </div>

        {/* Dosage Input [cite: 19] */}
        <div>
          <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Dosage (e.g. 500mg)</label>
          <input 
            type="text" 
            placeholder="500mg" 
            className="w-full bg-slate-50 p-5 rounded-2xl mt-2 outline-none border border-slate-100 focus:ring-2 focus:ring-blue-600 transition-all text-lg font-bold"
            value={medData.dosage}
            onChange={(e) => setMedData({...medData, dosage: e.target.value})}
          />
        </div>

        {/* Form Selection (Tablet, Capsule, etc.) [cite: 35, 37, 38, 40, 41] */}
        <div>
          <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Form</label>
          <div className="grid grid-cols-2 gap-4 mt-3">
            {medicationForms.map((item) => (
              <button
                key={item.id}
                onClick={() => setMedData({...medData, form: item.label})}
                className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all ${
                  medData.form === item.label 
                  ? 'border-blue-600 bg-blue-50 text-blue-700' 
                  : 'border-slate-100 bg-white text-gray-500'
                }`}
              >
                <span className="text-2xl">{item.icon}</span>
                <span className="font-bold">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Action Button */}
      <div className="mt-auto p-8">
        <button 
          onClick={() => onNext(medData)}
          disabled={!medData.name || !medData.dosage}
          className="w-full bg-blue-600 text-white py-5 rounded-[24px] font-black text-xl shadow-xl shadow-blue-100 active:scale-95 disabled:opacity-50 transition-all"
        >
          Next Step
        </button>
      </div>
    </div>
  );
}

export default AddMedicationStep1;