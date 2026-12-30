import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Toast from './components/Toast';
import AdminModal from './components/AdminModal';
import CustomCursor from './components/CustomCursor';

function App() {
  const [toast, setToast] = useState({ show: false, type: 'info', message: '' });
  const [adminOpen, setAdminOpen] = useState(false);

  // Track which Earth-stage HUD panels are toggled open (Hero, Experience, Projects)
  const [openPanels, setOpenPanels] = useState({
    home: false,
    education: false,
    projects: false
  });
  const [enterActive, setEnterActive] = useState(false);

  const togglePanel = useCallback((key) => {
    setOpenPanels((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  // Wire global Enter / Escape shortcuts matching the "PRESS ↵" hint on each stage
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable) {
        return;
      }

      if (e.key === 'Enter' || e.key === 'Escape') {
        const sections = ['home', 'education', 'projects'];
        const viewportMid = window.innerHeight / 2;

        let activeSection = null;
        let closestDist = Infinity;

        sections.forEach((id) => {
          const el = document.getElementById(id);
          if (!el) return;
          const rect = el.getBoundingClientRect();
          if (rect.top <= viewportMid && rect.bottom >= viewportMid) {
            const dist = Math.abs(rect.top + rect.height / 2 - viewportMid);
            if (dist < closestDist) {
              closestDist = dist;
              activeSection = id;
            }
          }
        });

        if (!activeSection) return;

        if (e.key === 'Escape') {
          setOpenPanels((prev) => ({ ...prev, [activeSection]: false }));
        } else if (e.key === 'Enter' && tag !== 'button' && tag !== 'a') {
          setEnterActive(true);
          togglePanel(activeSection);
          window.setTimeout(() => setEnterActive(false), 180);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePanel]);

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
      message: "Downloading Yash Verma's official resume (PDF)..."
    });
  };

  return (
    <div className="relative min-h-screen bg-[#0B061B] text-slate-100 overflow-x-hidden select-none sm:select-auto">
      <CustomCursor />

      <Navbar onDownloadResume={handleDownloadResume} />

      <main>
        <Hero
          onDownloadResume={handleDownloadResume}
          isOpen={openPanels.home}
          onToggle={() => togglePanel('home')}
          enterActive={enterActive}
        />
        <Skills />
        <Projects
          isOpen={openPanels.projects}
          onToggle={() => togglePanel('projects')}
          enterActive={enterActive}
        />
        <Experience
          isOpen={openPanels.education}
          onToggle={() => togglePanel('education')}
          enterActive={enterActive}
        />
        <Achievements />
        <Contact onShowToast={setToast} />
      </main>

      <Footer />

      <Toast
        toast={toast}
        onClose={() => setToast({ ...toast, show: false })}
      />

      <AdminModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        onShowToast={setToast}
      />
    </div>
  );
}

export default App;
