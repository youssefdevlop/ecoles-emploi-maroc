import { Send } from 'lucide-react';

export default function Newsletter() {
  return (
    <section className="py-20 bg-brand-blue relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Ne manquez aucune opportunité</h2>
        <p className="text-blue-100 text-lg mb-10">
          Inscrivez-vous à notre newsletter pour recevoir les dernières offres d'emploi directement dans votre boîte mail.
        </p>
        
        <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
          <input 
            type="email" 
            placeholder="Votre adresse email" 
            className="flex-1 px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm"
            required
          />
          <button className="bg-brand-orange text-white px-8 py-4 rounded-2xl font-bold hover:bg-orange-600 transition-all flex items-center justify-center gap-2 shadow-xl shadow-black/10">
            S'abonner
            <Send className="w-5 h-5" />
          </button>
        </form>
        <p className="mt-6 text-blue-200 text-sm">
          Nous respectons votre vie privée. Désabonnement possible à tout moment.
        </p>
      </div>
    </section>
  );
}
