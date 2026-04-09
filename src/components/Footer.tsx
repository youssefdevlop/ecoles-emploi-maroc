import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="bg-white p-2 rounded-lg">
                <svg width="350" height="70" viewBox="0 0 350 70" xmlns="http://www.w3.org/2000/svg" className="h-10 w-auto overflow-visible">
                  <g transform="translate(5, 8)">
                    {/* Icon Group */}
                    <g transform="translate(0, 0) scale(0.45)">
                      {/* Graduation Cap */}
                      <path d="M60 10 L110 35 L60 60 L10 35 Z" fill="#0a2540" />
                      <path d="M30 45 V65 C30 65 45 75 60 75 C75 75 90 65 90 65 V45" fill="#0a2540" />
                      {/* Tassel */}
                      <path d="M110 35 V65" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
                      <path d="M105 65 L115 65 L110 85 Z" fill="#f59e0b" />
                      
                      {/* Briefcase */}
                      <rect x="40" y="80" width="70" height="50" rx="5" fill="#0a2540" />
                      <path d="M55 80 V72 C55 68 58 65 62 65 H88 C92 65 95 68 95 72 V80" stroke="#0a2540" strokeWidth="4" fill="none" />
                      <rect x="70" y="100" width="10" height="10" rx="2" fill="white" />
                      
                      {/* Book */}
                      <path d="M10 85 C10 85 25 80 45 80 V125 C25 125 10 130 10 130 Z" fill="#3b82f6" />
                      <path d="M80 85 C80 85 65 80 45 80 V125 C65 125 80 130 80 130 Z" fill="#2563eb" />
                    </g>
                    
                    {/* Text Group */}
                    <g transform="translate(68, 30)">
                      <text fontFamily="Inter, sans-serif" fontWeight="800" fontSize="32" fill="#0a2540">
                        ecolesemploi<tspan fill="#f59e0b">.com</tspan>
                      </text>
                      <text y="20" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="10" fill="#64748b" letterSpacing="1.2">
                        FORMATIONS • OPPORTUNITÉS • AVENIR
                      </text>
                    </g>
                  </g>
                </svg>
              </div>
            </div>
            <p className="text-sm text-slate-400 mb-6">
              La première plateforme dédiée à l'emploi dans le secteur de l'enseignement au Maroc. 
              Nous connectons les talents et les établissements d'excellence.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-orange hover:text-white transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-orange hover:text-white transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-orange hover:text-white transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-orange hover:text-white transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Liens Rapides</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Accueil</a></li>
              <li><a href="#jobs" className="hover:text-white transition-colors">Trouver un emploi</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Publier une annonce</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Candidats</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Écoles</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Centre d'aide</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contactez-nous</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Conditions d'utilisation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="text-sm text-slate-400 mb-4">Recevez les dernières offres directement dans votre boîte mail.</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Votre email" 
                className="flex-1 bg-slate-800 border-none rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-brand-blue outline-none"
              />
              <button className="bg-brand-orange text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-orange-600 transition-all">
                OK
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Ecoles Emploi Maroc. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
