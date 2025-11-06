import React from 'react';
// FIX: Import 'types.ts' to make the global JSX namespace augmentations available.
import '../types';

interface ARViewProps {
  modelUrl: string;
  iosModelUrl?: string; // No longer used by AR.js but kept for type consistency
}

const ARView: React.FC<ARViewProps> = ({ modelUrl }) => {
  return (
    <div className="w-full h-screen relative">
      {/* The A-Frame scene is not a standard React component, so we use `dangerouslySetInnerHTML` 
          as a workaround to inject the A-Frame markup. This avoids issues with React's diffing algorithm. */}
      <div
        className="w-full h-full"
        dangerouslySetInnerHTML={{
          __html: `
            <a-scene embedded arjs='sourceType: webcam; debugUIEnabled: false;'>
              <a-marker preset="hiro">
                <a-entity
                  gltf-model="url(${modelUrl})"
                  scale="0.8 0.8 0.8"
                  position="0 0.5 0"
                  rotation="-90 0 0"
                ></a-entity>
              </a-marker>
              <a-entity camera></a-entity>
            </a-scene>
          `,
        }}
      />

      <div className="absolute top-4 left-4 max-w-sm bg-gray-900 bg-opacity-70 p-3 rounded-lg text-white text-sm md:text-base pointer-events-none z-10">
        <h4 className="font-bold mb-1">AR Instructions</h4>
        <p>Point your camera at the Hiro marker to see the 3D model appear.</p>
      </div>

       <a href="#" className="absolute top-4 right-4 bg-gray-900 bg-opacity-80 p-3 rounded-lg text-white text-sm md:text-base hover:bg-opacity-100 transition-opacity z-10">
        ← Back to Home
      </a>
    </div>
  );
};

export default ARView;