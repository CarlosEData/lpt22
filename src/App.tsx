import { useState } from 'react';
import Home from './pages/Home';
import ComingSoon from './pages/ComingSoon';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'coming-soon'>('home');

  return (
    <div className="min-h-screen bg-black text-white">
      {currentPage === 'home' ? (
        <Home onNavigate={() => setCurrentPage('coming-soon')} />
      ) : (
        <ComingSoon onNavigateBack={() => setCurrentPage('home')} />
      )}
    </div>
  );
}
