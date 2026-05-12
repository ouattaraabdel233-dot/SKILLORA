import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Sparkles, CheckCircle, FileText, ArrowRight, ShieldCheck, Zap, Globe } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="relative bg-white overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-gradient-to-b from-indigo-50/50 to-transparent -z-10" />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-200">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-slate-900">Skillora</span>
          </div>
          <div className="hidden md:flex items-center gap-8 px-8 py-2 bg-slate-50 rounded-full border border-slate-100">
            <a href="#features" className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-indigo-600 transition-colors">Fonctionnalités</a>
            <a href="#templates" className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-indigo-600 transition-colors">Modèles</a>
            <a href="#pricing" className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-indigo-600 transition-colors">Tarifs</a>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="hidden sm:block text-xs font-bold uppercase tracking-widest text-slate-900 hover:text-indigo-600 transition-colors">Connexion</Link>
            <Link to="/edit" className="px-6 py-3 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200 hover:shadow-indigo-200">
              Créer mon CV
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-8 border border-indigo-100/50">
              <Zap className="w-3 h-3 fill-indigo-600" />
              Intelligence Artificielle de pointe
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tight mb-8 leading-[0.95]">
              L'excellence <br />
              <span className="text-indigo-600 tracking-tighter decoration-indigo-200 underline decoration-8 underline-offset-8">Professionnelle.</span>
            </h1>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
              Transformez votre parcours en une success story. Skillora génère pour vous des CV haut de gamme validés par des recruteurs experts.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/edit" className="group w-full sm:w-auto px-10 py-5 bg-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200 flex items-center justify-center gap-3 active:scale-95">
                Commencer mon CV
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="w-full sm:w-auto px-10 py-5 bg-white text-slate-900 border-2 border-slate-100 rounded-2xl font-black text-sm uppercase tracking-widest hover:border-indigo-600 transition-all active:scale-95">
                Explorer les styles
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-32 relative group"
          >
            <div className="absolute inset-0 bg-indigo-600/10 blur-[120px] rounded-full -z-10 group-hover:bg-indigo-600/20 transition-all duration-1000" />
            <div className="max-w-5xl mx-auto bg-slate-900 p-4 rounded-[2.5rem] shadow-[0_40px_100px_-20px_rgba(79,70,229,0.3)] border border-slate-800">
              <img 
                src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=1600" 
                alt="Skillora Dashboard Preview" 
                className="w-full h-auto rounded-[1.8rem] brightness-90 grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trusted By / Stats */}
      <div className="py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { label: "Utilisateurs", value: "50k+" },
            { label: "CV Générés", value: "120k+" },
            { label: "Taux de succès", value: "94%" },
            { label: "Pays", value: "12" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl font-black text-slate-900 mb-1">{stat.value}</div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <section id="features" className="py-32 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">Conçu pour l'impact.</h2>
            <p className="text-slate-500 font-medium max-w-xl">Chaque détail a été pensé pour maximiser vos chances de décrocher un entretien.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: <Zap className="w-8 h-8 text-indigo-600" />,
                title: "IA Sémantique",
                desc: "Notre moteur NLP reformule vos accomplissements pour les rendre irrésistibles aux yeux des recruteurs."
              },
              {
                icon: <ShieldCheck className="w-8 h-8 text-indigo-600" />,
                title: "Ultra Sécurisé",
                desc: "Vos données personnelles sont protégées par les plus hauts standards de chiffrement."
              },
              {
                icon: <Globe className="w-8 h-8 text-indigo-600" />,
                title: "Multi-langues",
                desc: "Générez exports en Français, Anglais ou Espagnol en un seul clic."
              }
            ].map((feature, i) => (
              <div key={i} className="group bg-white p-10 rounded-[2rem] border border-slate-100 hover:border-indigo-200 hover:shadow-2xl hover:shadow-indigo-100/30 transition-all duration-500">
                <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">{feature.icon}</div>
                <h3 className="text-xl font-black text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-slate-900 text-slate-400">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                 <Sparkles className="w-6 h-6 text-indigo-500" />
                 <span className="text-2xl font-black tracking-tighter text-white">Skillora</span>
              </div>
              <p className="max-w-xs font-medium text-sm leading-relaxed">
                Skillora est la plateforme leader en Afrique pour la création de CV professionnels assistée par IA.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
              <div className="space-y-4">
                <h4 className="text-white font-black text-[10px] uppercase tracking-widest">Produit</h4>
                <ul className="space-y-3 text-sm font-medium">
                  <li><a href="#" className="hover:text-indigo-400">Modèles</a></li>
                  <li><a href="#" className="hover:text-indigo-400">Exemples</a></li>
                  <li><a href="#" className="hover:text-indigo-400">Tarifs</a></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-white font-black text-[10px] uppercase tracking-widest">Légal</h4>
                <ul className="space-y-3 text-sm font-medium">
                  <li><a href="#" className="hover:text-indigo-400">Confidentialité</a></li>
                  <li><a href="#" className="hover:text-indigo-400">Conditions</a></li>
                  <li><a href="#" className="hover:text-indigo-400">Sécurité</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-xs font-bold uppercase tracking-widest">© 2026 Skillora. Créé avec ❤️ en Afrique.</p>
            <div className="flex gap-6">
              {/* Social icons could go here */}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
