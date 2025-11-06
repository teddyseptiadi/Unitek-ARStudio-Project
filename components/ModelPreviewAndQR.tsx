import React from 'react';
import QRCode from './QRCode';
// FIX: Removed import for ThreeDModel as it is now available globally.
// FIX: Removed the unnecessary import for '../types'. Global types are now automatically available.
// import '../types';

const ModelPreviewAndQR: React.FC<{ model: ThreeDModel }> = ({ model }) => {
  const qrUrl = `${window.location.origin}${window.location.pathname}#/view?model=${encodeURIComponent(model.url)}${model.iosUrl ? `&ios_model=${encodeURIComponent(model.iosUrl)}` : ''}`;

  return (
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
          <h3 className="text-3xl font-extrabold text-white mb-2">Experience in AR!</h3>
          <p className="text-gray-400 mb-6">Scan the QR code with your phone's camera to place the {model.name} in your own space.</p>
          <div className="p-4 bg-gray-900 rounded-lg border border-gray-700">
             <QRCode url={qrUrl} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModelPreviewAndQR;