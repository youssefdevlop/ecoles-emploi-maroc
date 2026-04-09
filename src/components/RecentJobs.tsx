import { MapPin, Clock, ArrowRight, Building2 } from 'lucide-react';
import { useModal } from '../context/ModalContext';

export default function RecentJobs() {
  const { openModal } = useModal();
  const jobs = [
    {
      title: 'Professeur de Mathématiques',
      school: 'Lycée Al Khawarizmi',
      location: 'Casablanca',
      type: 'Temps plein',
      contract: 'CDI',
      isNew: true
    },
    {
      title: 'Surveillant Scolaire',
      school: 'Groupe Scolaire Excellence',
      location: 'Rabat',
      type: 'Temps plein',
      contract: 'CDI',
      isNew: false
    },
    {
      title: 'Professeur de Français',
      school: 'École Al Amal',
      location: 'Marrakech',
      type: 'Temps plein',
      contract: 'CDI',
      isNew: false
    }
  ];

  return (
    <section id="jobs" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Offres d'emploi récentes</h2>
            <p className="text-slate-600">Découvrez les dernières opportunités dans le secteur de l'éducation.</p>
          </div>
          <a href="#" className="text-brand-blue font-semibold flex items-center gap-2 hover:gap-3 transition-all">
            Voir toutes les offres <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid gap-6">
          {jobs.map((job, index) => (
            <div 
              key={index}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="flex gap-6 items-center">
                <div className="w-14 h-14 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400">
                  <Building2 className="w-8 h-8" />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-lg font-bold text-slate-900">{job.title}</h3>
                    {job.isNew && (
                      <span className="px-2 py-0.5 bg-blue-100 text-brand-blue text-[10px] font-bold uppercase rounded-full">
                        Nouveau
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-y-2 gap-x-4 text-sm text-slate-500">
                    <span className="font-medium text-slate-700">{job.school}</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" /> {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" /> {job.type}
                    </span>
                    <span className="px-2 py-0.5 bg-slate-100 rounded text-xs font-semibold">
                      {job.contract}
                    </span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => openModal('apply')}
                className="px-6 py-2.5 bg-slate-50 text-slate-700 font-semibold rounded-lg hover:bg-brand-blue hover:text-white transition-all border border-slate-200 hover:border-brand-blue"
              >
                Postuler
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
