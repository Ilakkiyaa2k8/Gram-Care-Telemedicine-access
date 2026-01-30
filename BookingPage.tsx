import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, CheckCircle } from 'lucide-react';

const BookingPage = () => {
  const navigate = useNavigate();
  
  const confirmBooking = () => {
    alert('Consultation booked successfully!');
    navigate('/consultation');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-6">Confirm Booking</h1>
        
        <div className="space-y-4 mb-6">
          <div className="flex items-center gap-3">
            <Calendar className="text-gram-green" />
            <div>
              <p className="font-semibold">Today</p>
              <p className="text-gray-600">Jan 29, 2024</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Clock className="text-gram-green" />
            <div>
              <p className="font-semibold">Immediate Consultation</p>
              <p className="text-gray-600">Doctor will join in 2-5 minutes</p>
            </div>
          </div>
          
          <div className="p-4 bg-green-50 rounded-lg">
            <p className="font-semibold">Dr. Rajesh Kumar</p>
            <p className="text-gray-600">General Physician</p>
            <p className="text-lg font-bold text-gram-green mt-2">₹50</p>
          </div>
        </div>
        
        <button
          onClick={confirmBooking}
          className="w-full bg-gram-green hover:bg-green-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
        >
          <CheckCircle size={20} />
          Confirm & Pay ₹50
        </button>
      </div>
    </div>
  );
};

export default BookingPage;