import React, { useState } from 'react';

/**
 * Profile Component
 * Allows users to view their stats, edit their name, and upload a profile picture.
 * @param {Object} user - User data from App.js state
 * @param {Function} onBack - Navigation handler to go back to Dashboard
 * @param {Function} onUpdateUser - State handler to save new user data
 */
function Profile({ user, onBack, onUpdateUser }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(user.name);
  const [profilePic, setProfilePic] = useState(user.avatar);

  // Handles image selection and converts it to Base64 for local storage
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePic(reader.result); // Updates the local preview
      };
      reader.readAsDataURL(file);
    }
  };

  // --- SAVING LOGIC UPDATED ---
  const handleSave = () => {
    // 1. Update the global state in App.js
    onUpdateUser({ 
      ...user, 
      name: newName, 
      avatar: profilePic // Saving the Base64 string directly to state
    });
    
    // 2. Stop editing mode
    setIsEditing(false);

    // Optional: If you want to go back to dashboard automatically after save, 
    // uncomment the line below:
    // onBack();
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      
      {/* 1. Header Section */}
      <div className="bg-blue-600 p-8 pt-12 pb-24 rounded-b-[50px] relative shadow-lg">
        <button 
          onClick={onBack} 
          className="text-white mb-4 flex items-center gap-2 font-bold hover:opacity-80 transition-all"
        >
          <span className="text-xl">←</span> Back
        </button>
        <h2 className="text-3xl font-black text-white text-center tracking-tight">User Profile</h2>
      </div>

      {/* 2. Profile Card */}
      <div className="px-6 mt-[-80px]">
        <div className="bg-white rounded-[40px] p-8 shadow-2xl border border-gray-100 flex flex-col items-center">
          
          {/* Profile Picture with Upload Overlay */}
          <div className="relative">
            <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center overflow-hidden border-4 border-white shadow-xl">
              {/* Checking if the profilePic is a long Base64 string or a short Emoji */}
              {profilePic && profilePic.length > 20 ? (
                <img src={profilePic} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <span className="text-6xl">{profilePic || "👤"}</span>
              )}
            </div>
            
            {/* Camera Icon Overlay - Only visible when editing */}
            {isEditing && (
              <label className="absolute bottom-0 right-0 bg-blue-600 text-white w-10 h-10 rounded-full cursor-pointer shadow-lg hover:bg-blue-700 transition-all flex items-center justify-center border-2 border-white">
                <span className="text-lg">📷</span>
                <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
              </label>
            )}
          </div>

          <div className="w-full mt-6 text-center">
            {isEditing ? (
              <div className="space-y-4">
                <label className="text-xs font-black text-blue-500 uppercase tracking-widest text-left block ml-2">Display Name</label>
                <input 
                  type="text" 
                  value={newName} 
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full p-4 bg-slate-50 rounded-2xl border border-blue-200 text-center font-bold outline-none focus:ring-2 ring-blue-400 transition-all text-gray-800"
                />
                <div className="flex gap-3">
                  <button 
                    onClick={() => {
                      setIsEditing(false);
                      setNewName(user.name); // Reset to original if cancelled
                      setProfilePic(user.avatar);
                    }} 
                    className="flex-1 bg-gray-100 text-gray-500 py-3 rounded-2xl font-bold active:scale-95 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleSave} 
                    className="flex-1 bg-blue-600 text-white py-3 rounded-2xl font-bold shadow-lg shadow-blue-200 active:scale-95 transition-all"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-black text-gray-900 leading-tight">{user.name}</h3>
                <p className="text-gray-400 font-bold text-sm mt-1">Dedicated Health Tracker</p>
                <button 
                  onClick={() => setIsEditing(true)}
                  className="mt-6 w-full py-4 border-2 border-blue-100 text-blue-600 font-black rounded-2xl hover:bg-blue-50 transition-all uppercase text-xs tracking-[0.2em]"
                >
                  Edit Profile
                </button>
              </>
            )}
          </div>
        </div>

        {/* 3. Performance Statistics */}
        <div className="mt-8 grid grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-[35px] shadow-sm border border-gray-50 flex flex-col items-center">
            <span className="text-blue-600 font-black text-2xl">05</span>
            <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-1">Meds Today</p>
          </div>
          <div className="bg-white p-6 rounded-[35px] shadow-sm border border-gray-50 flex flex-col items-center">
            <span className="text-green-500 font-black text-2xl">98%</span>
            <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-1">Consistency</p>
          </div>
        </div>

        {/* Membership Info */}
        <div className="mt-6 text-center">
          <p className="text-gray-300 text-[10px] font-bold uppercase tracking-widest">
            Joined on {user.joinedDate}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Profile;