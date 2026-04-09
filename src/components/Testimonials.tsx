import { Quote } from 'lucide-react';
import { motion } from 'motion/react';

export default function Testimonials() {
  const testimonials = [
    {
      name: "Siham El Amrani",
      role: "Professeure de Français",
      content: "Grâce à Ecoles Emploi, j'ai trouvé un poste dans un établissement d'excellence à Casablanca en moins de deux semaines. La plateforme est intuitive et très efficace.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Dr. Youssef Alami",
      role: "Directeur d'Établissement",
      content: "Nous utilisons cette plateforme pour tous nos recrutements. La qualité des profils et la simplicité de gestion des candidatures nous font gagner un temps précieux.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Karima Benjelloun",
      role: "Surveillante Générale",
      content: "Une plateforme sérieuse qui comprend réellement les besoins du secteur de l'enseignement au Maroc. Je la recommande vivement à tous mes collègues.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4 font-display">Ils nous font confiance</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Découvrez les témoignages de ceux qui ont trouvé leur voie ou leurs talents grâce à notre plateforme.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-50 p-8 rounded-3xl relative"
            >
              <Quote className="absolute top-6 right-8 w-10 h-10 text-brand-orange/10" />
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                  <p className="text-xs text-brand-orange font-bold uppercase tracking-wider">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-slate-600 italic leading-relaxed">
                "{testimonial.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
