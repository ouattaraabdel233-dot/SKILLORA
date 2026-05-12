import { motion } from "motion/react";
import { UserData, TemplateType } from "../types";
import { cn } from "../lib/utils";
import { Mail, Phone, MapPin, Globe, Linkedin, X } from "lucide-react";
import { useState } from "react";

export default function PreviewPanel({ data, template }: { data: UserData; template: TemplateType }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className={cn(
        "fixed inset-y-0 right-0 w-[600px] bg-white shadow-[-40px_0_100px_-20px_rgba(79,70,229,0.15)] z-50 transform transition-transform duration-700 ease-[0.16,1,0.3,1] border-l border-slate-100 flex flex-col",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Aperçu Haute Définition</span>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="w-10 h-10 bg-white shadow-sm border border-slate-200 text-slate-400 p-2 rounded-full hover:text-slate-900 transition-colors flex items-center justify-center translate-x-12"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-12 h-full overflow-y-auto bg-slate-100/50 flex justify-center">
          <div id="cv-content" className="bg-white text-slate-900 min-h-[1123px] w-[500px] p-12 shadow-[0_50px_100px_-40px_rgba(0,0,0,0.1)] rounded-[2px] font-serif selection:bg-indigo-100">
            {/* Template: Modern / indigo accent */}
            <header className="border-l-8 border-indigo-600 pl-8 mb-12">
              <h1 className="text-5xl font-black uppercase tracking-tighter text-slate-900 mb-2 leading-none">
                {data.personalInfo.fullName || "Votre Nom"}
              </h1>
              <p className="text-sm font-black text-indigo-600 uppercase tracking-[0.3em]">
                {data.personalInfo.title || "Titre du Poste"}
              </p>
              
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest font-sans">
                {data.personalInfo.email && <div className="flex items-center gap-2"><Mail size={12} className="text-indigo-400"/> {data.personalInfo.email}</div>}
                {data.personalInfo.phone && <div className="flex items-center gap-2"><Phone size={12} className="text-indigo-400"/> {data.personalInfo.phone}</div>}
                {data.personalInfo.address && <div className="flex items-center gap-2"><MapPin size={12} className="text-indigo-400"/> {data.personalInfo.address}</div>}
              </div>
            </header>

            <section className="mb-10">
              <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 mb-4 flex items-center gap-4">
                Profil
                <div className="h-[1px] flex-1 bg-slate-100" />
              </h2>
              <p className="text-xs leading-relaxed text-slate-700 font-sans font-medium italic pr-4 border-l-2 border-slate-50 pl-4">
                {data.summary || "Ajoutez un résumé professionnel percutant..."}
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 mb-6 flex items-center gap-4">
                Expériences
                <div className="h-[1px] flex-1 bg-slate-100" />
              </h2>
              <div className="space-y-8">
                {data.experience.map((exp) => (
                  <div key={exp.id} className="relative pl-6 border-l border-slate-100">
                    <div className="absolute -left-[4.5px] top-1 w-2 h-2 rounded-full bg-indigo-600" />
                    <div className="flex justify-between items-baseline mb-2">
                      <h3 className="font-black text-slate-900 text-sm uppercase tracking-tight">{exp.position}</h3>
                      <span className="text-[9px] font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded tracking-widest">{exp.startDate} — {exp.endDate}</span>
                    </div>
                    <p className="text-[10px] font-black text-slate-400 mb-3 uppercase tracking-widest">{exp.company} • {exp.location}</p>
                    <p className="text-[11px] leading-relaxed text-slate-600 whitespace-pre-line font-sans font-medium">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-10">
              <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 mb-6 flex items-center gap-4">
                Formation
                <div className="h-[1px] flex-1 bg-slate-100" />
              </h2>
              <div className="space-y-6">
                {data.education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-black text-slate-900 text-xs uppercase">{edu.degree}</h3>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{edu.startDate} — {edu.endDate}</span>
                    </div>
                    <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">{edu.school} • {edu.location}</p>
                  </div>
                ))}
              </div>
            </section>

            <div className="grid grid-cols-2 gap-10">
              <section>
                <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 mb-4 flex items-center gap-4">
                  Skills
                  <div className="h-[1px] flex-1 bg-slate-100" />
                </h2>
                <div className="space-y-3">
                  {data.skills.map((skillGroup, i) => (
                    <div key={i}>
                      <h4 className="text-[9px] font-black text-slate-400 uppercase mb-2 tracking-widest">{skillGroup.category === 'tech' ? 'Techniques' : 'Soft Skills'}</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {skillGroup.items.map((item, j) => (
                          <span key={j} className="text-[10px] font-bold text-slate-700 bg-slate-50 px-2 py-0.5 rounded-sm">{item}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 mb-4 flex items-center gap-4">
                  Langues
                  <div className="h-[1px] flex-1 bg-slate-100" />
                </h2>
                <div className="space-y-2">
                  {data.languages.map((lang, i) => (
                    <div key={i} className="flex justify-between items-center text-[11px] font-bold">
                      <span className="text-slate-900 uppercase tracking-wider">{lang.language}</span>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((dot) => (
                          <div key={dot} className={cn("w-1.5 h-1.5 rounded-full", dot <= 4 ? "bg-indigo-600" : "bg-slate-100")} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>

      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 right-8 flex items-center gap-3 bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl hover:scale-110 hover:-translate-y-2 transition-all z-40 group active:scale-95"
        >
          <div className="bg-indigo-600 p-2 rounded-lg group-hover:rotate-12 transition-transform">
            <Layout className="w-5 h-5" />
          </div>
          <span className="font-black text-xs uppercase tracking-widest">Aperçu Live</span>
        </button>
      )}
    </>
  );
}

function Layout({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="9" x2="9" y1="21" y2="9"/></svg>
  );
}
