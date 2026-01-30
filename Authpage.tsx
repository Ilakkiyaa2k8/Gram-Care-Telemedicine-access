import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { auth, signInWithPhone } from '../firebase';
import { signInWithPhoneNumber, ConfirmationResult } from 'firebase/auth';
import { Phone, Shield, User, Stethoscope, Users } from 'lucide-react';

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const defaultRole = queryParams.get('role') || 'patient';
  
  const [phone, setPhone] = useState('+91');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp' | 'role' | 'profile'>('phone');
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [selectedRole, setSelectedRole] = useState(defaultRole);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendOTP = async () => {
    setLoading(true);
    try {
      const recaptchaVerifier = new RecaptchaVerifier(
        'recaptcha-container',
        { size: 'invisible' },
        auth
      );
      
      const confirmation = await signInWithPhoneNumber(auth, phone, recaptchaVerifier);
      setConfirmationResult(confirmation);
      setStep('otp');
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    setLoading(true);
    try {
      if (confirmationResult) {
        await confirmationResult.confirm(otp);
        setStep('role');
      }
    } catch (error) {
      alert('Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleProfileSubmit = () => {
    // Save user data to localStorage
    const userData = {
      id: 'user_' + Date.now(),
      phone,
      role: selectedRole,
      name,
      createdAt: new Date()
    };
    
    localStorage.setItem('gramcare_user', JSON.stringify(userData));
    navigate(selectedRole === 'patient' ? '/dashboard' : '/doctor-dashboard');
  };

  const roles = [
    { id: 'patient', title: 'Patient', icon: <User />, desc: 'Get medical consultation' },
    { id: 'doctor', title: 'Doctor', icon: <Stethoscope />, desc: 'Provide telemedicine' },
    { id: 'health_worker', title: 'Health Worker', icon: <Users />, desc: 'Assist patients' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-gram-green rounded-full flex items-center justify-center mr-3">
              <span className="text-white text-2xl font-bold">G</span>
            </div>
            <h1 className="text-3xl font-bold text-gram-green">GramCare</h1>
          </div>
          <p className="text-gray-600">गाँव की सेवा, स्वास्थ्य की रक्षा</p>
        </div>

        {step === 'phone' && (
          <>
            <div className="mb-6">
              <label className="block text-gray-700 mb-2 font-medium">
                Enter Phone Number
              </label>
              <div className="flex">
                <div className="bg-gray-100 px-4 py-3 rounded-l-lg border border-r-0">+91</div>
                <input
                  type="tel"
                  value={phone.replace('+91', '')}
                  onChange={(e) => setPhone('+91' + e.target.value.replace(/\D/g, ''))}
                  className="flex-1 px-4 py-3 border rounded-r-lg focus:ring-2 focus:ring-gram-green"
                  placeholder="9876543210"
                  maxLength={10}
                />
              </div>
            </div>
            <button
              onClick={handleSendOTP}
              disabled={loading}
              className="w-full bg-gram-green hover:bg-green-700 text-white font-semibold py-3 rounded-lg"
            >
              {loading ? 'Sending...' : 'Send OTP'}
            </button>
          </>
        )}

        {step === 'otp' && (
          <>
            <div className="mb-6">
              <label className="block text-gray-700 mb-2 font-medium">
                Enter 6-digit OTP
              </label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                className="w-full px-4 py-3 border rounded-lg text-2xl text-center tracking-widest"
              />
            </div>
            <button
              onClick={handleVerifyOTP}
              disabled={loading}
              className="w-full bg-gram-green hover:bg-green-700 text-white font-semibold py-3 rounded-lg"
            >
              {loading ? 'Verifying...' : 'Verify OTP'}
            </button>
          </>
        )}

        {step === 'role' && (
          <>
            <h2 className="text-xl font-semibold text-gray-800 mb-6 text-center">
              Join GramCare as
            </h2>
            <div className="space-y-4 mb-6">
              {roles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`w-full p-4 rounded-lg border-2 flex items-start text-left ${
                    selectedRole === role.id 
                      ? 'border-gram-green bg-green-50' 
                      : 'border-gray-200'
                  }`}
                >
                  <span className="text-2xl mr-4 text-gram-green">{role.icon}</span>
                  <div>
                    <h3 className="font-semibold">{role.title}</h3>
                    <p className="text-sm text-gray-600">{role.desc}</p>
                  </div>
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep('profile')}
              className="w-full bg-gram-green hover:bg-green-700 text-white font-semibold py-3 rounded-lg"
            >
              Continue
            </button>
          </>
        )}

        {step === 'profile' && (
          <>
            <div className="mb-6">
              <label className="block text-gray-700 mb-2 font-medium">
                Your Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 border rounded-lg"
                placeholder="Enter your full name"
              />
            </div>
            <button
              onClick={handleProfileSubmit}
              className="w-full bg-gram-green hover:bg-green-700 text-white font-semibold py-3 rounded-lg"
            >
              Complete Registration
            </button>
          </>
        )}

        <div id="recaptcha-container"></div>
      </div>
    </div>
  );
};

export default LoginPage;
