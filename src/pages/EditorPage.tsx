import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  User, Briefcase, GraduationCap, Code, Languages, 
  Award, FolderOpen, Heart, ChevronRight, ChevronLeft, 
  Eye, Download, Wand2, Plus, Trash2, Layout, Save, X, Sparkles, CreditCard, Check
} from "lucide-react";
import { UserData, ProfileType, TemplateType } from "../types";
import { cn } from "../lib/utils";
import PreviewPanel from "../components/PreviewPanel";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const STEPS = [
  { id: 'profile', icon: <User className="w-5 h-5" />, label: 'Profil' },
  { id: 'personal', icon: <User className="w-5 h-5" />, label: 'Identité' },
  { id: 'experience', icon: <Briefcase className="w-5 h-5" />, label: 'Expérience' },
  { id: 'education', icon: <GraduationCap className="w-5 h-5" />, label: 'Formation' },
  { id: 'skills', icon: <Code className="w-5 h-5" />, label: 'Compétences' },
  { id: 'extra', icon: <Languages className="w-5 h-5" />, label: 'Langues & Plus' },
  { id: 'design', icon: <Layout className="w-5 h-5" />, label: 'Style' },
  { id: 'checkout', icon: <CreditCard className="w-5 h-5" />, label: 'Finaliser' },
];

const INITIAL_DATA: UserData = {
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    address: "",
    title: "",
    links: []
  },
  summary: "",
  experience: [],
  education: [],
  skills: [],
  languages: [],
  projects: [],
  certifications: [],
  interests: []
};

export default function EditorPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [profileType, setProfileType] = useState<ProfileType>('junior');
  const [template, setTemplate] = useState<TemplateType>('modern');
  const [userData, setUserData] = useState<UserData>(INITIAL_DATA);
  const [isGenerating, setIsGenerating] = useState(false);

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, STEPS.length - 1));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

  const handlePersonalChange = (field: string, value: string) => {
    setUserData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value }
    }));
  };

  const generateSummary = async () => {
    setIsGenerating(true);
    try {
      const prompt = `Génére un résumé professionnel percutant en français pour un profil de type "${profileType}" avec le titre "${userData.personalInfo.title}". 
      Voici ses compétences principales: ${userData.skills.map(s => s.items.join(', ')).join(', ')}.
      Écris environ 3-4 phrases professionnelles.`;

      const response = await fetch("/api/generate-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });
      const data = await response.json();
      if (data.content) {
        setUserData(prev => ({ ...prev, summary: data.content }));
      }
    } catch (error) {
      console.error("Failed to generate summary", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadPDF = async () => {
    const element = document.getElementById("cv-content");
    if (!element) return;
    
    try {
      const canvas = await html2canvas(element, { scale: 2 });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`CV_${userData.personalInfo.fullName.replace(/\s+/g, '_') || 'Skillora'}.pdf`);
    } catch (error) {
      console.error("PDF Export failed", error);
    }
  };

  const renderStepContent = () => {
    switch (STEPS[currentStep].id) {
      case 'profile':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-800">Parlez-nous de vous</h2>
            <p className="text-slate-600">Quel type de profil vous correspond le mieux ?</p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { id: 'student', label: 'Étudiant / Stagiaire' },
                { id: 'junior', label: 'Jeune Diplômé' },
                { id: 'experienced', label: 'Professionnel Expérimenté' },
                { id: 'manager', label: 'Cadre / Manager' },
                { id: 'freelance', label: 'Freelance' },
                { id: 'reconversion', label: 'En Reconversion' },
                { id: 'no_exp', label: 'Sans Expérience' },
              ].map(p => (
                <button
                  key={p.id}
                  onClick={() => setProfileType(p.id as ProfileType)}
                  className={cn(
                    "p-4 rounded-xl border-2 text-left transition-all",
                    profileType === p.id 
                      ? "border-blue-600 bg-blue-50 text-blue-700" 
                      : "border-slate-100 hover:border-slate-200 text-slate-600"
                  )}
                >
                  <span className="font-semibold">{p.label}</span>
                </button>
              ))}
            </div>
          </div>
        );

      case 'personal':
        return (
          <div className="space-y-6">
             <h2 className="text-2xl font-bold text-slate-800">Identité & Contact</h2>
             <div className="grid grid-cols-2 gap-4">
               <div className="col-span-2">
                 <label className="block text-sm font-medium text-slate-700 mb-1">Nom Complet</label>
                 <input 
                   type="text" 
                   value={userData.personalInfo.fullName}
                   onChange={(e) => handlePersonalChange('fullName', e.target.value)}
                   className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" 
                   placeholder="ex: Jean Dupont"
                 />
               </div>
               <div className="col-span-2">
                 <label className="block text-sm font-medium text-slate-700 mb-1">Titre Professionnel</label>
                 <input 
                   type="text" 
                   value={userData.personalInfo.title}
                   onChange={(e) => handlePersonalChange('title', e.target.value)}
                   className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" 
                   placeholder="ex: Développeur Full-Stack"
                 />
               </div>
               <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                 <input 
                   type="email" 
                   value={userData.personalInfo.email}
                   onChange={(e) => handlePersonalChange('email', e.target.value)}
                   className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" 
                 />
               </div>
               <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">Téléphone</label>
                 <input 
                   type="text" 
                   value={userData.personalInfo.phone}
                   onChange={(e) => handlePersonalChange('phone', e.target.value)}
                   className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" 
                 />
               </div>
             </div>

             <div className="pt-4">
               <div className="flex items-center justify-between mb-2">
                 <label className="block text-sm font-medium text-slate-700">Résumé professionnel</label>
                 <button 
                   onClick={generateSummary}
                   disabled={isGenerating}
                   className="text-xs flex items-center gap-1 text-blue-600 hover:text-blue-700 font-bold bg-blue-50 px-2 py-1 rounded"
                 >
                   <Wand2 className="w-3 h-3" />
                   {isGenerating ? "Génération..." : "Gérer via IA"}
                 </button>
               </div>
               <textarea 
                 rows={4}
                 value={userData.summary}
                 onChange={(e) => setUserData(prev => ({...prev, summary: e.target.value}))}
                 className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                 placeholder="Une brève présentation de votre parcours et de vos objectifs..."
               />
             </div>
          </div>
        );

      case 'experience':
        return (
          <div className="space-y-6">
             <div className="flex items-center justify-between">
               <h2 className="text-2xl font-bold text-slate-800">Expériences</h2>
               <button 
                onClick={() => setUserData(prev => ({
                  ...prev, 
                  experience: [...prev.experience, {
                    id: Math.random().toString(36).substr(2, 9),
                    company: "", position: "", location: "", startDate: "", endDate: "", current: false, description: ""
                  }]
                }))}
                className="flex items-center gap-1 text-sm bg-slate-900 text-white px-3 py-1.5 rounded-lg hover:bg-slate-800"
               >
                 <Plus className="w-4 h-4" /> Ajouter
               </button>
             </div>
             <div className="space-y-4">
               {userData.experience.map((exp, index) => (
                 <div key={exp.id} className="p-4 border border-slate-200 rounded-xl relative group">
                   <button 
                    onClick={() => setUserData(prev => ({ ...prev, experience: prev.experience.filter((_, i) => i !== index) }))}
                    className="absolute -top-2 -right-2 bg-red-100 text-red-600 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                   >
                     <Trash2 className="w-4 h-4" />
                   </button>
                   <div className="grid grid-cols-2 gap-4">
                     <input 
                      type="text" placeholder="Entreprise"
                      value={exp.company}
                      onChange={(e) => {
                        const newExp = [...userData.experience];
                        newExp[index].company = e.target.value;
                        setUserData({...userData, experience: newExp});
                      }}
                      className="px-3 py-2 border rounded-lg outline-none focus:ring-1 ring-blue-500" 
                     />
                     <input 
                      type="text" placeholder="Poste"
                      value={exp.position}
                      onChange={(e) => {
                        const newExp = [...userData.experience];
                        newExp[index].position = e.target.value;
                        setUserData({...userData, experience: newExp});
                      }}
                      className="px-3 py-2 border rounded-lg outline-none focus:ring-1 ring-blue-500" 
                     />
                     <input 
                      type="text" placeholder="Date début"
                      value={exp.startDate}
                      onChange={(e) => {
                        const newExp = [...userData.experience];
                        newExp[index].startDate = e.target.value;
                        setUserData({...userData, experience: newExp});
                      }}
                      className="px-3 py-2 border rounded-lg outline-none focus:ring-1 ring-blue-500" 
                     />
                     <input 
                      type="text" placeholder="Date fin"
                      value={exp.endDate}
                      onChange={(e) => {
                        const newExp = [...userData.experience];
                        newExp[index].endDate = e.target.value;
                        setUserData({...userData, experience: newExp});
                      }}
                      className="px-3 py-2 border rounded-lg outline-none focus:ring-1 ring-blue-500" 
                     />
                     <textarea 
                      placeholder="Description des missions..."
                      rows={3}
                      value={exp.description}
                      onChange={(e) => {
                        const newExp = [...userData.experience];
                        newExp[index].description = e.target.value;
                        setUserData({...userData, experience: newExp});
                      }}
                      className="col-span-2 px-3 py-2 border rounded-lg outline-none focus:ring-1 ring-blue-500 resize-none" 
                     />
                   </div>
                 </div>
               ))}
               {userData.experience.length === 0 && (
                 <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 italic text-slate-400">
                   Aucune expérience ajoutée.
                 </div>
               )}
             </div>
          </div>
        );
      
      case 'education':
        return (
          <div className="space-y-6">
             <div className="flex items-center justify-between">
               <h2 className="text-2xl font-bold text-slate-800">Formation</h2>
               <button 
                onClick={() => setUserData(prev => ({
                  ...prev, 
                  education: [...prev.education, {
                    id: Math.random().toString(36).substr(2, 9),
                    school: "", degree: "", location: "", startDate: "", endDate: "", description: ""
                  }]
                }))}
                className="flex items-center gap-1 text-sm bg-slate-900 text-white px-3 py-1.5 rounded-lg hover:bg-slate-800"
               >
                 <Plus className="w-4 h-4" /> Ajouter
               </button>
             </div>
             <div className="space-y-4">
               {userData.education.map((edu, index) => (
                 <div key={edu.id} className="p-4 border border-slate-200 rounded-xl relative group">
                   <button 
                    onClick={() => setUserData(prev => ({ ...prev, education: prev.education.filter((_, i) => i !== index) }))}
                    className="absolute -top-2 -right-2 bg-red-100 text-red-600 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                   >
                     <Trash2 className="w-4 h-4" />
                   </button>
                   <div className="grid grid-cols-2 gap-4">
                     <input 
                      type="text" placeholder="École / Université"
                      value={edu.school}
                      onChange={(e) => {
                        const newEdu = [...userData.education];
                        newEdu[index].school = e.target.value;
                        setUserData({...userData, education: newEdu});
                      }}
                      className="px-3 py-2 border rounded-lg outline-none focus:ring-1 ring-blue-500" 
                     />
                     <input 
                      type="text" placeholder="Diplôme"
                      value={edu.degree}
                      onChange={(e) => {
                        const newEdu = [...userData.education];
                        newEdu[index].degree = e.target.value;
                        setUserData({...userData, education: newEdu});
                      }}
                      className="px-3 py-2 border rounded-lg outline-none focus:ring-1 ring-blue-500" 
                     />
                     <input 
                      type="text" placeholder="Date début"
                      value={edu.startDate}
                      onChange={(e) => {
                        const newEdu = [...userData.education];
                        newEdu[index].startDate = e.target.value;
                        setUserData({...userData, education: newEdu});
                      }}
                      className="px-3 py-2 border rounded-lg outline-none focus:ring-1 ring-blue-500" 
                     />
                     <input 
                      type="text" placeholder="Date fin"
                      value={edu.endDate}
                      onChange={(e) => {
                        const newEdu = [...userData.education];
                        newEdu[index].endDate = e.target.value;
                        setUserData({...userData, education: newEdu});
                      }}
                      className="px-3 py-2 border rounded-lg outline-none focus:ring-1 ring-blue-500" 
                     />
                   </div>
                 </div>
               ))}
               {userData.education.length === 0 && (
                 <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 italic text-slate-400">
                   Aucune formation ajoutée.
                 </div>
               )}
             </div>
          </div>
        );

      case 'skills':
        return (
          <div className="space-y-6">
             <h2 className="text-2xl font-bold text-slate-800">Compétences</h2>
             <p className="text-slate-600">Ajoutez vos compétences par catégorie.</p>
             <div className="space-y-6">
                {[
                  { label: "Techniques (Hard Skills)", category: "tech" },
                  { label: "Comportementales (Soft Skills)", category: "soft" }
                ].map((cat) => (
                  <div key={cat.category} className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">{cat.label}</label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {userData.skills.find(s => s.category === cat.category)?.items.map((skill, idx) => (
                        <span key={idx} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                          {skill}
                          <button onClick={() => {
                            const newSkills = [...userData.skills];
                            const sIdx = newSkills.findIndex(s => s.category === cat.category);
                            if (sIdx !== -1) {
                              newSkills[sIdx].items = newSkills[sIdx].items.filter((_, i) => i !== idx);
                              setUserData({...userData, skills: newSkills});
                            }
                          }} aria-label="Supprimer"><X className="w-3 h-3"/></button>
                        </span>
                      ))}
                    </div>
                    <input 
                      type="text" 
                      placeholder="Ajouter + Enter"
                      className="w-full px-3 py-2 border rounded-lg outline-none"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          const val = (e.target as HTMLInputElement).value.trim();
                          if (val) {
                            const newSkills = [...userData.skills];
                            let sIdx = newSkills.findIndex(s => s.category === cat.category);
                            if (sIdx === -1) {
                              newSkills.push({ category: cat.category, items: [val] });
                            } else {
                              newSkills[sIdx].items.push(val);
                            }
                            setUserData({...userData, skills: newSkills});
                            (e.target as HTMLInputElement).value = '';
                          }
                        }
                      }}
                    />
                  </div>
                ))}
             </div>
          </div>
        );

      case 'extra':
        return (
          <div className="space-y-6">
             <h2 className="text-2xl font-bold text-slate-800">Langues & Plus</h2>
             <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Ajouter une langue</label>
                  <input 
                    type="text" 
                    placeholder="ex: Anglais - Enter"
                    className="w-full px-3 py-2 border rounded-lg outline-none"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        const val = (e.target as HTMLInputElement).value.trim();
                        if (val) {
                          setUserData(prev => ({...prev, languages: [...prev.languages, {language: val, level: 'Courant'}]}));
                          (e.target as HTMLInputElement).value = '';
                        }
                      }
                    }}
                  />
                  <div className="flex flex-wrap gap-2 pt-2">
                    {userData.languages.map((l, i) => (
                      <span key={i} className="bg-slate-100 px-3 py-1 rounded-lg text-sm flex items-center gap-2">
                        {l.language}
                        <button onClick={() => setUserData(prev => ({...prev, languages: prev.languages.filter((_, idx) => idx !== i)}))}><X className="w-3 h-3"/></button>
                      </span>
                    ))}
                  </div>
                </div>
             </div>
          </div>
        );

      case 'design':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Esthétique du CV</h2>
            <p className="text-slate-500">Sélectionnez une structure qui reflète votre personnalité.</p>
            <div className="grid grid-cols-2 gap-6">
              {[
                { id: 'modern', label: 'L\'Élégant', color: 'bg-indigo-600', desc: 'Moderne et aéré' },
                { id: 'classic', label: 'Le Corporate', color: 'bg-slate-900', desc: 'Sérieux et traditionnel' },
                { id: 'minimal', label: 'Le Minimal', color: 'bg-slate-300', desc: 'Clarté absolue' },
                { id: 'creative', label: 'Le Créatif', color: 'bg-rose-500', desc: 'Design audacieux' },
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => setTemplate(t.id as TemplateType)}
                  className={cn(
                    "group p-6 border-2 rounded-2xl text-left transition-all hover:border-indigo-200",
                    template === t.id ? "border-indigo-600 bg-indigo-50/50 ring-4 ring-indigo-50" : "border-slate-100"
                  )}
                >
                  <div className={cn("w-12 h-1 rounded-full mb-4", t.color)} />
                  <span className="block font-bold text-slate-900">{t.label}</span>
                  <span className="text-xs text-slate-500">{t.desc}</span>
                </button>
              ))}
            </div>
          </div>
        );

      case 'checkout':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Prêt à réussir ?</h2>
              <p className="text-slate-500">Choisissez votre pack pour télécharger votre CV professionnel.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { 
                  name: 'Basique', 
                  price: '2 000', 
                  features: ['1 Template au choix', 'Export PDF standard', 'Version illimitée'],
                  popular: false
                },
                { 
                  name: 'Premium', 
                  price: '5 000', 
                  features: ['Tous les templates', 'IA Illimitée', 'Optimisation ATS', 'Support 24/7'],
                  popular: true
                },
                { 
                  name: 'Pro Plus', 
                  price: '10 000', 
                  features: ['Multi-profils', 'Lettre de Motivation IA', 'Coaching Carrière', 'Lien public'],
                  popular: false
                }
              ].map((plan, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "relative p-6 rounded-2xl border-2 transition-all flex flex-col justify-between",
                    plan.popular ? "border-indigo-600 shadow-xl shadow-indigo-100 scale-105 z-10 bg-white" : "border-slate-100 bg-slate-50/50"
                  )}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-indigo-600 text-white text-[10px] font-black uppercase rounded-full">
                      Recommandé
                    </span>
                  )}
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">{plan.name}</h3>
                    <div className="flex items-baseline gap-1 mb-4">
                      <span className="text-2xl font-black text-slate-900 tracking-tighter">{plan.price}</span>
                      <span className="text-xs font-bold text-slate-400">FCFA</span>
                    </div>
                    <ul className="space-y-2 mb-6">
                      {plan.features.map((f, j) => (
                        <li key={j} className="flex items-start gap-2 text-[11px] text-slate-600 font-medium">
                          <Check className="w-3 h-3 text-green-500 mt-0.5" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button className={cn(
                    "w-full py-2.5 rounded-xl font-bold text-xs transition-all",
                    plan.popular ? "bg-indigo-600 text-white hover:bg-indigo-700" : "bg-white border border-slate-200 text-slate-900 hover:bg-slate-50"
                  )}>
                    Sélectionner
                  </button>
                </div>
              ))}
            </div>
            
            <p className="text-center text-[10px] text-slate-400 italic">
              Paiement sécurisé via Orange Money, Wave ou Moov Money.
            </p>
          </div>
        );
      default:
        return <div className="p-8 text-center text-slate-500">Fin de configuration</div>;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar Navigation */}
      <aside className="w-80 bg-slate-900 border-r border-slate-800 flex flex-col h-full overflow-hidden text-slate-300">
        <div className="p-8 border-b border-slate-800 flex items-center justify-between">
           <div className="flex items-center gap-3">
              <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-500/20">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black tracking-tighter text-white">Skillora</span>
           </div>
        </div>

        <div className="flex-1 overflow-y-auto py-8 px-4">
          <div className="space-y-2">
            {STEPS.map((step, index) => (
              <button
                key={step.id}
                onClick={() => setCurrentStep(index)}
                className={cn(
                  "w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all font-bold text-xs uppercase tracking-widest",
                  currentStep === index 
                    ? "bg-indigo-600 text-white shadow-xl shadow-indigo-500/30" 
                    : index < currentStep 
                    ? "text-indigo-400 hover:text-white" 
                    : "text-slate-500 hover:text-slate-300"
                )}
              >
                <div className={cn(
                  "flex items-center justify-center w-6 h-6 rounded-lg border-2 transition-colors",
                  currentStep === index ? "border-white/30 bg-white/10" : "border-slate-800"
                )}>
                  {step.icon}
                </div>
                {step.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-8 border-t border-slate-800 bg-slate-900/50">
          <button 
            onClick={downloadPDF}
            className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-white text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all shadow-xl shadow-white/5 active:scale-[0.98]"
          >
            <Download className="w-5 h-5" />
            Télécharger
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-8 lg:p-12">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Progress Bar */}
          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
            <motion.div 
              className="bg-blue-600 h-full"
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
            />
          </div>

          {/* Step Container */}
          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-2xl shadow-indigo-100/50 min-h-[600px] flex flex-col justify-between relative overflow-hidden">
            {/* Elegant Background Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50/50 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative z-10"
              >
                {renderStepContent()}
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between pt-12 mt-8 border-t border-slate-100 relative z-10">
              <button 
                onClick={prevStep}
                disabled={currentStep === 0}
                className="flex items-center gap-2 px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest text-slate-400 hover:text-slate-900 hover:bg-slate-50 transition-all disabled:opacity-0"
              >
                <ChevronLeft className="w-5 h-5" />
                Précédent
              </button>
              
              <button 
                onClick={currentStep === STEPS.length - 1 ? downloadPDF : nextStep}
                className="flex items-center gap-3 px-10 py-4 bg-indigo-600 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-2xl shadow-indigo-200 transition-all active:scale-95 group"
              >
                {currentStep === STEPS.length - 1 ? 'Payer & Télécharger' : 'Continuer'}
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Preview Trigger (Mobile/Overlay) or Side Panel */}
      <div className="fixed bottom-8 right-8">
        <button className="flex items-center gap-2 bg-white border border-slate-200 p-4 rounded-full shadow-2xl hover:scale-105 transition-transform group">
          <Eye className="w-6 h-6 text-blue-600" />
          <span className="font-bold text-slate-700 hidden group-hover:inline pr-2">Aperçu en direct</span>
        </button>
      </div>
      
      {/* Floating Preview Panel (Simulated for this turn) */}
      <PreviewPanel data={userData} template={template} />
    </div>
  );
}
