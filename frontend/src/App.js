import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import SignUpPage from './components/SignUpPage';
import Dashboard from './components/Dashboard';
import AddMedicationStep1 from './components/AddMedicationStep1';
import AddMedicationStep2 from './components/AddMedicationStep2';
import AddMedicationStep3 from './components/AddMedicationStep3';
import SuccessScreen from './components/SuccessScreen'; 
import MedicationDetails from './components/MedicationDetails'; 
import AlarmModal from './components/AlarmModal'; 
import Profile from './components/Profile'; 
import { useNotification } from './hooks/useNotification'; 

// Backend URL Configuration
const API_BASE_URL = 'http://localhost:5000';

function App() {
  // --- 1. DATA & NAVIGATION STATE ---
  const [currentPage, setCurrentPage] = useState('landing');
  const [tempMedData, setTempMedData] = useState({});
  const [allReminders, setAllReminders] = useState([]);
  const [selectedMedication, setSelectedMedication] = useState(null);
  
  // --- 2. USER PROFILE STATE ---
  const [userData, setUserData] = useState(() => {
    const savedProfile = localStorage.getItem("user_profile");
    return savedProfile ? JSON.parse(savedProfile) : {
      name: "John Doe",
      avatar: "👤",
      joinedDate: new Date().toLocaleDateString()
    };
  });

  useEffect(() => {
    localStorage.setItem("user_profile", JSON.stringify(userData));
  }, [userData]);

  // --- 3. ALARM SYSTEM STATE ---
  const [isRinging, setIsRinging] = useState(false);
  const [activeMed, setActiveMed] = useState(null);
  const [currentAudio, setCurrentAudio] = useState(null);
  
  // To remember dismissed medications
  const [dismissedMeds, setDismissedMeds] = useState({});

  // --- 4. BACKEND FETCH LOGIC ---
  const fetchMedications = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/medicine/all`);
      const data = await response.json();
      setAllReminders(data); 
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchMedications();
  }, [currentPage]);

  // --- 5. ALARM HANDLERS ---
  const handleAlarmTrigger = (med, audioObj) => {
    const currentMinute = new Date().getMinutes();
    const currentHour = new Date().getHours();
    const timeKey = `${currentHour}:${currentMinute}`;

    if (!isRinging && dismissedMeds[med._id] !== timeKey) {
      setActiveMed(med);
      setIsRinging(true);
      setCurrentAudio(audioObj);
      audioObj.play().catch(e => console.log("Interaction needed..."));
    }
  };

  const stopAlarm = () => {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }

    if (activeMed) {
      const currentMinute = new Date().getMinutes();
      const currentHour = new Date().getHours();
      const timeKey = `${currentHour}:${currentMinute}`;

      setDismissedMeds(prev => ({
        ...prev,
        [activeMed._id]: timeKey
      }));
    }

    setIsRinging(false);
    setActiveMed(null);
  };

  useNotification(allReminders, handleAlarmTrigger);

  // --- 6. NAVIGATION ---
  const navigateTo = (page) => setCurrentPage(page);

  const handleViewDetails = (medication) => {
    setSelectedMedication(medication); 
    navigateTo('details'); 
  };

  // --- 7. MEDICATION FORM HANDLERS ---
  const handleStep1Next = (data) => {
    setTempMedData({ ...tempMedData, ...data });
    navigateTo('add-step2');
  };

  const handleStep2Next = (data) => {
    setTempMedData({ ...tempMedData, ...data });
    navigateTo('add-step3'); 
  };

  const handleFinalFinish = (finalStepData) => {
    const completeMedication = { 
      name: tempMedData.name,
      dosage: `${tempMedData.dosagePerIntake || tempMedData.dosage || "1"} Pill(s)`, 
      times: finalStepData.reminderTimes || finalStepData.times || [], 
      duration: tempMedData.duration,
      instructions: finalStepData.instructions || "",
      medicineImage: finalStepData.medicineImage || ""
    };
    saveMedication(completeMedication);
  };

  const saveMedication = async (newMed) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/medicine/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMed),
      });

      if (response.ok) {
        await fetchMedications(); 
        setTempMedData({}); 
        navigateTo('success'); 
      } else {
        alert("Action failed. Please try again.");
      }
    } catch (error) {
      console.error("Error connecting to backend:", error);
      alert("Server connection failed.");
    }
  };

  // --- 8. DELETE FROM MONGODB (FIXED) ---
  const deleteMedication = async (medication) => {
    // Check if medication object or direct string ID was passed
    const id = typeof medication === 'object' ? (medication._id || medication.id) : medication;

    if (!id) {
      alert("Error: Medication ID missing.");
      return;
    }

    const confirmDelete = window.confirm("Delete this medication reminder?");
    if (confirmDelete) {
      try {
        const response = await fetch(`${API_BASE_URL}/api/medicine/delete/${id}`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json'
          }
        });

        if (response.ok) {
          alert("Medication deleted successfully.");
          // Update the UI state instantly
          setAllReminders(prev => prev.filter(item => (item._id || item.id) !== id));
          // Refetch from database to ensure sync
          await fetchMedications(); 
        } else {
          alert("Action failed. Server could not find the record.");
        }
      } catch (error) {
        console.error("Delete error:", error);
        alert("Server connection failed.");
      }
    }
  };
  
  return (
    <div className="App">
      {isRinging && <AlarmModal medication={activeMed} onStop={stopAlarm} />}
      
      {currentPage === 'landing' && <LandingPage onGetStarted={() => navigateTo('login')} />}
      {currentPage === 'login' && <LoginPage onLoginSuccess={() => navigateTo('dashboard')} onGoToSignUp={() => navigateTo('signup')} />}
      {currentPage === 'signup' && <SignUpPage onSignUpSuccess={() => navigateTo('login')} onGoToLogin={() => navigateTo('login')} />}
      
      {currentPage === 'dashboard' && (
        <Dashboard 
          reminders={allReminders}
          user={userData} 
          onAddNew={() => navigateTo('add-step1')} 
          onLogout={() => navigateTo('login')}
          onViewDetails={handleViewDetails}
          onViewProfile={() => navigateTo('profile')} 
          onDelete={deleteMedication}
        />
      )}

      {currentPage === 'profile' && <Profile user={userData} onBack={() => navigateTo('dashboard')} onUpdateUser={(newData) => setUserData(newData)} />}
      {currentPage === 'details' && <MedicationDetails medication={selectedMedication} onBack={() => navigateTo('dashboard')} />}
      {currentPage === 'add-step1' && <AddMedicationStep1 onNext={handleStep1Next} onBack={() => navigateTo('dashboard')} />}
      {currentPage === 'add-step2' && <AddMedicationStep2 medicationData={tempMedData} onNext={handleStep2Next} onBack={() => navigateTo('add-step1')} />}
      {currentPage === 'add-step3' && <AddMedicationStep3 medicationData={tempMedData} onFinish={handleFinalFinish} onBack={() => navigateTo('add-step2')} />}
      {currentPage === 'success' && <SuccessScreen onDone={() => navigateTo('dashboard')} />}
    </div>
  );
}

export default App;