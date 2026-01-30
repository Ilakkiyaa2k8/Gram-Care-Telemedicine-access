import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Clock, MessageCircle, Video, ArrowLeft } from 'lucide-react';

const DoctorsPage = () => {
  const navigate = useNavigate();

  const doctors = [
    {
      id: 1,
      name: 'Dr. Rajesh Kumar',
      specialty: 'General Physician',
      experience: 8,
      rating: 4.8,
      fee: 50,
      languages: ['Hindi', 'English'],
      online: true,
      available: 'Available Now'
    },
    {
      id: 2,
      name: 'Dr. Priya Sharma',
      specialty: 'Pediatrician',
      experience: 12,
      rating: 4.9,
      fee: 100,
      languages: ['Hindi', 'Bengali'],
      online: true,
      available: 'Available Now'
    },
    {
      id: 3,
      name: 'Dr. Amit Patel',
      specialty: 'Dermatologist',
      experience: 6,
      rating: 4.7,
      fee: 150,
      languages: ['Hindi', 'Gujarati'],
      online: false,
      available: 'Next: 2:30 PM'
    },
    {
      id: 4,
      name: 'Dr. Sunita Reddy',
      specialty: 'Gynecologist',
      experience: 15,
      rating: 4.9,
      fee: 200,
      languages: ['Hindi', 'Telugu'],
      online: true,
      available: 'Available Now'
    }
  ];

  const bookConsultation = (doctorId: number) => {
    // Save selected doctor
    localStorage.setItem('selected_doctor', doctorId.toString());
    navigate('/booking');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center">
            <button onClick={() => navigate(-1)} className="mr-4">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Available Doctors</h1>
              <p className="text-gray-600">Choose your doctor for video consultation</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        {/* Filters */}
        <div className="mb-6 bg-white p-4 rounded-xl shadow">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <select className="px-4 py-2 border rounded-lg">
              <option>All Specialties</option>
              <option>General Physician</option>
              <option>Pediatrician</option>
              <option>Dermatologist</option>
            </select>
            <select className="px-4 py-2 border rounded-lg">
              <option>All Languages</option>
              <option>Hindi</option>
              <option>English</option>
              <option>Bengali</option>
            </select>
            <select className="px-4 py-2 border rounded-lg">
              <option>Availability</option>
              <option>Online Now</option>
              <option>All Doctors</option>
            </select>
          </div>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl font-bold">{doctor.name}</h3>
                      {doctor.online && (
                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                          Online
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600">{doctor.specialty}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gram-green">₹{doctor.fee}</div>
                    <div className="text-sm text-gray-500">per consultation</div>
                  </div>
                </div>

                {/* Rating & Experience */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="font-semibold">{doctor.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{doctor.experience} years</span>
                  </div>
                  <div className="text-sm text-gray-600">{doctor.available}</div>
                </div>

                {/* Languages */}
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-1">Languages:</p>
                  <div className="flex flex-wrap gap-1">
                    {doctor.languages.map((lang) => (
                      <span key={lang} className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => bookConsultation(doctor.id)}
                    className="bg-gram-green hover:bg-green-700 text-white font-semibold py-2 rounded-lg flex items-center justify-center gap-2"
                  >
                    <Video size={18} />
                    Book Now
                  </button>
                  <button className="bg-white hover:bg-gray-50 text-gray-700 font-semibold py-2 rounded-lg border flex items-center justify-center gap-2">
                    <MessageCircle size={18} />
                    Message
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default DoctorsPage;
