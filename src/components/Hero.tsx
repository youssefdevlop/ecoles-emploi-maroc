import { Search, Briefcase, Users, Building2, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { useModal } from '../context/ModalContext';

export default function Hero() {
  const [imageError, setImageError] = useState(false);
  const { openModal } = useModal();
  
  // Reliable image URLs
  const primaryImage = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1200";
  const fallbackImage = "https://picsum.photos/seed/moroccan-teacher-professional/1200/800";

  return (
    <div id="home" className="relative bg-white overflow-hidden">
      {/* The large diagonal green shape from the screenshot */}
      <div className="absolute top-0 right-0 w-[45%] h-full bg-brand-blue/5 transform skew-x-[-15deg] translate-x-[20%] hidden lg:block z-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="py-12 lg:py-24 flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 text-center lg:text-left"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.1] mb-8">
              Trouvez votre place <br />
              dans le monde de <br />
              <span className="text-brand-orange">l'éducation</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 mb-10 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
              La plateforme dédiée à l'emploi scolaire au Maroc. <br className="hidden sm:block" />
              Connectez écoles et talents en toute simplicité.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5 mb-10">
              <button 
                onClick={() => openModal('signup', 'school')}
                className="w-full sm:w-auto px-10 py-4 bg-brand-blue text-white font-bold rounded-2xl hover:bg-slate-800 hover:scale-105 hover:shadow-2xl hover:shadow-slate-300 transition-all shadow-xl shadow-slate-200 active:scale-95"
              >
                Publier une annonce
              </button>
              <button 
                onClick={() => openModal('apply')}
                className="w-full sm:w-auto px-10 py-4 bg-brand-orange text-white font-bold rounded-2xl hover:bg-orange-600 hover:scale-105 hover:shadow-2xl hover:shadow-orange-300 transition-all shadow-xl shadow-orange-200 active:scale-95"
              >
                Créer mon profil
              </button>
            </div>

            {/* Search Bar */}
            <div className="bg-white p-2 rounded-2xl shadow-2xl shadow-slate-200 border border-slate-100 flex flex-col sm:flex-row gap-2 mb-14 max-w-2xl">
              <div className="flex-1 flex items-center px-4 gap-3 border-b sm:border-b-0 sm:border-r border-slate-100 py-2 sm:py-0">
                <Search className="w-5 h-5 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Poste, compétence..." 
                  className="w-full bg-transparent border-none outline-none text-slate-700 placeholder:text-slate-400"
                />
              </div>
              <div className="flex-1 flex items-center px-4 gap-3 py-2 sm:py-0">
                <MapPin className="w-5 h-5 text-slate-400" />
                <select className="w-full bg-transparent border-none outline-none text-slate-700 appearance-none cursor-pointer">
                  <option value="">Toutes les villes</option>
                  <option value="casablanca">Casablanca</option>
                  <option value="rabat">Rabat</option>
                  <option value="marrakech">Marrakech</option>
                  <option value="tanger">Tanger</option>
                </select>
              </div>
              <button className="bg-brand-orange text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-100">
                Rechercher
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 sm:gap-10 pt-10 border-t border-slate-100">
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-2.5 text-brand-accent mb-1.5">
                  <Briefcase className="w-5 h-5" />
                  <span className="text-2xl sm:text-3xl font-black text-slate-900">+500</span>
                </div>
                <span className="text-xs sm:text-sm font-bold text-slate-400 uppercase tracking-wider">Offres d'emploi</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-2.5 text-brand-accent mb-1.5">
                  <Users className="w-5 h-5" />
                  <span className="text-2xl sm:text-3xl font-black text-slate-900">+2 000</span>
                </div>
                <span className="text-xs sm:text-sm font-bold text-slate-400 uppercase tracking-wider">Candidats inscrits</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-2.5 text-brand-accent mb-1.5">
                  <Building2 className="w-5 h-5" />
                  <span className="text-2xl sm:text-3xl font-black text-slate-900">+300</span>
                </div>
                <span className="text-xs sm:text-sm font-bold text-slate-400 uppercase tracking-wider">Établissements</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] border-[12px] border-white bg-slate-100">
              <img 
                key={imageError ? 'fallback' : 'primary'}
                src={imageError ? fallbackImage : primaryImage} 
                alt="Enseignante souriante" 
                className="w-full h-[450px] lg:h-[600px] object-cover transition-opacity duration-500"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
            </div>
            
            {/* Floating elements to match the "feel" of the original */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-8 -right-8 w-32 h-32 bg-brand-blue/10 rounded-full blur-3xl"
            ></motion.div>
            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-orange/10 rounded-full blur-3xl"
            ></motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
