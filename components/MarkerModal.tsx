import React from 'react';

interface MarkerModalProps {
  markerUrl: string;
  onClose: () => void;
}

const MarkerModal: React.FC<MarkerModalProps> = ({ markerUrl, onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative p-4 bg-white rounded-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <img src={markerUrl} alt="AR Marker" className="max-w-[80vw] max-h-[80vh] object-contain" />
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 bg-white text-gray-800 rounded-full w-10 h-10 flex items-center justify-center text-2xl font-bold shadow-lg hover:bg-gray-200 transition-colors"
          aria-label="Close marker view"
        >
          &times;
        </button>
      </div>
       <p className="absolute bottom-5 text-white text-lg pointer-events-none">Click background to close</p>
    </div>
  );
};

export default MarkerModal;