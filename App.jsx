import { useState } from 'react'; 
import Card from './Card';

function App() {
  const [bgColor, setBgColor] = useState("bg-slate-900");

  const toggleColor = () => {
    setBgColor(prev => prev === "bg-slate-900" ? "bg-emerald-900" : "bg-slate-900");
  };

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center transition-all duration-500 ${bgColor} p-6`}>
      <h1 className="text-4xl font-extrabold text-white mb-8">Team Directory</h1>
      
      <div className="flex flex-col gap-2">
        <Card 
          userName="Archit" 
          role="Lead Developer" 
          bio="Archit is an expert in React Fiber and the Virtual DOM."
        /> 
        <Card 
          userName="Delba" 
          role="UI Designer" 
          bio="Delba creates high-performance UI components using Tailwind."
        />
        <Card /> 
      </div>

      <button 
        onClick={toggleColor}
        className="mt-8 p-4 bg-white text-black font-bold rounded-full shadow-lg hover:scale-105 active:scale-95 transition-transform cursor-pointer"
      >
        Change Background Color 
      </button>
    </div>
  );
}

export default App;