import React, { useState } from 'react';
import QRCode from './QRCode';
import MarkerModal from './MarkerModal';
// FIX: Import 'types.ts' to make the global JSX namespace augmentations available.
import '../types';

const ModelPreviewAndQR: React.FC<{ model: ThreeDModel }> = ({ model }) => {
  const [isMarkerModalOpen, setIsMarkerModalOpen] = useState(false);

  const qrUrl = `${window.location.origin}${window.location.pathname}#/view?model=${encodeURIComponent(model.url)}${model.iosUrl ? `&ios_model=${encodeURIComponent(model.iosUrl)}` : ''}`;
  const markerUrl = "https://jeromeetienne.github.io/AR.js/data/images/HIRO.png";

  return (
    <>
      <section className="mt-12 mb-8 animate-fade-in">
        <div className="max-w-5xl mx-auto bg-gray-800 rounded-xl shadow-lg p-6 md:p-8 grid md:grid-cols-2 gap-8 items-center">
          <div className="w-full h-80 md:h-96 rounded-lg overflow-hidden bg-gray-900 border border-gray-700">
            <model-viewer
                  src={model.url}
                  ios-src={model.iosUrl}
                  alt={`A 3D model of ${model.name}`}
                  camera-controls
                  auto-rotate
                  shadow-intensity="1"
                  poster={model.thumbnail}
                  style={{ width: '100%', height: '100%', '--poster-color': 'transparent' }}
              />
          </div>
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-3xl font-extrabold text-white mb-2">Launch Marker-Based AR</h3>
            <p className="text-gray-400 mb-6">
              Follow these two steps to bring the {model.name} to life.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
              <div className="flex flex-col items-center p-4 bg-gray-900 rounded-lg border border-gray-700">
                  <h4 className="font-bold text-lg mb-2 text-indigo-400">1. Scan QR Code</h4>
                  <p className="text-sm text-gray-400 mb-3">Open the AR camera on your phone.</p>
                  <QRCode url={qrUrl} />
              </div>
               <div className="flex flex-col items-center p-4 bg-gray-900 rounded-lg border border-gray-700">
                  <h4 className="font-bold text-lg mb-2 text-indigo-400">2. Show Marker</h4>
                  <p className="text-sm text-gray-400 mb-3">Point the camera at this image.</p>
                  <div 
                    onClick={() => setIsMarkerModalOpen(true)}
                    className="cursor-pointer"
                    title="Click to view marker fullscreen"
                  >
                    <img src={markerUrl} alt="AR Hiro Marker" className="w-[256px] h-[256px] object-contain p-4 bg-white rounded-md transition-transform transform hover:scale-105" />
                  </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      {isMarkerModalOpen && (
        <MarkerModal markerUrl={markerUrl} onClose={() => setIsMarkerModalOpen(false)} />
      )}
    </>
  );
};

export default ModelPreviewAndQR;