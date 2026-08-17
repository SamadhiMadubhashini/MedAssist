import React, { useState, useRef } from 'react';

function AddMedicationStep3({ onFinish, onBack, medicationData }) {
  const [times, setTimes] = useState(
    Array.from({ length: medicationData.timesPerDay || 1 }, () => "")
  );
  const [instructions, setInstructions] = useState("");
  const [image, setImage] = useState(null); 
  
  const fileInputRef = useRef(null);

  // --- Pre-defined suggestions list ---
  const suggestions = [
    "Before Food(Empty Stomach)", 
    "After Food", 
    "With Water", 
    "Before Sleep",
    "Do not crush",
    "Before 6 PM"
  ];

  const handleTimeChange = (index, value) => {
    const newTimes = [...times];
    newTimes[index] = value;
    setTimes(newTimes);
  };

  // The function that is added to the textarea when a suggestion is clicked
  const handleSuggestionClick = (text) => {
    if (instructions.includes(text)) return; 
    setInstructions(prev => prev ? `${prev}, ${text}` : text);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    onFinish({
      reminderTimes: times,
      instructions: instructions,
      medicineImage: image 
    });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* Header */}
      <div className="p-6 flex items-center justify-between">
        <button onClick={onBack} className="text-gray-900 font-bold flex items-center gap-2">
          <span className="text-xl">←</span> Back
        </button>
        <span className="text-gray-400 font-bold text-sm uppercase tracking-widest">Step 3/3</span>
      </div>

      <div className="px-8 mt-4">
        <h1 className="text-3xl font-black text-gray-900 leading-tight">
          Schedule & <br/> Reminders
        </h1>
      </div>

      <div className="px-8 mt-10 space-y-8 flex-grow overflow-y-auto pb-10">
        
        {/* Reminder Times */}
        <div>
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">
            Reminder Times ({medicationData.timesPerDay} needed)
          </label>
          <div className="space-y-3 mt-3">
            {times.map((t, index) => (
              <div key={index} className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <span className="text-xl">⏰</span>
                <input 
                  type="time" 
                  className="bg-transparent outline-none font-bold text-lg w-full"
                  value={t}
                  onChange={(e) => handleTimeChange(index, e.target.value)}
                  required
                />
              </div>
            ))}
          </div>
        </div>

        {/* Instructions with Quick Suggestions */}
        <div>
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Instructions</label>
          
          {/* Quick Suggestions Tags */}
          <div className="flex flex-wrap gap-2 mt-3 mb-3">
            {suggestions.map((item, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleSuggestionClick(item)}
                className="bg-blue-50 text-blue-600 px-3 py-1.5 rounded-full text-[11px] font-bold border border-blue-100 active:scale-90 transition-all"
              >
                + {item}
              </button>
            ))}
          </div>

          <textarea 
            placeholder="e.g. Take after meals" 
            className="w-full bg-gray-50 p-5 rounded-2xl outline-none border border-gray-100 focus:ring-2 focus:ring-blue-600 transition-all font-semibold text-gray-900 h-28 resize-none"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
          />
        </div>

        {/* Photo Upload Section */}
        <div>
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Medicine Photo</label>
          <input 
            type="file" 
            accept="image/*" 
            className="hidden" 
            ref={fileInputRef} 
            onChange={handleImageChange}
          />

          <div 
            onClick={() => fileInputRef.current.click()}
            className="w-full h-40 border-2 border-dashed border-gray-200 rounded-[30px] mt-2 flex flex-col items-center justify-center text-gray-400 gap-2 hover:bg-blue-50 hover:border-blue-200 transition-all cursor-pointer overflow-hidden"
          >
            {image ? (
              <img src={image} alt="Medicine" className="w-full h-full object-cover" />
            ) : (
              <>
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">📷</span>
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest">Tap to Add Photo</span>
              </>
            )}
          </div>
          {image && (
             <button 
               onClick={(e) => { e.stopPropagation(); setImage(null); }}
               className="text-red-500 text-xs font-bold mt-2 ml-2"
             >
               Remove Photo
             </button>
          )}
        </div>
      </div>

      {/* Footer Button */}
      <div className="p-8">
        <button 
          onClick={handleSubmit}
          disabled={times.some(t => t === "")}
          className="w-full bg-blue-600 text-white py-6 rounded-[24px] font-black text-xl shadow-xl shadow-blue-100 active:scale-95 disabled:opacity-30 transition-all"
        >
          Complete Setup
        </button>
      </div>
    </div>
  );
}

export default AddMedicationStep3;