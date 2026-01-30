import React, { useState } from 'react';
import { Pill, Clock, Calendar, Download, Printer, Share2, FileText, CheckCircle } from 'lucide-react';

const PrescriptionPage = () => {
  const [medicines, setMedicines] = useState([
    { name: 'Paracetamol 500mg', dosage: '1 tablet', frequency: '3 times daily', duration: '3 days', instructions: 'After food' },
    { name: 'Cetirizine 10mg', dosage: '1 tablet', frequency: 'At night', duration: '5 days', instructions: 'Before sleep' }
  ]);

  const prescriptionData = {
    doctor: 'Dr. Rajesh Kumar',
    regNumber: 'MCI-12345',
    patient: 'Rahul Sharma',
    age: 28,
    gender: 'Male',
    date: 'Jan 29, 2024',
    diagnosis: 'Viral Fever with cough',
    advice: 'Drink plenty of fluids, take rest, avoid cold food',
    followUp: 'Feb 2, 2024'
  };

  const generatePDF = () => {
    alert('PDF would be generated here');
  };

  const sharePrescription = () => {
    if (navigator.share) {
      navigator.share({
        title: 'GramCare Prescription',
        text: `Prescription from ${prescriptionData.doctor}`,
        url: window.location.href
      });
    } else {
      alert('Prescription link copied to clipboard');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Digital Prescription</h1>
          <p className="text-gray-600">View and manage your prescriptions</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        {/* Prescription Card */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-6">
          {/* GramCare Header */}
          <div className="bg-gram-green text-white p-6 text-center">
            <h1 className="text-3xl font-bold">GramCare</h1>
            <p className="opacity-90">गाँव की सेवा, स्वास्थ्य की रक्षा</p>
            <p className="text-sm opacity-80 mt-2">Village Healthcare for All</p>
          </div>

          {/* Doctor & Patient Info */}
          <div className="p-6 border-b">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-600 mb-2">Doctor</h3>
                <p className="text-lg">{prescriptionData.doctor}</p>
                <p className="text-gray-600 text-sm">Reg: {prescriptionData.regNumber}</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-600 mb-2">Patient</h3>
                <p className="text-lg">{prescriptionData.patient}</p>
                <p className="text-gray-600">{prescriptionData.age} yrs, {prescriptionData.gender}</p>
              </div>
            </div>
          </div>

          {/* Diagnosis */}
          <div className="p-6 border-b">
            <h3 className="font-semibold text-gray-600 mb-2">Diagnosis</h3>
            <p className="text-lg">{prescriptionData.diagnosis}</p>
            <p className="text-gray-600 text-sm mt-2">{prescriptionData.date}</p>
          </div>

          {/* Medicines */}
          <div className="p-6 border-b">
            <div className="flex items-center gap-2 mb-4">
              <Pill className="text-gram-green" />
              <h3 className="text-lg font-semibold">Medications</h3>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left p-3">Medicine</th>
                    <th className="text-left p-3">Dosage</th>
                    <th className="text-left p-3">Frequency</th>
                    <th className="text-left p-3">Duration</th>
                    <th className="text-left p-3">Instructions</th>
                  </tr>
                </thead>
                <tbody>
                  {medicines.map((med, i) => (
                    <tr key={i} className="border-t">
                      <td className="p-3 font-medium">{med.name}</td>
                      <td className="p-3">{med.dosage}</td>
                      <td className="p-3">{med.frequency}</td>
                      <td className="p-3">{med.duration}</td>
                      <td className="p-3">{med.instructions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Advice & Follow-up */}
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-600 mb-2">Medical Advice</h3>
                <p>{prescriptionData.advice}</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="text-gram-green" />
                  <h3 className="font-semibold text-gray-600">Follow-up</h3>
                </div>
                <p>{prescriptionData.followUp}</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 p-4 text-center text-gray-500 text-sm">
            <p>Powered by GramCare - Village Healthcare for All</p>
            <p className="mt-1">Prescription ID: RX-{Date.now().toString().slice(-8)}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={generatePDF}
            className="bg-gram-green hover:bg-green-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
          >
            <Download size={20} />
            Download PDF
          </button>
          <button
            onClick={() => window.print()}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
          >
            <Printer size={20} />
            Print
          </button>
          <button
            onClick={sharePrescription}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
          >
            <Share2 size={20} />
            Share
          </button>
          <button
            onClick={() => alert('Medication reminders set!')}
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
          >
            <Clock size={20} />
            Set Reminders
          </button>
        </div>

        {/* Medicine Schedule */}
        <div className="mt-8 bg-white rounded-xl shadow p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Clock className="text-gram-green" />
            Medicine Schedule
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {['Morning (8 AM)', 'Afternoon (2 PM)', 'Night (8 PM)'].map((time) => (
              <div key={time} className="border rounded-lg p-4">
                <h4 className="font-semibold mb-2">{time}</h4>
                <ul className="space-y-1">
                  {medicines.map((med, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-green-500" />
                      <span>{med.name.split(' ')[0]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default PrescriptionPage;
