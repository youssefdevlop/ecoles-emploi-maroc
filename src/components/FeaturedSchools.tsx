import { motion } from 'motion/react';

export default function FeaturedSchools() {
  const schools = [
    { name: "Lycée Lyautey", logo: "https://picsum.photos/seed/school1/200/100" },
    { name: "Groupe Scolaire Anisse", logo: "https://picsum.photos/seed/school2/200/100" },
    { name: "École Al Jabr", logo: "https://picsum.photos/seed/school3/200/100" },
    { name: "Lycée Descartes", logo: "https://picsum.photos/seed/school4/200/100" },
    { name: "American Academy", logo: "https://picsum.photos/seed/school5/200/100" },
    { name: "Institution Tahar", logo: "https://picsum.photos/seed/school6/200/100" },
  ];

  return (
    <section className="py-16 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-slate-400 text-sm font-bold uppercase tracking-widest mb-10">
          Ils recrutent sur notre plateforme
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all">
          {schools.map((school, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1, opacity: 1 }}
              className="flex flex-col items-center gap-2"
            >
              <img 
                src={school.logo} 
                alt={school.name} 
                className="h-8 md:h-12 w-auto object-contain mix-blend-multiply"
                referrerPolicy="no-referrer"
              />
              <span className="text-[10px] font-bold text-slate-400">{school.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
