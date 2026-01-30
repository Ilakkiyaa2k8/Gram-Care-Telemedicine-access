import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Video, FileText, Heart, Phone, Bell, Calendar, AlertCircle, User, LogOut } from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('gramcare_user') || '{}');
  
  const [showSymptomChecker, setShowSymptomChecker] = useState(false);

  if (!user.id) {
    navigate('/login');
    return null;
  }

  const quickActions = [
    {
      title: 'New Consultation',
      description: 'Talk to a doctor now',
      icon: <Video className="w-6 h-6" />,
      color: 'bg-gram-green',
      action: () => setShowSymptomChecker(true)
    },
    {
      title: 'My Prescriptions',
      description: 'View all medicines',
      icon: <FileText className="w-6 h-6" />,
      color: 'bg-blue-600',
      action: () => navigate('/prescriptions')
    },
    {
      title: 'Health Records',
      description: 'Medical history',
      icon: <Heart className="w-6 h-6" />,
      color: 'bg-purple-600',
      action: () => navigate('/records')
    },
    {
      title: 'Emergency',
      description: 'Get immediate help',
      icon: <Phone className="w-6 h-6" />,
      color: 'bg-red-600',
      action: () => navigate('/emergency')
    }
  ];

  const consultations = [
    { id: 1, doctor: 'Dr. Rajesh Kumar', date: 'Today 10:30 AM', status: 'Completed' },
    { id: 2, doctor: 'Dr. Priya Sharma', date: 'Yesterday 3:15 PM', status: 'Completed' }
  ];

  const healthTips = [
    'Drink 8-10 glasses of water daily',
    'Wash hands frequently with soap',
    'Eat seasonal fruits and vegetables',
    'Exercise for 30 minutes daily'
  ];

  const handleLogout = () => {
    localStorage.removeItem('gramcare_user');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gram-green rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">G</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gram-green">GramCare</h1>
                <p className="text-xs text-gray-600">नमस्ते, {user.name}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="relative p-2">
                <Bell className="w-6 h-6 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              
              <div className="relative group">
                <button className="flex items-center space-x-2 p-2">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-gram-green" />
                  </div>
                  <span className="font-medium">{user.name?.split(' ')[0]}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border hidden group-hover:block">
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-2 px-4 py-3 hover:bg-gray-50 text-red-600"
                  >
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome, {user.name} 👋
          </h1>
          <p className="text-gray-600">How can GramCare help you today?</p>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={action.action}
                className="bg-white rounded-xl p-4 shadow hover:shadow-lg transition text-left"
              >
                <div className={`${action.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <div className="text-white">{action.icon}</div>
                </div>
                <h3 className="font-semibold mb-1">{action.title}</h3>
                <p className="text-sm text-gray-600">{action.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Consultations */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Consultations</h2>
            <button className="text-gram-green hover:text-green-700">View All</button>
          </div>
          <div className="bg-white rounded-xl shadow overflow-hidden">
            {consultations.map((consult) => (
              <div key={consult.id} className="p-4 border-b last:border-b-0 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">{consult.doctor}</h3>
                    <p className="text-sm text-gray-600">{consult.date}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    consult.status === 'Completed' 
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {consult.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Health Tips */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Heart className="w-5 h-5 mr-2 text-gram-green" />
            Health Tips
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {healthTips.map((tip, index) => (
              <div key={index} className="bg-white/50 rounded-lg p-4">
                <div className="flex items-start">
                  <AlertCircle className="w-5 h-5 text-gram-green mr-2 flex-shrink-0" />
                  <p className="text-sm text-gray-700">{tip}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency SOS */}
        <div className="fixed bottom-6 right-6">
          <button
            onClick={() => navigate('/emergency')}
            className="bg-red-600 hover:bg-red-700 text-white p-4 rounded-full shadow-lg"
          >
            <Phone className="w-6 h-6" />
          </button>
        </div>
      </main>

      {/* Symptom Checker Modal */}
      {showSymptomChecker && <SymptomChecker onClose={() => setShowSymptomChecker(false)} />}
    </div>
  );
};

const SymptomChecker = ({ onClose }: { onClose: () => void }) => {
  const [symptoms, setSymptoms] = useState<string[]>(['Fever', 'Cough']);
  const [currentSymptom, setCurrentSymptom] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const analyzeSymptoms = async () => {
    setLoading(true);
    // Simulate AI analysis
    setTimeout(() => {
      setResult({
        severity: 'urgent',
        specialty: 'General Physician',
        urgency: 'Consult within 24 hours',
        warning: 'High fever detected',
        advice: 'Rest and drink fluids'
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        <div className="bg-gram-green text-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">AI Symptom Checker</h2>
            <button onClick={onClose} className="text-white hover:text-gray-200">✕</button>
          </div>
          <p>Describe your symptoms for intelligent analysis</p>
        </div>

        <div className="p-6 overflow-auto max-h-[70vh]">
          {!result ? (
            <>
              <div className="mb-6">
                <label className="block text-gray-700 mb-2 font-medium">
                  Symptoms
                </label>
                <div className="flex gap-2 mb-4">
                  <input
                    type="text"
                    value={currentSymptom}
                    onChange={(e) => setCurrentSymptom(e.target.value)}
                    placeholder="e.g., headache, fever"
                    className="flex-1 px-4 py-3 border rounded-lg"
                  />
                  <button
                    onClick={() => {
                      if (currentSymptom.trim()) {
                        setSymptoms([...symptoms, currentSymptom.trim()]);
                        setCurrentSymptom('');
                      }
                    }}
                    className="px-4 bg-gram-green text-white rounded-lg"
                  >
                    Add
                  </button>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {symptoms.map((symptom, i) => (
                    <span key={i} className="bg-green-100 text-green-800 px-3 py-1 rounded-lg">
                      {symptom}
                      <button 
                        onClick={() => setSymptoms(symptoms.filter((_, idx) => idx !== i))}
                        className="ml-2 text-green-600"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={analyzeSymptoms}
                disabled={loading || symptoms.length === 0}
                className="w-full bg-gram-green hover:bg-green-700 text-white font-semibold py-4 rounded-lg disabled:opacity-50"
              >
                {loading ? 'Analyzing...' : 'Analyze Symptoms with AI'}
              </button>
            </>
          ) : (
            <div className="space-y-6">
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h3 className="font-bold text-lg text-yellow-800">
                  {result.severity.toUpperCase()} - {result.urgency}
                </h3>
                <p className="text-yellow-700">{result.warning}</p>
              </div>
              
              <div className="bg-white border rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">Recommended</h3>
                <div className="bg-green-50 rounded-lg p-4 mb-4">
                  <div className="text-2xl font-bold text-gram-green">{result.specialty}</div>
                  <div className="text-green-600">Estimated fee: ₹50-100</div>
                </div>
                <p className="text-gray-700">{result.advice}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => window.location.href = '/doctors'}
                  className="bg-gram-green hover:bg-green-700 text-white font-semibold py-3 rounded-lg"
                >
                  Book Consultation
                </button>
                <button
                  onClick={() => setResult(null)}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-lg"
                >
                  Start Over
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
