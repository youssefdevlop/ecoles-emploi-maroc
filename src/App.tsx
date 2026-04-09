import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SchoolGallery from './components/SchoolGallery';
import Categories from './components/Categories';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import RecentJobs from './components/RecentJobs';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Newsletter from './components/Newsletter';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { ModalProvider } from './context/ModalContext';
import { AuthModals } from './components/AuthModals';
import ApplyModal from './components/ApplyModal';
import { JobModal } from './components/JobModal';
import Dashboard from './components/Dashboard';
import { useState } from 'react';

export default function App() {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [userRole, setUserRole] = useState<'candidate' | 'school'>('candidate');

  const handleLogin = (role: 'candidate' | 'school') => {
    setUserRole(role);
    setView('dashboard');
  };

  const handleLogout = () => {
    setView('landing');
  };

  return (
    <ModalProvider>
      <div className="min-h-screen flex flex-col">
        {view === 'landing' ? (
          <>
            <Navbar />
            <main className="flex-grow">
              <Hero />
              <SchoolGallery />
              <Categories />
              <Features />
              <HowItWorks />
              <RecentJobs />
              <Testimonials />
              <FAQ />
              <Newsletter />
              <ContactForm />
            </main>
            <Footer />
          </>
        ) : (
          <Dashboard role={userRole} onLogout={handleLogout} />
        )}
        
        {/* Modals */}
        <AuthModals onLogin={handleLogin} />
        <ApplyModal />
        <JobModal />
      </div>
    </ModalProvider>
  );
}

