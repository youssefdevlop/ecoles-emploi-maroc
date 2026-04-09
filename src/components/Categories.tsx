import { BookOpen, Users, Palette, Calculator, Languages, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function Categories() {
  const categories = [
    { name: 'Maternelle', icon: Palette, count: 45, color: 'bg-pink-50 text-pink-600' },
    { name: 'Primaire', icon: BookOpen, count: 120, color: 'bg-blue-50 text-blue-600' },
    { name: 'Secondaire', icon: Calculator, count: 85, color: 'bg-purple-50 text-purple-600' },
    { name: 'Administration', icon: ShieldCheck, count: 32, color: 'bg-amber-50 text-amber-600' },
    { name: 'Langues', icon: Languages, count: 64, color: 'bg-blue-50 text-blue-600' },
    { name: 'Soutien Scolaire', icon: Users, count: 28, color: 'bg-indigo-50 text-indigo-600' },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4 font-display">Explorez par catégories</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Trouvez l'opportunité qui correspond exactement à votre spécialité et à votre niveau d'expertise.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-6 gap-6">
          {categories.map((cat, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5, shadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
              className="bg-slate-50 p-6 rounded-3xl text-center cursor-pointer transition-all border border-transparent hover:border-slate-200"
            >
              <div className={`w-12 h-12 ${cat.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                <cat.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm mb-1">{cat.name}</h3>
              <p className="text-xs text-slate-500 font-medium">{cat.count} offres</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
