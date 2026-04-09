import React, { useState } from 'react';
import { 
  LayoutDashboard, Briefcase, FileText, Settings, 
  LogOut, Bell, Search, Filter, MoreVertical, 
  CheckCircle2, Clock, XCircle, Users, Eye,
  PlusCircle, MessageSquare
} from 'lucide-react';
import { motion } from 'motion/react';

type DashboardRole = 'candidate' | 'school';

interface DashboardProps {
  role: DashboardRole;
  onLogout: () => void;
}

export default function Dashboard({ role, onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const candidateStats = [
    { label: 'Candidatures envoyées', value: '12', icon: Send, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Vues du profil', value: '48', icon: Eye, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Offres enregistrées', value: '5', icon: Briefcase, color: 'text-brand-orange', bg: 'bg-orange-50' },
  ];

  const schoolStats = [
    { label: 'Annonces actives', value: '4', icon: Briefcase, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Candidatures reçues', value: '124', icon: Users, color: 'text-brand-orange', bg: 'bg-orange-50' },
    { label: 'Messages non lus', value: '8', icon: MessageSquare, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];

  const stats = role === 'candidate' ? candidateStats : schoolStats;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-brand-blue text-white hidden lg:flex flex-col">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-brand-orange rounded-xl flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <span className="font-black text-xl tracking-tight">EcolesEmploi</span>
          </div>

          <nav className="space-y-2">
            {[
              { id: 'overview', label: 'Tableau de bord', icon: LayoutDashboard },
              { id: 'jobs', label: role === 'candidate' ? 'Mes candidatures' : 'Mes annonces', icon: Briefcase },
              { id: 'messages', label: 'Messages', icon: MessageSquare },
              { id: 'profile', label: 'Mon profil', icon: FileText },
              { id: 'settings', label: 'Paramètres', icon: Settings },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === item.id ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-semibold text-sm">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-8 border-t border-white/10">
          <button 
            onClick={onLogout}
            className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors w-full"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-semibold text-sm">Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Rechercher..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-blue/5 focus:border-brand-blue transition-all text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="relative p-2 text-slate-400 hover:text-brand-blue transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-brand-orange rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900">{role === 'candidate' ? 'Sami El Amrani' : 'Lycée Lyautey'}</p>
                <p className="text-xs text-slate-500 capitalize">{role}</p>
              </div>
              <div className="w-10 h-10 bg-brand-blue rounded-full flex items-center justify-center text-white font-bold">
                {role === 'candidate' ? 'SE' : 'LL'}
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-2xl font-black text-slate-900">Bienvenue, {role === 'candidate' ? 'Sami' : 'Lycée Lyautey'} 👋</h1>
                <p className="text-slate-500">Voici ce qui se passe sur votre compte aujourd'hui.</p>
              </div>
              {role === 'school' && (
                <button className="bg-brand-blue text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg shadow-blue-100">
                  <PlusCircle className="w-5 h-5" />
                  Nouvelle annonce
                </button>
              )}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                    <span className="text-3xl font-black text-slate-900">{stat.value}</span>
                  </div>
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
              <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-xl font-black text-slate-900">
                  {role === 'candidate' ? 'Candidatures récentes' : 'Dernières candidatures reçues'}
                </h2>
                <button className="text-brand-blue font-bold text-sm hover:underline">Voir tout</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50/50">
                      <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                        {role === 'candidate' ? 'Poste' : 'Candidat'}
                      </th>
                      <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Date</th>
                      <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Statut</th>
                      <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[
                      { 
                        title: role === 'candidate' ? 'Professeur de Français' : 'Yassine Mansouri', 
                        subtitle: role === 'candidate' ? 'Ecole Al Jabr' : 'Professeur de Mathématiques',
                        date: '12 Mars 2024', 
                        status: 'pending', 
                        statusLabel: 'En attente' 
                      },
                      { 
                        title: role === 'candidate' ? 'Surveillant Général' : 'Laila Bennani', 
                        subtitle: role === 'candidate' ? 'Lycée Lyautey' : 'Secrétaire Administrative',
                        date: '10 Mars 2024', 
                        status: 'interview', 
                        statusLabel: 'Entretien' 
                      },
                      { 
                        title: role === 'candidate' ? 'Intervenant Anglais' : 'Karim Tazi', 
                        subtitle: role === 'candidate' ? 'American Academy' : 'Aide Maternelle',
                        date: '08 Mars 2024', 
                        status: 'rejected', 
                        statusLabel: 'Refusé' 
                      },
                    ].map((item, i) => (
                      <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-8 py-5">
                          <div>
                            <p className="font-bold text-slate-900">{item.title}</p>
                            <p className="text-xs text-slate-500">{item.subtitle}</p>
                          </div>
                        </td>
                        <td className="px-8 py-5 text-sm text-slate-600">{item.date}</td>
                        <td className="px-8 py-5">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                            item.status === 'pending' ? 'bg-amber-50 text-amber-600' :
                            item.status === 'interview' ? 'bg-blue-50 text-blue-600' :
                            'bg-red-50 text-red-600'
                          }`}>
                            {item.status === 'pending' && <Clock className="w-3 h-3" />}
                            {item.status === 'interview' && <CheckCircle2 className="w-3 h-3" />}
                            {item.status === 'rejected' && <XCircle className="w-3 h-3" />}
                            {item.statusLabel}
                          </span>
                        </td>
                        <td className="px-8 py-5">
                          <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                            <MoreVertical className="w-5 h-5 text-slate-400" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// Helper for Send icon which was missing in imports
function Send(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}
