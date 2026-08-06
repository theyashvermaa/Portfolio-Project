import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Toast from './components/Toast';
import AdminModal from './components/AdminModal';
import CustomCursor from './components/CustomCursor';

function App() {
  const [toast, setToast] = useState({ show: false, type: 'info', message: '' });
  const [adminOpen, setAdminOpen] = useState(false);

  const handleDownloadResume = () => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Yash_Verma_Resume.pdf';
    if (isMobile) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setToast({
      show: true,
      type: 'info',
      message: 'Downloading Yash Verma\'s official resume (PDF)...'
    });
  };

  return (
    <div className="relative min-h-screen bg-[#09090B] text-slate-100 overflow-x-hidden select-none sm:select-auto">
      
      {/* Sleek Dual-Ring Interactive Custom Cursor */}
      <CustomCursor />

      {/* Navigation */}
      <Navbar
        onDownloadResume={handleDownloadResume}
      />

      {/* Main Sections */}
      <main>
        <Hero onDownloadResume={handleDownloadResume} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Achievements />
        <Contact onShowToast={setToast} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Toast Banner */}
      <Toast
        toast={toast}
        onClose={() => setToast({ ...toast, show: false })}
      />

      {/* Admin Portal Modal */}
      <AdminModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        onShowToast={setToast}
      />
    </div>
  );
}

export default App;
