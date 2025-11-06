import React, { useState, useEffect, useMemo } from 'react';
import HomeView from './components/HomeView';
import ARView from './components/ARView';

const App: React.FC = () => {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setHash(window.location.hash);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const { route, params } = useMemo(() => {
    const hashParts = hash.split('?');
    const route = hashParts[0];
    const params = new URLSearchParams(hashParts[1] || '');
    return { route, params };
  }, [hash]);

  const renderContent = () => {
    if (route === '#/view') {
      const modelUrl = params.get('model');
      const iosModelUrl = params.get('ios_model');
      if (modelUrl) {
        return <ARView modelUrl={modelUrl} iosModelUrl={iosModelUrl || undefined} />;
      }
    }
    // All other views are now handled within HomeView
    return <HomeView />;
  };

  return <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">{renderContent()}</div>;
};

export default App;