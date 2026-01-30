import React, { useState } from 'react';
import { Video, VideoOff, Mic, MicOff, PhoneOff, MessageSquare, Share2, User } from 'lucide-react';

const ConsultationPage = () => {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: 'Welcome to GramCare consultation!', sender: 'system' },
    { id: 2, text: 'Hello Doctor, I have fever and cough.', sender: 'patient' },
    { id: 3, text: 'Hello, how many days have you had fever?', sender: 'doctor' }
  ]);
  const [newMessage, setNewMessage] = useState('');

  const doctorInfo = {
    name: 'Dr. Rajesh Kumar',
    specialty: 'General Physician'
  };

  const sendMessage = () => {
    if (newMessage.trim()) {
      setMessages([...messages, { 
        id: messages.length + 1, 
        text: newMessage, 
        sender: 'patient' 
      }]);
      setNewMessage('');
    }
  };

  return (
    <div className="h-screen bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="bg-gray-800 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gram-green rounded-full flex items-center justify-center">
                <span className="font-bold">G</span>
              </div>
              <span className="font-semibold">GramCare Consultation</span>
            </div>
            <div className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
              Good Connection
            </div>
            <div className="px-3 py-1 bg-gray-700 rounded-full font-mono">
              05:23
            </div>
          </div>
          <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg flex items-center gap-2">
            <PhoneOff size={20} />
            End Call
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Video Area */}
        <div className="flex-1 relative">
          {/* Doctor Video (Simulated) */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="w-32 h-32 bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
                <User size={64} />
              </div>
              <h2 className="text-2xl font-bold">{doctorInfo.name}</h2>
              <p className="text-gray-300">{doctorInfo.specialty}</p>
              <p className="text-gray-400 mt-4">Video feed would appear here</p>
            </div>
          </div>
          
          {/* Patient Self View */}
          <div className="absolute bottom-4 right-4 w-48 h-36 bg-gray-800 rounded-lg border-2 border-white overflow-hidden">
            <div className="w-full h-full bg-gray-700 flex items-center justify-center">
              <Video className="w-12 h-12 text-white" />
            </div>
          </div>
          
          {/* Doctor Info */}
          <div className="absolute top-4 left-4 bg-black/50 text-white p-3 rounded-lg backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gram-green rounded-full flex items-center justify-center">
                <User size={20} />
              </div>
              <div>
                <div className="font-semibold">{doctorInfo.name}</div>
                <div className="text-sm opacity-80">Doctor</div>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Sidebar */}
        {showChat && (
          <div className="w-80 bg-gray-800 flex flex-col">
            <div className="p-4 border-b border-gray-700">
              <div className="flex items-center justify-between">
                <h3 className="text-white font-semibold">Chat</h3>
                <button onClick={() => setShowChat(false)} className="text-gray-400">✕</button>
              </div>
            </div>
            
            <div className="flex-1 overflow-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`p-3 rounded-lg max-w-[80%] ${
                  msg.sender === 'patient' 
                    ? 'bg-gram-green text-white ml-auto'
                    : msg.sender === 'system'
                    ? 'bg-gray-700 text-gray-300'
                    : 'bg-blue-600 text-white'
                }`}>
                  <div className="text-xs opacity-70 mb-1">
                    {msg.sender === 'patient' ? 'You' : 
                     msg.sender === 'system' ? 'GramCare' : 'Doctor'}
                  </div>
                  <div>{msg.text}</div>
                </div>
              ))}
            </div>
            
            <div className="p-4 border-t border-gray-700">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Type a message..."
                  className="flex-1 bg-gray-700 text-white px-4 py-2 rounded-lg"
                />
                <button onClick={sendMessage} className="bg-gram-green text-white px-4 py-2 rounded-lg">
                  Send
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="bg-gray-800 p-4">
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={() => setIsVideoOn(!isVideoOn)}
            className={`p-3 rounded-full ${isVideoOn ? 'bg-gray-700' : 'bg-red-600'}`}
          >
            {isVideoOn ? <Video size={24} /> : <VideoOff size={24} />}
          </button>
          <button
            onClick={() => setIsAudioOn(!isAudioOn)}
            className={`p-3 rounded-full ${isAudioOn ? 'bg-gray-700' : 'bg-red-600'}`}
          >
            {isAudioOn ? <Mic size={24} /> : <MicOff size={24} />}
          </button>
          <button className="p-3 rounded-full bg-gray-700">
            <Share2 size={24} />
          </button>
          <button
            onClick={() => setShowChat(!showChat)}
            className={`p-3 rounded-full ${showChat ? 'bg-blue-600' : 'bg-gray-700'}`}
          >
            <MessageSquare size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConsultationPage;
