import { useState, useEffect } from 'react';
import { Menu, X, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useModal } from '../context/ModalContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { openModal } = useModal();

  const navLinks = [
    { name: 'Accueil', href: '#home' },
    { name: 'Trouver un emploi', href: '#jobs' },
    { name: 'Comment ça marche', href: '#how-it-works' },
    { name: 'Avantages', href: '#features' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    setActiveSection(href.substring(1));
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center flex-1">
            <a href="/" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); handleLinkClick('#home'); }} className="flex-shrink-0 flex items-center mr-4 md:mr-8 lg:mr-12">
              <svg width="350" height="70" viewBox="0 0 350 70" xmlns="http://www.w3.org/2000/svg" className="h-[45px] sm:h-[55px] md:h-[60px] w-auto overflow-visible">
                <g transform="translate(5, 8)">
                  {/* Icon Group */}
                  <g transform="translate(0, 0) scale(0.45)">
                    {/* Graduation Cap */}
                    <path d="M60 10 L110 35 L60 60 L10 35 Z" fill="#0a2540" />
                    <path d="M30 45 V65 C30 65 45 75 60 75 C75 75 90 65 90 65 V45" fill="#0a2540" />
                    {/* Tassel */}
                    <path d="M110 35 V65" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
                    <path d="M105 65 L115 65 L110 85 Z" fill="#f59e0b" />
                    
                    {/* Briefcase */}
                    <rect x="40" y="80" width="70" height="50" rx="5" fill="#0a2540" />
                    <path d="M55 80 V72 C55 68 58 65 62 65 H88 C92 65 95 68 95 72 V80" stroke="#0a2540" strokeWidth="4" fill="none" />
                    <rect x="70" y="100" width="10" height="10" rx="2" fill="white" />
                    
                    {/* Book */}
                    <path d="M10 85 C10 85 25 80 45 80 V125 C25 125 10 130 10 130 Z" fill="#3b82f6" />
                    <path d="M80 85 C80 85 65 80 45 80 V125 C65 125 80 130 80 130 Z" fill="#2563eb" />
                  </g>
                  
                  {/* Text Group */}
                  <g transform="translate(68, 30)">
                    <text fontFamily="Inter, sans-serif" fontWeight="800" fontSize="32" fill="#0a2540">
                      ecolesemploi<tspan fill="#f59e0b">.com</tspan>
                    </text>
                    <text y="20" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="10" fill="#64748b" letterSpacing="1.2">
                      FORMATIONS • OPPORTUNITÉS • AVENIR
                    </text>
                  </g>
                </g>
              </svg>
            </a>
            <div className="hidden lg:ml-12 lg:flex lg:space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className={`px-1 py-2 text-sm font-medium transition-colors relative group ${
                    activeSection === link.href.substring(1) ? 'text-brand-blue' : 'text-slate-500 hover:text-brand-blue'
                  }`}
                >
                  {link.name}
                  <span className={`absolute bottom-0 left-0 h-0.5 bg-brand-blue transition-all ${
                    activeSection === link.href.substring(1) ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                </a>
              ))}
            </div>
          </div>
          <div className="hidden lg:flex lg:items-center lg:space-x-4">
            <button 
              onClick={() => openModal('login')}
              className="px-5 py-2 text-sm font-semibold text-brand-blue border border-brand-blue/20 rounded-xl hover:bg-brand-blue/5 transition-all"
            >
              Se connecter
            </button>
            <button 
              onClick={() => openModal('signup')}
              className="px-5 py-2 text-sm font-semibold text-white bg-brand-orange rounded-xl hover:bg-orange-600 transition-all shadow-md shadow-orange-100"
            >
              S'inscrire
            </button>
          </div>
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-slate-400 hover:text-slate-500 hover:bg-slate-100 transition-all"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden bg-white border-t border-slate-100 shadow-xl"
          >
            <div className="px-4 pt-4 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className={`block px-4 py-3 rounded-xl text-base font-medium transition-all ${
                    activeSection === link.href.substring(1) ? 'text-brand-blue bg-blue-50' : 'text-slate-600 hover:text-brand-blue hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 grid grid-cols-2 gap-4">
                <button 
                  onClick={() => openModal('login')}
                  className="w-full py-3 text-sm font-bold text-brand-blue border border-brand-blue/20 rounded-xl"
                >
                  Se connecter
                </button>
                <button 
                  onClick={() => openModal('signup')}
                  className="w-full py-3 text-sm font-bold text-white bg-brand-orange rounded-xl"
                >
                  S'inscrire
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
