import React from 'react';

/**
 * Dashboard Component
 * Displays the list of medications and handles navigation/deletion.
 */
function Dashboard({ reminders, user, onLogout, onAddNew, onViewDetails, onViewProfile, onDelete }) {
  
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      
      {/* 1. Header Section */}
      <div className="bg-blue-600 p-8 pt-12 pb-16 rounded-b-[50px] shadow-xl text-white">
        <div className="flex justify-between items-start">
          
          <div 
            onClick={onViewProfile} 
            className="flex items-center gap-3 cursor-pointer group active:opacity-80 transition-all max-w-[70%]"
          >
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex-shrink-0 flex items-center justify-center overflow-hidden border border-white/30 group-hover:bg-white/30 transition-all">
              {user?.avatar && user.avatar.length > 10 ? (
                <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <span className="text-2xl">{user?.avatar || "👤"}</span>
              )}
            </div>
            <div className="overflow-hidden">
              <h1 className="text-blue-100 text-[10px] font-bold uppercase tracking-widest">Welcome back,</h1>
              <h2 className="text-xl font-black leading-tight truncate">
                {user?.name || "User"}
              </h2>
            </div>
          </div>

          <button 
            onClick={onLogout} 
            className="bg-blue-500/30 hover:bg-red-500 px-4 py-2 rounded-xl text-xs font-bold transition-all flex-shrink-0"
          >
            Logout
          </button>
        </div>

        <div className="mt-8">
          <h3 className="text-3xl font-black">My Schedule</h3>
          <p className="text-blue-100 text-sm font-medium">
            You have {Array.isArray(reminders) ? reminders.length : 0} medications today
          </p>
        </div>
      </div>

      {/* 2. Active Medications List */}
      <div className="flex-grow px-6 mt-[-30px]">
        <div className="space-y-4">
          
          {(!Array.isArray(reminders) || reminders.length === 0) ? (
            <div className="bg-white p-10 rounded-[35px] text-center shadow-sm border border-gray-100">
              <p className="text-gray-400 font-bold italic">No medications added yet.</p>
            </div>
          ) : (
            reminders.map((item, index) => {
              // Get the ID dynamically (handles either _id or id)
              const itemId = item._id || item.id;

              return (
                <div 
                  key={itemId || index} 
                  onClick={() => onViewDetails(item)} 
                  className="bg-white p-5 rounded-[30px] flex items-center justify-between shadow-md border border-gray-50 group active:scale-95 transition-all cursor-pointer"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-blue-50 rounded-2xl overflow-hidden flex-shrink-0 border border-gray-100">
                      {item.medicineImage ? (
                        <img src={item.medicineImage} alt={item.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-2xl">💊</div>
                      )}
                    </div>

                    <div>
                      <h3 className="font-black text-gray-900 text-lg uppercase tracking-tight leading-tight">
                        {item.name}
                      </h3>
                      
                      <p className="text-xs font-bold text-blue-500 mt-0.5">
                        {item.times && Array.isArray(item.times) ? item.times.length : 0} times per day • {item.dosage}
                      </p>

                      <div className="flex items-center gap-1 mt-2">
                         <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                         <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">
                           {item.duration} days remaining
                         </span>
                      </div>
                    </div>
                  </div>

                  {/* --- DELETE BUTTON --- */}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation(); // Prevents triggering card click event
                      onDelete(itemId || item); // Pass item ID or the entire object if ID is missing
                    }}
                    className="w-10 h-10 bg-red-50 text-red-500 rounded-full flex items-center justify-center font-bold hover:bg-red-500 hover:text-white transition-all z-10 shadow-sm"
                    title="Delete Reminder"
                  >
                    🗑️
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* 3. Floating Bottom Button */}
      <div className="p-8 sticky bottom-0 bg-gradient-to-t from-slate-50 via-slate-50 to-transparent">
        <button 
          onClick={onAddNew}
          className="w-full bg-blue-600 text-white py-5 rounded-[25px] font-black text-xl shadow-2xl shadow-blue-200 flex items-center justify-center gap-3 active:scale-95 transition-all"
        >
          <span className="text-2xl text-blue-200">+</span> Add Medication
        </button>
      </div>

    </div>
  );
}

export default Dashboard;