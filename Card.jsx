import React, { useState } from 'react';

function Card({ userName = "New User", role = "Guest", bio = "No bio provided." }) { 
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-xl text-white border border-white/20 mb-4 w-72">
      <h2 className="text-2xl font-bold">{userName}</h2>
      <p className="text-gray-300">{role}</p>
      
      {isOpen && (
        <div className="mt-4 p-4 bg-black/20 rounded-xl border border-white/10">
          <p className="text-sm">{bio}</p>
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="mt-4 px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors cursor-pointer"
      >
        {isOpen ? "Hide Profile" : "View Profile"}
      </button>
    </div>
  );
}

export default Card;