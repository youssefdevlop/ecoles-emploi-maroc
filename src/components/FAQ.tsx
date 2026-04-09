import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FAQ() {
  const faqs = [
    {
      question: "Comment puis-je postuler à une offre ?",
      answer: "C'est très simple ! Créez d'abord votre profil candidat en cliquant sur 'S'inscrire'. Une fois votre profil complété avec votre CV, vous pourrez postuler en un clic à toutes les offres qui vous intéressent."
    },
    {
      question: "Est-ce que le service est gratuit pour les candidats ?",
      answer: "Oui, l'utilisation de la plateforme est totalement gratuite pour tous les candidats à la recherche d'un emploi dans le secteur scolaire au Maroc."
    },
    {
      question: "Comment publier une annonce pour mon école ?",
      answer: "Inscrivez votre établissement via le bouton 'Inscrire mon École'. Après validation de votre compte, vous aurez accès à un tableau de bord pour publier vos annonces et gérer les candidatures reçues."
    },
    {
      question: "Quels types de postes sont disponibles ?",
      answer: "Nous couvrons tous les métiers de l'éducation : enseignants (toutes matières), surveillants, directeurs pédagogiques, personnel administratif, et même le personnel de soutien."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4 font-display">Questions Fréquentes</h2>
          <p className="text-slate-600">
            Tout ce que vous devez savoir pour bien démarrer sur Ecoles Emploi Maroc.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-slate-50 transition-colors"
              >
                <span className="font-bold text-slate-900">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-brand-orange" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400" />
                )}
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
