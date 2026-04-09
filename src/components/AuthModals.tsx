import React, { useState } from 'react';
import { Mail, Lock, User, GraduationCap, School, MapPin } from 'lucide-react';
import { useModal } from '../context/ModalContext';
import Modal from './Modal';

interface AuthModalsProps {
  onLogin: (role: 'candidate' | 'school') => void;
}

export function AuthModals({ onLogin }: AuthModalsProps) {
  const { activeModal, closeModal, openModal, initialRole } = useModal();
  const [signupRole, setSignupRole] = useState<'candidate' | 'school'>('candidate');
  const [loginRole, setLoginRole] = useState<'candidate' | 'school'>('candidate');

  // Update signupRole when initialRole changes (e.g. when opening from Hero)
  React.useEffect(() => {
    if (activeModal === 'signup') {
      setSignupRole(initialRole);
    }
  }, [activeModal, initialRole]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    onLogin(loginRole);
    closeModal();
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate signup
    onLogin(signupRole);
    closeModal();
  };

  return (
    <>
      {/* Login Modal */}
      <Modal
        isOpen={activeModal === 'login'}
        onClose={closeModal}
        title="Se connecter"
      >
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="grid grid-cols-2 gap-4 mb-6">
            <button
              type="button"
              onClick={() => setLoginRole('candidate')}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                loginRole === 'candidate'
                  ? 'border-brand-orange bg-orange-50 text-brand-orange'
                  : 'border-slate-100 text-slate-400 hover:border-slate-200'
              }`}
            >
              <GraduationCap className="w-6 h-6" />
              <span className="text-xs font-bold uppercase">Candidat</span>
            </button>
            <button
              type="button"
              onClick={() => setLoginRole('school')}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                loginRole === 'school'
                  ? 'border-brand-blue bg-blue-50 text-brand-blue'
                  : 'border-slate-100 text-slate-400 hover:border-slate-200'
              }`}
            >
              <School className="w-6 h-6" />
              <span className="text-xs font-bold uppercase">École</span>
            </button>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="votre@email.com"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Mot de passe</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none transition-all"
                />
              </div>
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-brand-blue text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
          >
            Se connecter
          </button>
          <div className="text-center">
            <p className="text-sm text-slate-500">
              Pas encore de compte ?{' '}
              <button
                type="button"
                onClick={() => openModal('signup')}
                className="text-brand-blue font-bold hover:underline"
              >
                S'inscrire
              </button>
            </p>
          </div>
        </form>
      </Modal>

      {/* Signup Modal */}
      <Modal
        isOpen={activeModal === 'signup'}
        onClose={closeModal}
        title="S'inscrire"
      >
        <form onSubmit={handleSignup} className="space-y-6">
          <div className="grid grid-cols-2 gap-4 mb-6">
            <button
              type="button"
              onClick={() => setSignupRole('candidate')}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                signupRole === 'candidate'
                  ? 'border-brand-orange bg-orange-50 text-brand-orange'
                  : 'border-slate-100 text-slate-400 hover:border-slate-200'
              }`}
            >
              <GraduationCap className="w-6 h-6" />
              <span className="text-xs font-bold uppercase">Candidat</span>
            </button>
            <button
              type="button"
              onClick={() => setSignupRole('school')}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                signupRole === 'school'
                  ? 'border-brand-blue bg-blue-50 text-brand-blue'
                  : 'border-slate-100 text-slate-400 hover:border-slate-200'
              }`}
            >
              <School className="w-6 h-6" />
              <span className="text-xs font-bold uppercase">École</span>
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                {signupRole === 'candidate' ? 'Nom complet' : "Nom de l'établissement"}
              </label>
              <div className="relative">
                {signupRole === 'candidate' ? (
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                ) : (
                  <School className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                )}
                <input
                  type="text"
                  required
                  placeholder={signupRole === 'candidate' ? 'Jean Dupont' : 'École Internationale'}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none transition-all"
                />
              </div>
            </div>

            {signupRole === 'school' && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Ville</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="Casablanca"
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Type d'école</label>
                  <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none transition-all">
                    <option>Maternelle</option>
                    <option>Primaire</option>
                    <option>Collège</option>
                    <option>Lycée</option>
                    <option>Supérieur</option>
                  </select>
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="votre@email.com"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Mot de passe</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none transition-all"
                />
              </div>
            </div>
          </div>
          <button
            type="submit"
            className={`w-full py-3 text-white font-bold rounded-xl transition-all shadow-lg ${
              signupRole === 'candidate'
                ? 'bg-brand-orange hover:bg-orange-600 shadow-orange-100'
                : 'bg-brand-blue hover:bg-slate-800 shadow-blue-100'
            }`}
          >
            {signupRole === 'candidate' ? "S'inscrire comme Candidat" : "Inscrire mon École"}
          </button>
          <div className="text-center">
            <p className="text-sm text-slate-500">
              Déjà un compte ?{' '}
              <button
                type="button"
                onClick={() => openModal('login')}
                className="text-brand-blue font-bold hover:underline"
              >
                Se connecter
              </button>
            </p>
          </div>
        </form>
      </Modal>
    </>
  );
}
