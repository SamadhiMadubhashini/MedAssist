import React, { useState } from 'react';

// Backend URL Configuration
const API_BASE_URL = 'http://localhost:5000';

// Props must match the names used in App.js
function LoginPage({ onLoginSuccess, onGoToSignUp }) {
  // --- 1. Keep the saved details in state ---
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // --- 2. Login Logic ---
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Sending data to the backend
      const response = await fetch(`${API_BASE_URL}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // If the login is successful
        alert("Welcome Back!👋");
        onLoginSuccess(); // Go to Dashboard
      } else {
        // If there is an error (e.g. Incorrect password)
        alert(data.message); 
      }
    } catch (error) {
      console.error("Login Error:", error);
      alert("Server connection failed. Is the backend running?");
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-8 font-sans">
      <div className="w-full max-w-sm">
        
        {/* Logo Section */}
        <div className="w-28 h-28 mx-auto mb-8 rounded-full overflow-hidden shadow-xl shadow-gray-100 border border-gray-100">
          <img 
            src="/logo.jpg" 
            alt="MedAssist Logo" 
            className="w-full h-full object-cover" 
          />
        </div>

        <h1 className="text-4xl font-black text-gray-900 text-center mb-2">Welcome Back</h1>
        <p className="text-gray-500 text-center mb-10">Login to manage your medications.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Input */}
          <div>
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full bg-gray-50 p-5 rounded-2xl outline-none border border-gray-100 focus:ring-2 focus:ring-blue-600 transition-all font-semibold text-gray-900"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>

          {/* Password Input */}
          <div>
            <input 
              type="password" 
              placeholder="Password" 
              className="w-full bg-gray-50 p-5 rounded-2xl outline-none border border-gray-100 focus:ring-2 focus:ring-blue-600 transition-all font-semibold text-gray-900"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit"
            className="w-full bg-blue-600 text-white py-5 rounded-[24px] font-black text-xl shadow-xl shadow-blue-100 active:scale-95 transition-all mt-4"
          >
            Login
          </button>
        </form>

        {/* Footer Link */}
        <p className="text-center mt-8 text-gray-500 font-medium">
          Don't have an account? {' '}
          <button 
            onClick={onGoToSignUp} 
            className="text-blue-600 font-bold hover:underline"
          >
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;