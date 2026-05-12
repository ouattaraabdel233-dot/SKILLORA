import { Link } from "react-router-dom";
import { Plus, FileText, MoreVertical, Trash2, Edit2, Sparkles, Clock, ExternalLink } from "lucide-react";
import { motion } from "motion/react";

export default function Dashboard() {
  const resumes = [
    { id: '1', title: 'CV Développeur Fullstack', date: 'il y a 2 jours', status: 'Finalisé', template: 'L\'Élégant' },
    { id: '2', title: 'CV Designer UX', date: 'il y a 1 semaine', status: 'En cours', template: 'Le Minimal' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-100 h-20 flex-shrink-0">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
           <Link to="/" className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-xl">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-slate-900">Skillora</span>
          </Link>
          <div className="flex items-center gap-6">
             <div className="hidden md:flex gap-4">
                <button className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600">Aide</button>
                <button className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600">Paramètres</button>
             </div>
             <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-black text-xs">OA</div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-16 flex-1 w-full">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 mb-3">Tableau de Bord</div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Vos documents <span className="text-indigo-600">Premium.</span></h1>
          </div>
          <Link to="/edit" className="flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-2xl shadow-slate-200 hover:shadow-indigo-200 active:scale-95">
            <Plus className="w-5 h-5" />
            Nouveau CV
          </Link>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resumes.map((resume, i) => (
            <motion.div 
              key={resume.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-indigo-100 transition-all overflow-hidden"
            >
              <div className="aspect-[4/5] bg-slate-50 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=600" 
                  alt="Resume Preview" 
                  className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0 duration-300">
                  <div className="flex gap-3">
                    <Link to={`/edit/${resume.id}`} className="bg-white p-4 rounded-2xl shadow-2xl hover:scale-110 transition-transform flex items-center gap-2">
                      <Edit2 className="w-5 h-5 text-indigo-600" />
                      <span className="font-black text-[10px] uppercase tracking-widest text-slate-900">Modifier</span>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-black text-slate-900 text-lg line-clamp-1">{resume.title}</h3>
                  <button className="text-slate-300 hover:text-slate-600">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                   <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                     <Clock className="w-3.5 h-3.5" />
                     {resume.date}
                   </div>
                   <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-indigo-500 bg-indigo-50 px-2.5 py-1 rounded-full">
                     <FileText className="w-3.5 h-3.5" />
                     {resume.template}
                   </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Create Card placeholder */}
          <Link to="/edit" className="border-3 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center justify-center p-12 hover:border-indigo-400 hover:bg-white hover:shadow-2xl hover:shadow-indigo-100 transition-all text-slate-300 hover:text-indigo-600 group">
             <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-indigo-50 transition-colors">
                <Plus className="w-8 h-8" />
             </div>
             <p className="font-black text-sm uppercase tracking-widest">Créer un nouveau CV</p>
          </Link>
        </section>

        <section className="mt-24 relative overflow-hidden bg-slate-900 rounded-[3rem] p-12 flex flex-col md:flex-row items-center gap-12 text-white">
           <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] -mr-48 -mt-48" />
           <div className="bg-indigo-600/20 p-8 rounded-[2rem] flex-shrink-0 relative">
             <Sparkles className="w-14 h-14 text-indigo-400" />
           </div>
           <div className="flex-1 text-center md:text-left relative">
             <h2 className="text-3xl font-black tracking-tight mb-4 leading-tight">Optimisez vos chances avec <br /><span className="text-indigo-400">l'Assistance IA.</span></h2>
             <p className="text-slate-400 font-medium max-w-lg">Nos experts ont entraîné nos modèles pour identifier les mots-clés qui comptent vraiment pour les recruteurs de la French Tech et de l'international.</p>
           </div>
           <button className="w-full md:w-auto flex items-center justify-center gap-3 px-10 py-5 bg-white text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-50 transition-all relative">
             Guide de rédaction
             <ExternalLink className="w-4 h-4" />
           </button>
        </section>
      </main>
    </div>
  );
}
