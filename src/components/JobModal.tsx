import React from 'react';
import { Search, PlusCircle, MapPin, Briefcase } from 'lucide-react';
import { useModal } from '../context/ModalContext';
import Modal from './Modal';

export function JobModal() {
  const { activeModal, closeModal } = useModal();

  const handlePostJob = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Annonce publiée avec succès !');
    closeModal();
  };

  return (
    <Modal
      isOpen={activeModal === 'post-job'}
      onClose={closeModal}
      title="Publier une annonce"
    >
      <form onSubmit={handlePostJob} className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Titre de l'annonce</label>
            <div className="relative">
              <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                required
                placeholder="Ex: Professeur de Mathématiques"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none transition-all"
              />
            </div>
          </div>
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
              <label className="block text-sm font-semibold text-slate-700 mb-1">Type de contrat</label>
              <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none transition-all">
                <option>CDI</option>
                <option>CDD</option>
                <option>Temps partiel</option>
                <option>Stage</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Description</label>
            <textarea
              required
              rows={4}
              placeholder="Décrivez le poste et les prérequis..."
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-blue outline-none transition-all resize-none"
            ></textarea>
          </div>
        </div>
        
        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-1 py-3 bg-brand-blue text-white font-bold rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-5 h-5" />
            Publier
          </button>
          <button
            type="button"
            onClick={() => {
              closeModal();
              window.location.href = '#jobs';
            }}
            className="flex-1 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
          >
            <Search className="w-5 h-5" />
            Voir les offres
          </button>
        </div>
      </form>
    </Modal>
  );
}
