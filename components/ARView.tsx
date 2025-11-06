import React from 'react';
// FIX: Removed the unnecessary import for '../types'. Global types are now automatically available.
// import '../types';

interface ARViewProps {
  modelUrl: string;
  iosModelUrl?: string;
}

const ARView: React.FC<ARViewProps> = ({ modelUrl, iosModelUrl }) => {
  return (
    <div className="w-full h-screen relative bg-gray-800">
      <model-viewer
        src={modelUrl}
        ios-src={iosModelUrl}
        alt="A 3D model in AR"
        ar
        ar-modes="webxr scene-viewer quick-look"
        camera-controls
        auto-rotate
        shadow-intensity="1"
        style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
      >
        <button slot="ar-button" className="ar-button absolute bottom-8 right-8 bg-indigo-600 text-white rounded-full px-6 py-4 font-semibold shadow-lg hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900">
          View in your space
        </button>
      </model-viewer>

      <div className="absolute top-4 left-4 max-w-sm bg-gray-900 bg-opacity-70 p-3 rounded-lg text-white text-sm md:text-base pointer-events-none">
        <h4 className="font-bold mb-1">AR Instructions</h4>
        <p>Once AR loads, move your phone around to scan for a flat surface, then tap to place the object.</p>
      </div>

       <a href="#" className="absolute top-4 right-4 bg-gray-900 bg-opacity-80 p-3 rounded-lg text-white text-sm md:text-base hover:bg-opacity-100 transition-opacity">
        ← Back to Home
      </a>
    </div>
  );
};

export default ARView;