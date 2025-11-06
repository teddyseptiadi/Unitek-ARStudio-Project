import React, { useState, useEffect } from 'react';
import Header from './Header';
import StudioView from './StudioView';
import CreateView from './CreateView';

const HomeView: React.FC = () => {
  const [activeView, setActiveView] = useState<'library' | 'create' | null>(null);

  // Listen for hash changes to reset the view when the user clicks the header logo
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#' || window.location.hash === '') {
        setActiveView(null);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const renderContent = () => {
    switch (activeView) {
      case 'library':
        return <StudioView />;
      case 'create':
        return <CreateView />;
      default:
        return (
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
              Create Web AR Experiences in Seconds
            </h2>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-400">
              Choose from our library of 3D models or use your camera to scan an object and bring it to life with Augmented Reality.
            </p>
            <div className="mt-10 flex justify-center items-center flex-col sm:flex-row gap-4">
              <button
                onClick={() => setActiveView('library')}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-gray-200 transition-transform transform hover:scale-105"
              >
                Choose from Library
              </button>
              <button
                onClick={() => setActiveView('create')}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition-transform transform hover:scale-105"
              >
                Scan with Camera
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow flex items-center justify-center px-4 sm:px-6 lg:px-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default HomeView;