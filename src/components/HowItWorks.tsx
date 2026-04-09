import { UserPlus, Search, Users } from 'lucide-react';
import { useModal } from '../context/ModalContext';

export default function HowItWorks() {
  const { openModal } = useModal();

  const steps = [
    {
      number: '1',
      icon: <UserPlus className="w-7 h-7" />,
      title: 'Créez votre compte',
      description: 'Candidats ou écoles, inscrivez-vous en quelques clics.',
      action: () => openModal('signup')
    },
    {
      number: '2',
      icon: <Search className="w-7 h-7" />,
      title: 'Publiez ou recherchez',
      description: 'Publiez une annonce ou trouvez des offres qui vous correspondent.',
      action: () => openModal('post-job')
    },
    {
      number: '3',
      icon: <Users className="w-7 h-7" />,
      title: 'Connectez-vous',
      description: 'Échangez, postulez et recrutez en toute simplicité.',
      action: () => openModal('login')
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-4">
            Comment <span className="text-brand-orange">ça marche ?</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-16">
          {steps.map((step, index) => (
            <button 
              key={index} 
              onClick={step.action}
              className="relative flex flex-col items-center text-center group outline-none focus:ring-2 focus:ring-brand-blue rounded-2xl p-4 transition-all"
            >
              <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-8 relative group-hover:scale-110 transition-transform duration-300">
                <span className="absolute -top-1 -left-1 w-10 h-10 bg-white border-4 border-blue-100 rounded-full flex items-center justify-center text-brand-blue font-black text-base shadow-sm">
                  {step.number}
                </span>
                <div className="text-brand-blue">
                  {step.icon}
                </div>
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-brand-blue transition-colors">{step.title}</h3>
              <p className="text-slate-500 text-lg leading-relaxed">{step.description}</p>
              
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[calc(50%+6rem)] w-[calc(100%-12rem)] h-0.5 bg-slate-100"></div>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
