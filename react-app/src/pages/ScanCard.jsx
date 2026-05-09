import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';

export default function ScanCard() {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center p-md text-white">
        <Button variant="ghost" className="text-white" onClick={() => navigate(-1)}>
          <span className="material-symbols-outlined">close</span>
        </Button>
        <div className="flex gap-md">
          <span className="material-symbols-outlined">flash_off</span>
          <span className="material-symbols-outlined">info</span>
        </div>
      </div>

      {/* Viewfinder Area */}
      <div className="flex-1 relative flex items-center justify-center p-xl">
        {/* Mock Viewfinder Overlay */}
        <div className="w-full aspect-[1.6/1] border-2 border-secondary rounded-2xl relative">
          {/* Corner Markers */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-secondary -mt-1 -ml-1 rounded-tl-xl" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-secondary -mt-1 -mr-1 rounded-tr-xl" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-secondary -mb-1 -ml-1 rounded-bl-xl" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-secondary -mb-1 -mr-1 rounded-br-xl" />
          
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-white/60 font-label-caps uppercase tracking-widest">Align Card Within Frame</p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-black/40 backdrop-blur-md p-xl flex items-center justify-around pb-safe">
        <Button size="icon" variant="ghost" className="text-white">
          <span className="material-symbols-outlined text-3xl">image</span>
        </Button>
        
        {/* Shutter Button */}
        <motion.button 
          className="w-20 h-20 rounded-full border-4 border-white p-1"
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate('/review')}
        >
          <div className="w-full h-full rounded-full bg-white" />
        </motion.button>

        <Button size="icon" variant="ghost" className="text-white">
          <span className="material-symbols-outlined text-3xl">history</span>
        </Button>
      </div>

      {/* OCR Hint */}
      <div className="absolute bottom-40 left-0 w-full text-center">
        <p className="text-white/80 text-body-sm px-xl">Position the card clearly for best OCR results</p>
      </div>
    </div>
  );
}
