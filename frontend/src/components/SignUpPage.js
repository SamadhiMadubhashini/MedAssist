import React, { useState } from 'react';

// Backend URL Configuration
const API_BASE_URL = 'http://localhost:5000';

function SignUpPage({ onSignUpSuccess, onGoToLogin }) {
  // --- 1. State where the form's data is saved ---
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // --- 2. The logic that sends data to the backend ---
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API_BASE_URL}/api/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Account Created Successfully! 🎉 Please Login.");
        onSignUpSuccess(); // Send to the Login page 
      } else {
        // If the email already exists or there is another error
        alert(data.message); 
      }
    } catch (error) {
      console.error("Signup Error:", error);
      alert("Server connection failed. Is the backend running?");
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-8 font-sans">
      <div className="w-full max-w-sm">
        
        {/* Logo Section */}
        <div className="w-28 h-28 mx-auto mb-6 rounded-full overflow-hidden shadow-xl shadow-gray-100 border border-gray-100">
          <img 
            src="/logo.jpg" 
            alt="MedAssist Logo" 
            className="w-full h-full object-cover" 
          />
        </div>

        <div className="text-center mb-8">
           <h1 className="text-4xl font-black text-gray-900 mb-2">Hello!</h1>
           <p className="text-gray-500 font-medium">Create your account to start tracking.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="text" 
            placeholder="Name" 
            className="w-full bg-gray-50 p-5 rounded-2xl outline-none border border-gray-100 focus:ring-2 focus:ring-blue-600 transition-all font-semibold text-gray-900"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required 
          />

          <input 
            type="tel" 
            placeholder="Phone Number" 
            className="w-full bg-gray-50 p-5 rounded-2xl outline-none border border-gray-100 focus:ring-2 focus:ring-blue-600 transition-all font-semibold text-gray-900"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required 
          />

          <input 
            type="email" 
            placeholder="Email Address" 
            className="w-full bg-gray-50 p-5 rounded-2xl outline-none border border-gray-100 focus:ring-2 focus:ring-blue-600 transition-all font-semibold text-gray-900"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />

          <input 
            type="password" 
            placeholder="Password" 
            className="w-full bg-gray-50 p-5 rounded-2xl outline-none border border-gray-100 focus:ring-2 focus:ring-blue-600 transition-all font-semibold text-gray-900"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />

          <button 
            type="submit"
            className="w-full bg-blue-600 text-white py-5 rounded-[24px] font-black text-xl shadow-xl shadow-blue-100 active:scale-95 transition-all mt-4"
          >
            Create Account
          </button>
        </form>

        <p className="text-center mt-8 text-gray-500 font-medium">
          Already have an account? {' '}
          <button 
            onClick={onGoToLogin} 
            className="text-blue-600 font-bold hover:underline"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}

export default SignUpPage;