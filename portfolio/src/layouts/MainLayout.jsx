import React, { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Sidebar from '../components/Sidebar/Sidebar';
import Footer from '../components/Footer/Footer';
import ScrollProgressBar from '../components/ui/ScrollProgressBar';
import ScrollCanvasBackground from '../components/ScrollCanvasBackground';

const MainLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen text-slate-100 selection:bg-theme-primary/30 selection:text-slate-100 theme-transition relative">
      <ScrollProgressBar />
      
      {/* Scroll animation canvas sits at z-0 underneath all content */}
      <ScrollCanvasBackground />
      
      {/* Sits at relative z-10 to guarantee content stays above the fixed background */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        
        <main className="relative pt-20 pb-16 md:pb-0 flex-grow">
          {children}
        </main>
        
        <Footer />
      </div>
    </div>
  );
};

export default MainLayout;
