import React, { useState } from 'react';
import ModelPreviewAndQR from './ModelPreviewAndQR';
import { SAMPLE_MODELS } from '../constants';
// FIX: Import 'types.ts' to make global types available.
import '../types';

interface ModelCardProps {
  model: ThreeDModel;
  onSelect: (model: ThreeDModel) => void;
  isSelected: boolean;
}

const ModelCard: React.FC<ModelCardProps> = ({ model, onSelect, isSelected }) => (
  <div
    onClick={() => onSelect(model)}
    className={`cursor-pointer group relative rounded-lg overflow-hidden border-2 transition-all duration-300 ${
      isSelected ? 'border-indigo-500 scale-105 shadow-2xl shadow-indigo-500/30' : 'border-gray-700 hover:border-indigo-600 hover:scale-105'
    }`}
  >
    <img src={model.thumbnail} alt={model.name} className="w-full h-48 object-cover group-hover:opacity-75 transition-opacity" />
    <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all"></div>
    <h3 className="absolute bottom-0 left-0 p-4 text-white font-bold text-lg">{model.name}</h3>
  </div>
);

const PreviewPlaceholder: React.FC = () => (
    <div className="flex flex-col items-center justify-center text-center h-full bg-gray-800 rounded-xl shadow-lg p-8 border-2 border-dashed border-gray-600 min-h-[500px]">
        <svg className="w-16 h-16 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 16V8a2 2 0 00-1-1.732l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.732l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" />
        </svg>
        <h3 className="mt-4 text-xl font-bold text-white">Select a Model</h3>
        <p className="mt-2 text-gray-400">
            Choose a model from the list to see a preview and generate its shareable AR QR code.
        </p>
    </div>
);


const StudioView: React.FC = () => {
  const [selectedModel, setSelectedModel] = useState<ThreeDModel | null>(null);

  const handleSelectModel = (model: ThreeDModel) => {
    setSelectedModel(model);
    // On smaller screens, scroll to the preview section which will be below the list
    if (window.innerWidth < 1024) {
        setTimeout(() => {
            const element = document.getElementById('preview-section');
            if(element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 100);
    }
  };

  return (
    <div className="animate-fade-in w-full">
        <div className="max-w-7xl mx-auto text-center pb-8">
          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
            Model Library
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-400">
            Click on any model to preview it and generate a QR code for your AR experience.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 pb-12">
          {/* Left Column: Model Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {SAMPLE_MODELS.map((model) => (
              <ModelCard
                key={model.id}
                model={model}
                onSelect={handleSelectModel}
                isSelected={selectedModel?.id === model.id}
              />
            ))}
          </div>
          
          {/* Right Column: Preview and QR */}
          <div id="preview-section" className="lg:sticky lg:top-8 h-fit">
            {selectedModel ? (
                <ModelPreviewAndQR model={selectedModel} />
            ) : (
                <PreviewPlaceholder />
            )}
          </div>
        </div>
    </div>
  );
};

export default StudioView;
