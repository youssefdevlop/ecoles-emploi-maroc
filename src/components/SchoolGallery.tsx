import { MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import schoolsData from '../data/schools.json';

export default function SchoolGallery() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4 font-display">Nos Établissements Partenaires</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Découvrez les campus et les infrastructures des meilleures écoles du Royaume.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {schoolsData.map((school, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-80 rounded-[2rem] overflow-hidden shadow-xl shadow-slate-200/50"
            >
              {/* Real Photo with Fallback */}
              <img
                src={school.image}
                alt={school.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${school.name}/800/600`;
                }}
              />

              {/* Elegant Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/90 via-brand-blue/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500"></div>

              {/* Content Overlay */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex items-center gap-2 text-brand-orange mb-2">
                    <MapPin className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">{school.city}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
                    {school.name}
                  </h3>
                  <p className="text-blue-100 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {school.description}
                  </p>
                </div>
              </div>

              {/* Decorative Badge */}
              <div className="absolute top-6 right-6 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full">
                <span className="text-[10px] font-bold text-white uppercase tracking-widest">Partenaire</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
