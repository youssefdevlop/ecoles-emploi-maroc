import React, { useState } from 'react';
import { 
  User, Mail, Phone, MapPin, GraduationCap, Briefcase, 
  Clock, FileText, CheckCircle2, ChevronRight, ChevronLeft,
  School, ShieldCheck, Users, Palette, Calculator, Languages
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useModal } from '../context/ModalContext';
import Modal from './Modal';

type ProfileType = 'teacher' | 'admin' | 'support' | null;

export default function ApplyModal() {
  const { activeModal, closeModal } = useModal();
  const [step, setStep] = useState(1);
  const [profileType, setProfileType] = useState<ProfileType>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      closeModal();
      setStep(1);
      setProfileType(null);
      setIsSubmitted(false);
    }, 3000);
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-xl font-bold text-slate-900 mb-2">Quel type de profil souhaitez-vous créer ?</h3>
        <p className="text-slate-500 text-sm">Choisissez la catégorie qui correspond le mieux à votre expertise.</p>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {[
          { id: 'teacher', title: 'Personnel Enseignant', icon: GraduationCap, desc: 'Professeurs, Instituteurs, Intervenants', color: 'bg-blue-50 text-blue-600 border-blue-100' },
          { id: 'admin', title: 'Personnel Administratif', icon: ShieldCheck, desc: 'Directeur, Secrétaire, Comptable', color: 'bg-amber-50 text-amber-600 border-amber-100' },
          { id: 'support', title: 'Soutien & Technique', icon: Users, desc: 'Surveillants, ATSEM, Maintenance', color: 'bg-emerald-50 text-emerald-600 border-emerald-100' }
        ].map((type) => (
          <button
            key={type.id}
            onClick={() => {
              setProfileType(type.id as ProfileType);
              handleNext();
            }}
            className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition-all text-left hover:scale-[1.02] active:scale-[0.98] ${
              profileType === type.id ? 'border-brand-orange bg-orange-50/30' : 'border-slate-100 hover:border-slate-200 bg-white'
            }`}
          >
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${type.color}`}>
              <type.icon className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900">{type.title}</h4>
              <p className="text-xs text-slate-500">{type.desc}</p>
            </div>
            <ChevronRight className="ml-auto w-5 h-5 text-slate-300" />
          </button>
        ))}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-sm font-bold text-slate-700">Nom</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input type="text" placeholder="Nom" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all" />
          </div>
        </div>
        <div className="space-y-1">
          <label className="text-sm font-bold text-slate-700">Prénom</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input type="text" placeholder="Prénom" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all" />
          </div>
        </div>
      </div>
      <div className="space-y-1">
        <label className="text-sm font-bold text-slate-700">Email</label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input type="email" placeholder="votre@email.com" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all" />
        </div>
      </div>
      <div className="space-y-1">
        <label className="text-sm font-bold text-slate-700">Téléphone</label>
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input type="tel" placeholder="06 00 00 00 00" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all" />
        </div>
      </div>
      <div className="space-y-1">
        <label className="text-sm font-bold text-slate-700">Ville de résidence</label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input type="text" placeholder="Casablanca" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all" />
        </div>
      </div>
      <div className="flex gap-3 pt-4">
        <button onClick={handleBack} className="flex-1 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-all flex items-center justify-center gap-2">
          <ChevronLeft className="w-5 h-5" /> Retour
        </button>
        <button onClick={handleNext} className="flex-[2] py-3 bg-brand-orange text-white font-bold rounded-xl hover:bg-orange-600 transition-all shadow-lg shadow-orange-100 flex items-center justify-center gap-2">
          Continuer <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      {profileType === 'teacher' && (
        <>
          <div className="space-y-1">
            <label className="text-sm font-bold text-slate-700">Matière(s) enseignée(s)</label>
            <input type="text" placeholder="Ex: Mathématiques, Français..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all" />
          </div>
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 block">Niveaux d'intervention</label>
            <div className="grid grid-cols-2 gap-3">
              {['Maternelle', 'Primaire', 'Collège', 'Lycée'].map(level => (
                <label key={level} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200 cursor-pointer hover:bg-white transition-all">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-brand-orange focus:ring-brand-orange" />
                  <span className="text-sm text-slate-600 font-medium">{level}</span>
                </label>
              ))}
            </div>
          </div>
        </>
      )}

      {profileType === 'admin' && (
        <>
          <div className="space-y-1">
            <label className="text-sm font-bold text-slate-700">Poste visé</label>
            <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all">
              <option>Directeur / Directeur Pédagogique</option>
              <option>Secrétaire</option>
              <option>Comptable</option>
              <option>Surveillant Général</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-bold text-slate-700">Logiciels maîtrisés</label>
            <input type="text" placeholder="Ex: Massar, Scolamanager, Excel..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all" />
          </div>
        </>
      )}

      {profileType === 'support' && (
        <>
          <div className="space-y-1">
            <label className="text-sm font-bold text-slate-700">Domaine de compétence</label>
            <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all">
              <option>Surveillance / Encadrement</option>
              <option>Aide maternelle (ATSEM)</option>
              <option>Maintenance / Technique</option>
              <option>Restauration / Cantine</option>
              <option>Transport Scolaire</option>
            </select>
          </div>
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 block">Certifications</label>
            <div className="grid grid-cols-1 gap-2">
              {['Brevet de secourisme (SST/PSC1)', 'BAFA', 'Permis de conduire D'].map(cert => (
                <label key={cert} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200 cursor-pointer hover:bg-white transition-all">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-brand-orange focus:ring-brand-orange" />
                  <span className="text-sm text-slate-600 font-medium">{cert}</span>
                </label>
              ))}
            </div>
          </div>
        </>
      )}

      <div className="space-y-1">
        <label className="text-sm font-bold text-slate-700">Années d'expérience</label>
        <input type="number" placeholder="0" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all" />
      </div>

      <div className="flex gap-3 pt-4">
        <button onClick={handleBack} className="flex-1 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-all flex items-center justify-center gap-2">
          <ChevronLeft className="w-5 h-5" /> Retour
        </button>
        <button onClick={handleNext} className="flex-[2] py-3 bg-brand-orange text-white font-bold rounded-xl hover:bg-orange-600 transition-all shadow-lg shadow-orange-100 flex items-center justify-center gap-2">
          Continuer <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 border-dashed">
          <label className="flex flex-col items-center gap-2 cursor-pointer">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
              <FileText className="w-6 h-6 text-brand-orange" />
            </div>
            <span className="text-sm font-bold text-slate-700">Télécharger votre CV (PDF)</span>
            <span className="text-xs text-slate-400">Glissez-déposez ou cliquez ici</span>
            <input type="file" className="hidden" accept=".pdf,.doc,.docx" />
          </label>
        </div>
        
        <div className="space-y-1">
          <label className="text-sm font-bold text-slate-700">Disponibilité</label>
          <div className="relative">
            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input type="text" placeholder="Ex: Immédiate, sous 1 mois..." className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all" />
          </div>
        </div>

        <div className="space-y-3">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" required className="w-4 h-4 rounded border-slate-300 text-brand-orange focus:ring-brand-orange" />
            <span className="text-xs text-slate-500">J'accepte que mes données soient partagées avec les établissements partenaires.</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" required className="w-4 h-4 rounded border-slate-300 text-brand-orange focus:ring-brand-orange" />
            <span className="text-xs text-slate-500">Je certifie l'exactitude des informations fournies.</span>
          </label>
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <button type="button" onClick={handleBack} className="flex-1 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-all flex items-center justify-center gap-2">
          <ChevronLeft className="w-5 h-5" /> Retour
        </button>
        <button type="submit" className="flex-[2] py-3 bg-brand-orange text-white font-bold rounded-xl hover:bg-orange-600 transition-all shadow-lg shadow-orange-100 flex items-center justify-center gap-2">
          Finaliser mon profil <CheckCircle2 className="w-5 h-5" />
        </button>
      </div>
    </form>
  );

  const renderSuccess = () => (
    <div className="text-center py-12">
      <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle2 className="w-10 h-10" />
      </div>
      <h3 className="text-2xl font-bold text-slate-900 mb-2">Profil créé avec succès !</h3>
      <p className="text-slate-600 mb-8">
        Votre candidature a été enregistrée. Les établissements correspondants pourront désormais vous contacter.
      </p>
      <div className="animate-pulse text-brand-orange font-bold">
        Redirection en cours...
      </div>
    </div>
  );

  return (
    <Modal
      isOpen={activeModal === 'apply'}
      onClose={closeModal}
      title={isSubmitted ? "" : `Candidature : Étape ${step}/4`}
    >
      <div className="max-h-[80vh] overflow-y-auto px-1">
        <AnimatePresence mode="wait">
          {isSubmitted ? (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
              {renderSuccess()}
            </motion.div>
          ) : (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {step === 1 && renderStep1()}
              {step === 2 && renderStep2()}
              {step === 3 && renderStep3()}
              {step === 4 && renderStep4()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Modal>
  );
}
