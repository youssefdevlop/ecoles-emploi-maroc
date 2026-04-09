import { GraduationCap, School, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useModal } from '../context/ModalContext';

export default function Features() {
  const { openModal } = useModal();
  return (
    <section id="features" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 mb-6">
            Une plateforme pensée <span className="text-brand-orange">pour vous</span>
          </h2>
          <p className="text-slate-500 text-lg sm:text-xl max-w-3xl mx-auto font-medium">
            Que vous soyez une école à la recherche de talents ou un candidat en quête d'opportunités, 
            Ecoles Emploi Maroc est votre partenaire de confiance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-white p-10 rounded-[2.5rem] shadow-[0_20px_40px_-12px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col sm:flex-row gap-8 items-center sm:items-start text-center sm:text-left group"
          >
            <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
              <GraduationCap className="w-10 h-10 text-brand-blue" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 mb-4">Pour les candidats</h3>
              <p className="text-slate-500 text-lg mb-6 leading-relaxed">
                Trouvez des opportunités d'emploi adaptées à votre profil dans des établissements de confiance.
              </p>
              <button 
                onClick={() => openModal('apply')}
                className="inline-flex items-center gap-3 text-brand-blue font-bold text-lg hover:gap-5 transition-all"
              >
                Créer mon profil <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-white p-10 rounded-[2.5rem] shadow-[0_20px_40px_-12px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col sm:flex-row gap-8 items-center sm:items-start text-center sm:text-left group"
          >
            <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
              <School className="w-10 h-10 text-brand-blue" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 mb-4">Pour les écoles</h3>
              <p className="text-slate-500 text-lg mb-6 leading-relaxed">
                Publiez vos annonces et trouvez rapidement les meilleurs profils pour vos besoins.
              </p>
              <button 
                onClick={() => openModal('signup', 'school')}
                className="inline-flex items-center gap-3 text-brand-blue font-bold text-lg hover:gap-5 transition-all"
              >
                Publier une annonce <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
