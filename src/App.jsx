import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';

function App() {
  // This state variable holds whatever the user types into the input box
  const [text, setText] = useState('');

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      
      {/* Our Main Card */}
      <div className="bg-white p-8 rounded-2xl w-full max-w-md flex flex-col items-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">QR Code Generator</h1>
        
        {/* The Input Field */}
        <input 
          type="text" 
          placeholder="Enter a URL or text..." 
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-6"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        
        {/* The QR Code Display Area */}
        <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 flex justify-center items-center min-h-[250px] min-w-[250px]">
          {text ? (
             <QRCodeSVG value={text} size={200} />
          ) : (
             <p className="text-gray-400 text-sm">Type something to generate</p>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;