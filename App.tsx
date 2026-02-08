
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  Printer, 
  Check, 
  Save, 
  FolderOpen, 
  X, 
  FileText, 
  HelpCircle, 
  Cpu, 
  Layers, 
  Smartphone, 
  Info as InfoIcon,
  ClipboardCheck,
  Edit3,
  BookOpen
} from 'lucide-react';
import { CourseData, CLO, ContentOutline, AssessmentItem, TransferableSkills } from './types';
import { LABELS, DualLabel, PLO_LIST } from './constants';

const LOCAL_STORAGE_KEY = 'course_pro_library_v2';

const initialData: CourseData = {
  title: "SEJARAH REVOLUSI AMERIKA HINGGA PERANG DUNIA KE-II",
  code: "AJ30803",
  classification: "Elective (Core)",
  synopsis: "Kursus ini membincangkan sejarah Amerika Syarikat dari perspektif politik, sosial dan ekonomi...",
  justification: "Keperluan untuk memahami dinamika kuasa besar dunia dalam konteks sejarah moden.",
  academicStaff: ["PM DR BILCHER BALA"],
  academicStaffContact: "bilcher@example.edu.my | Mon-Wed 10am-12pm",
  semesterYear: "2023/2024",
  semester: "2",
  creditValue: 3,
  preRequisite: "N/A",
  rationale: "Memberikan pemahaman mendalam tentang sejarah moden AS dan impaknya kepada dunia global.",
  duration: "14 Minggu Kuliah",
  transferableSkills: {
    cognitive: true,
    interpersonal: false,
    communication: true,
    others: false,
    othersText: ""
  },
  materials: "ITEL Platform, E-Library, Multimedia Slides",
  teachingApproaches: "Kuliah, Tutorial, e-Learning",
  mainReferences: ["Brinkley, A. 2004. The Unfinished Nation.", "Zinn, H. 1980. A People's History of the United States."],
  additionalInfo: "Kehadiran 80% adalah mandatori untuk melayakkan pelajar menduduki peperiksaan akhir.",
  clos: [
    { id: '1', code: 'CLO1', statement: 'Menganalisis peristiwa pengembangan politik dan wilayah Amerika Syarikat.', plos: [2, 3], teachingMethods: 'Kuliah', assessmentMethods: 'Peperiksaan' }
  ],
  outlines: [
    { id: '1', topic: 'Pengenalan Kursus & Sejarah Kolonial', cloIds: ['1'], f2f_physical: {l:2, t:0, p:0, o:0}, f2f_online: {l:0, t:0, p:0, o:0}, nf2f: 5 }
  ],
  assessments: [
    { id: '1', name: 'Continuous Assessment', weight: 60, f2f_physical: 0, f2f_online: 0, nf2f: 10 }
  ]
};

const App: React.FC = () => {
  const [data, setData] = useState<CourseData>(initialData);
  const [library, setLibrary] = useState<Record<string, CourseData>>({});
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [saveName, setSaveName] = useState("");
  const [currentSaveKey, setCurrentSaveKey] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
      try {
        setLibrary(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse library", e);
      }
    }
  }, []);

  const saveToLibrary = (name: string) => {
    if (!name.trim()) return;
    const updatedLibrary = { ...library, [name]: data };
    setLibrary(updatedLibrary);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedLibrary));
    setCurrentSaveKey(name);
    setSaveName(name);
    setIsLibraryOpen(false);
    alert(`Successfully saved: "${name}"`);
  };

  const handleQuickSave = () => {
    if (currentSaveKey) {
      saveToLibrary(currentSaveKey);
    } else {
      setIsLibraryOpen(true);
    }
  };

  const loadFromLibrary = (name: string) => {
    const loadedData = library[name];
    if (loadedData) {
      setData(loadedData);
      setCurrentSaveKey(name);
      setSaveName(name);
      setIsLibraryOpen(false);
    }
  };

  const removeFromLibrary = (name: string) => {
    if (window.confirm(`Delete "${name}" permanently?`)) {
      const updatedLibrary = { ...library };
      delete updatedLibrary[name];
      setLibrary(updatedLibrary);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedLibrary));
      if (currentSaveKey === name) setCurrentSaveKey(null);
    }
  };

  const updateField = (field: keyof CourseData, value: any) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const updateTransferable = (key: keyof TransferableSkills, value: any) => {
    setData(prev => ({
      ...prev,
      transferableSkills: {
        ...prev.transferableSkills,
        [key]: value
      }
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  const totalSLT = useMemo(() => {
    const outlineSLT = data.outlines.reduce((acc, curr) => {
      const f2f = curr.f2f_physical.l + curr.f2f_physical.t + curr.f2f_physical.p + curr.f2f_physical.o +
                  curr.f2f_online.l + curr.f2f_online.t + curr.f2f_online.p + curr.f2f_online.o;
      return acc + f2f + curr.nf2f;
    }, 0);
    const assessmentSLT = data.assessments.reduce((acc, curr) => acc + curr.f2f_physical + curr.f2f_online + curr.nf2f, 0);
    return outlineSLT + assessmentSLT;
  }, [data.outlines, data.assessments]);

  const inputClasses = "w-full bg-[#1a1a1a] text-white border border-slate-700 rounded-lg p-3 focus:border-[#ffdb89] focus:ring-1 focus:ring-[#ffdb89] outline-none transition-all placeholder-slate-500 text-sm print:bg-white print:text-black print:border-slate-300";
  const sectionClasses = "bg-[#2c2c2e] rounded-2xl shadow-2xl border border-white/5 p-6 md:p-10 space-y-6 print:shadow-none print:border print:bg-white print:p-4 print:rounded-none";

  return (
    <div className="min-h-screen bg-[#030303] text-slate-100 pb-24 print:bg-white print:text-black print:pb-0">
      {/* Navigation / Header - Maximize width ratio */}
      <header className="bg-[#030303]/90 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50 no-print shadow-2xl">
        <div className="max-w-[1600px] mx-auto px-4 md:px-12 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-[#ffdb89]/10 p-2 rounded-xl shadow-[0_0_20px_rgba(255,219,137,0.15)] border border-[#ffdb89]/20">
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24">
                <path fill="#ffdb89" d="M2 8v11.529S6.621 19.357 12 22c5.379-2.643 10-2.471 10-2.471V8s-5.454 0-10 2.471C7.454 8 2 8 2 8"/>
                <circle cx="12" cy="5" r="3" fill="#ffdb89"/>
              </svg>
            </div>
            <div>
              <h1 className="font-bold text-2xl tracking-tight uppercase leading-none">Course<span className="text-[#ffdb89]">Pro</span></h1>
              <div className="flex items-center gap-2 mt-0.5">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Academic Excellence</p>
                {currentSaveKey && <span className="text-[10px] bg-[#ffdb89]/20 text-[#ffdb89] px-2 py-0.5 rounded font-mono border border-[#ffdb89]/10">FILE: {currentSaveKey}</span>}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <button 
              onClick={handleQuickSave}
              className="flex items-center gap-2 bg-[#ffdb89] text-[#030303] px-5 py-2.5 rounded-full font-bold hover:brightness-110 transition-all shadow-[0_4px_20px_rgba(255,219,137,0.3)] active:scale-95"
            >
              <Save className="w-5 h-5" />
              <span className="hidden sm:inline">Save Module</span>
            </button>
            <button 
              onClick={() => setIsLibraryOpen(true)}
              className="flex items-center gap-2 bg-white/5 border border-white/10 text-white px-3 md:px-5 py-2.5 rounded-full font-bold hover:bg-white/10 transition-all active:scale-95"
            >
              <FolderOpen className="w-5 h-5 text-[#ffdb89]" />
              <span className="hidden sm:inline">My Library</span>
            </button>
            <button 
              onClick={handlePrint}
              className="flex items-center gap-2 bg-white/5 border border-white/10 text-white px-3 md:px-5 py-2.5 rounded-full font-bold hover:bg-white/10 transition-all active:scale-95"
            >
              <Printer className="w-5 h-5 text-slate-400" />
              <span className="hidden sm:inline">Export PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* About Modal */}
      {isAboutOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg no-print">
          <div className="bg-[#1c1c1e] border border-white/10 rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-[#2c2c2e]">
              <div className="flex items-center gap-3">
                <div className="bg-[#ffdb89] p-2 rounded-lg"><InfoIcon className="text-[#030303] w-5 h-5" /></div>
                <div>
                  <h2 className="text-xl font-bold">About CoursePro</h2>
                  <p className="text-xs text-slate-500 uppercase tracking-widest">Manual & Documentation</p>
                </div>
              </div>
              <button onClick={() => setIsAboutOpen(false)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                <X className="w-6 h-6 text-slate-400" />
              </button>
            </div>
            <div className="p-8 space-y-10 overflow-y-auto bg-black/20 text-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 text-[#ffdb89]"><Cpu className="w-4 h-4" /><h4 className="font-bold uppercase text-xs">Functionality</h4></div>
                        <p className="text-slate-300 leading-relaxed">Automated Student Learning Time (SLT) engine ensures credit compliance. Dual-language labeling provides seamless bilingual curriculum mapping.</p>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 text-[#ffdb89]"><HelpCircle className="w-4 h-4" /><h4 className="font-bold uppercase text-xs">Lexicon</h4></div>
                        <div className="grid grid-cols-2 gap-2 text-[10px]">
                            <div className="flex justify-between border-b border-white/5 pb-1"><span className="text-[#ffdb89]">L</span><span>Lecture</span></div>
                            <div className="flex justify-between border-b border-white/5 pb-1"><span className="text-[#ffdb89]">T</span><span>Tutorial</span></div>
                            <div className="flex justify-between border-b border-white/5 pb-1"><span className="text-[#ffdb89]">P</span><span>Practical</span></div>
                            <div className="flex justify-between border-b border-white/5 pb-1"><span className="text-[#ffdb89]">SLT</span><span>Learning Time</span></div>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      )}

      {/* Library Modal - Updated with Edit/Delete Buttons on Cards */}
      {isLibraryOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg no-print">
          <div className="bg-[#2c2c2e] border border-white/10 rounded-3xl w-full max-w-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
              <div className="flex items-center gap-3">
                <div className="bg-[#ffdb89] p-2 rounded-lg"><FolderOpen className="text-[#030303] w-5 h-5" /></div>
                <div><h2 className="text-xl font-bold">My Library</h2><p className="text-xs text-slate-500">Manage your module collection</p></div>
              </div>
              <button onClick={() => setIsLibraryOpen(false)} className="p-2 hover:bg-white/5 rounded-full transition-colors"><X className="w-6 h-6 text-slate-400" /></button>
            </div>
            
            <div className="p-8 space-y-8 overflow-y-auto">
              {/* Manual Save Input */}
              <div className="bg-black/20 p-6 rounded-2xl border border-white/5 space-y-4">
                <div className="flex items-center gap-2">
                  <Save className="w-4 h-4 text-[#ffdb89]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Save Current Module As</span>
                </div>
                <div className="flex gap-3">
                  <input 
                    value={saveName} 
                    onChange={(e) => setSaveName(e.target.value)} 
                    placeholder="Enter unique module name..." 
                    className="flex-1 bg-[#1a1a1a] border border-slate-700 rounded-xl px-5 py-3 outline-none focus:border-[#ffdb89] text-white" 
                  />
                  <button 
                    onClick={() => saveToLibrary(saveName)} 
                    disabled={!saveName.trim()} 
                    className="bg-[#ffdb89] text-[#030303] px-8 rounded-xl font-bold disabled:opacity-30 disabled:grayscale transition-all hover:scale-[1.02]"
                  >
                    Save
                  </button>
                </div>
              </div>

              {/* List of Saved Cards */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Stored Folders ({Object.keys(library).length})</h3>
                {Object.keys(library).length === 0 ? (
                  <div className="text-center py-16 opacity-30 italic">No modules saved in library.</div>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {Object.keys(library).map(name => (
                      <div 
                        key={name} 
                        className={`group relative flex items-center justify-between p-5 rounded-2xl border transition-all ${currentSaveKey === name ? 'bg-[#ffdb89]/10 border-[#ffdb89] shadow-[0_0_20px_rgba(255,219,137,0.1)]' : 'bg-white/5 border-white/5 hover:border-white/10'}`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`p-3 rounded-xl ${currentSaveKey === name ? 'bg-[#ffdb89] text-[#030303]' : 'bg-white/10 text-slate-400'}`}>
                            <FileText className="w-6 h-6" />
                          </div>
                          <div className="flex flex-col">
                            <span className={`text-lg font-bold leading-tight ${currentSaveKey === name ? 'text-[#ffdb89]' : 'text-white'}`}>{name}</span>
                            <span className="text-[10px] text-slate-500 uppercase font-mono tracking-widest mt-1">
                              {library[name].code} • {library[name].creditValue} CREDITS
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => loadFromLibrary(name)} 
                            className="flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-[#ffdb89] hover:text-[#030303] rounded-xl text-xs font-bold transition-all"
                          >
                            <Edit3 className="w-4 h-4" />
                            Edit
                          </button>
                          <button 
                            onClick={() => removeFromLibrary(name)} 
                            className="p-3 text-slate-600 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="max-w-[1600px] mx-auto px-4 md:px-12 py-10 space-y-12 print:p-0 print:space-y-6">
        
        {/* Section 1 */}
        <section className={sectionClasses}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="md:col-span-2">
              <DualLabel label={LABELS.courseTitle} className="mb-2" />
              <input value={data.title} onChange={(e) => updateField('title', e.target.value)} className="w-full text-3xl font-bold bg-transparent border-b-2 border-[#ffdb89]/30 focus:border-[#ffdb89] focus:outline-none py-2" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 md:col-span-2 gap-8">
                <div><DualLabel label={LABELS.courseCode} className="mb-2" /><input value={data.code} onChange={(e) => updateField('code', e.target.value)} className={inputClasses} /></div>
                <div><DualLabel label={LABELS.classification} className="mb-2" /><input value={data.classification} onChange={(e) => updateField('classification', e.target.value)} className={inputClasses} /></div>
                <div><DualLabel label={LABELS.semester} className="mb-2" /><input value={data.semesterYear} onChange={(e) => updateField('semesterYear', e.target.value)} className={inputClasses} /></div>
                <div><DualLabel label={LABELS.credits} className="mb-2" /><input type="number" value={data.creditValue} onChange={(e) => updateField('creditValue', parseInt(e.target.value))} className={inputClasses} /></div>
            </div>
          </div>
        </section>

        {/* Section 2 */}
        <section className={sectionClasses}>
          <DualLabel label={LABELS.synopsis} className="mb-4 text-xl" />
          <textarea rows={4} value={data.synopsis} onChange={(e) => updateField('synopsis', e.target.value)} className={inputClasses} />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
            <div>
              <DualLabel label={LABELS.staff} className="mb-2" />
              <textarea rows={3} value={data.academicStaff.join(', ')} onChange={(e) => updateField('academicStaff', e.target.value.split(','))} className={inputClasses} placeholder="Enter name(s)..." />
            </div>
            <div>
              <DualLabel label={LABELS.staffContact} className="mb-2" />
              <textarea rows={3} value={data.academicStaffContact} onChange={(e) => updateField('academicStaffContact', e.target.value)} className={inputClasses} placeholder="Email, Extension, Office hours..." />
            </div>
            <div>
              <DualLabel label={LABELS.justification} className="mb-2" />
              <textarea rows={3} value={data.justification} onChange={(e) => updateField('justification', e.target.value)} className={inputClasses} />
            </div>
          </div>
        </section>

        {/* Rationale & Duration */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <section className={sectionClasses}>
            <DualLabel label={LABELS.rationale} className="mb-4" />
            <textarea rows={5} value={data.rationale} onChange={(e) => updateField('rationale', e.target.value)} className={inputClasses} />
          </section>
          <section className={sectionClasses}>
            <DualLabel label={LABELS.duration} className="mb-4" />
            <textarea rows={5} value={data.duration} onChange={(e) => updateField('duration', e.target.value)} className={inputClasses} />
          </section>
        </div>

        {/* CLO Table */}
        <section className="bg-[#2c2c2e] rounded-2xl shadow-2xl border border-white/5 overflow-hidden print:border print:bg-white print:rounded-none">
          <div className="p-8 border-b border-white/10 bg-white/5 flex justify-between items-center">
            <div className="flex items-center gap-3"><ClipboardCheck className="w-5 h-5 text-[#ffdb89]" /><DualLabel label={LABELS.clo} /></div>
            <button onClick={() => { const newClo: CLO = { id: Date.now().toString(), code: `CLO${data.clos.length + 1}`, statement: '', plos: [], teachingMethods: '', assessmentMethods: '' }; updateField('clos', [...data.clos, newClo]); }} className="px-5 py-2.5 bg-[#ffdb89] text-[#030303] rounded-full font-bold text-xs no-print flex items-center gap-2"><Plus className="w-4 h-4" /> Add Outcome</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1000px]">
              <thead>
                <tr className="bg-white/5 text-[10px] font-bold uppercase tracking-[0.1em] text-slate-400">
                  <th className="px-8 py-5 border-b border-white/10">Code</th>
                  <th className="px-8 py-5 border-b border-white/10 w-1/2">Statement</th>
                  <th className="px-8 py-5 border-b border-white/10">PLO Map</th>
                  <th className="px-8 py-5 border-b border-white/10 no-print text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {data.clos.map((clo, idx) => (
                  <tr key={clo.id} className="hover:bg-white/[0.02]">
                    <td className="px-8 py-6 align-top font-bold text-[#ffdb89]">{clo.code}</td>
                    <td className="px-8 py-6 align-top">
                      <textarea value={clo.statement} onChange={(e) => { const n = [...data.clos]; n[idx].statement = e.target.value; updateField('clos', n); }} className="w-full bg-transparent border border-white/5 focus:border-[#ffdb89]/30 rounded p-3 text-sm" rows={3} />
                    </td>
                    <td className="px-8 py-6 align-top">
                      <div className="grid grid-cols-7 gap-1">
                        {Array.from({length: 13}, (_, i) => i + 1).map(p => (
                          <button key={p} onClick={() => { const n = [...data.clos]; n[idx].plos = n[idx].plos.includes(p) ? n[idx].plos.filter(x => x !== p) : [...n[idx].plos, p]; updateField('clos', n); }} className={`w-8 h-8 rounded-md text-[9px] font-bold ${clo.plos.includes(p) ? 'bg-[#ffdb89] text-[#030303]' : 'bg-white/5 text-slate-500'}`}>{p}</button>
                        ))}
                      </div>
                    </td>
                    <td className="px-8 py-6 align-top text-right no-print">
                      <button onClick={() => updateField('clos', data.clos.filter(c => c.id !== clo.id))} className="text-slate-600 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SLT Table */}
        <section className="bg-[#2c2c2e] rounded-2xl shadow-2xl border border-white/5 overflow-hidden print:border print:bg-white print:rounded-none">
          <div className="p-8 bg-white/5 border-b border-white/10 flex justify-between items-center">
            <div className="flex items-center gap-3"><Layers className="w-5 h-5 text-[#ffdb89]" /><DualLabel label={LABELS.content} /></div>
            <button onClick={() => { const newRow: ContentOutline = { id: Date.now().toString(), topic: '', cloIds: [], f2f_physical: {l:0, t:0, p:0, o:0}, f2f_online: {l:0, t:0, p:0, o:0}, nf2f: 0 }; updateField('outlines', [...data.outlines, newRow]); }} className="px-5 py-2.5 bg-[#ffdb89] text-[#030303] rounded-full font-bold text-xs no-print flex items-center gap-2"><Plus className="w-4 h-4" /> Add Topic</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[11px] min-w-[1200px]">
              <thead>
                <tr className="bg-white/5 font-bold border-b border-white/10 text-slate-400 uppercase tracking-widest">
                  <th className="p-4 text-center border-r border-white/10">No</th>
                  <th className="p-4 border-r border-white/10 w-1/4">Topic Outline</th>
                  <th className="p-4 border-r border-white/10 text-center">CLO</th>
                  <th colSpan={4} className="p-2 text-center border-r border-white/10">F2F Physical</th>
                  <th colSpan={4} className="p-2 text-center border-r border-white/10">F2F Online</th>
                  <th className="p-4 border-r border-white/10 text-center">NF2F</th>
                  <th className="p-4 bg-[#ffdb89]/10 text-[#ffdb89] text-center">Total</th>
                  <th className="p-4 no-print"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {data.outlines.map((row, idx) => {
                  const subtotal = row.f2f_physical.l + row.f2f_physical.t + row.f2f_physical.p + row.f2f_physical.o +
                                   row.f2f_online.l + row.f2f_online.t + row.f2f_online.p + row.f2f_online.o + row.nf2f;
                  return (
                    <tr key={row.id} className="hover:bg-white/[0.01]">
                      <td className="p-4 border-r border-white/10 text-center text-slate-500">{idx + 1}</td>
                      <td className="p-4 border-r border-white/10"><input value={row.topic} onChange={(e) => { const n = [...data.outlines]; n[idx].topic = e.target.value; updateField('outlines', n); }} className="w-full bg-transparent outline-none focus:text-[#ffdb89]" placeholder="Topic title..." /></td>
                      <td className="p-4 border-r border-white/10 text-center"><select className="bg-transparent text-[#ffdb89] font-bold" value={row.cloIds[0] || ''} onChange={(e) => { const n = [...data.outlines]; n[idx].cloIds = [e.target.value]; updateField('outlines', n); }}><option className="bg-[#2c2c2e]" value="">-</option>{data.clos.map(c => <option className="bg-[#2c2c2e]" key={c.id} value={c.id}>{c.code}</option>)}</select></td>
                      <td className="p-2 border-r border-white/10 text-center"><input type="number" className="w-10 bg-transparent text-center" value={row.f2f_physical.l} onChange={(e) => { const n = [...data.outlines]; n[idx].f2f_physical.l = Number(e.target.value); updateField('outlines', n); }} /></td>
                      <td className="p-2 border-r border-white/10 text-center"><input type="number" className="w-10 bg-transparent text-center" value={row.f2f_physical.t} onChange={(e) => { const n = [...data.outlines]; n[idx].f2f_physical.t = Number(e.target.value); updateField('outlines', n); }} /></td>
                      <td className="p-2 border-r border-white/10 text-center"><input type="number" className="w-10 bg-transparent text-center" value={row.f2f_physical.p} onChange={(e) => { const n = [...data.outlines]; n[idx].f2f_physical.p = Number(e.target.value); updateField('outlines', n); }} /></td>
                      <td className="p-2 border-r border-white/10 text-center"><input type="number" className="w-10 bg-transparent text-center" value={row.f2f_physical.o} onChange={(e) => { const n = [...data.outlines]; n[idx].f2f_physical.o = Number(e.target.value); updateField('outlines', n); }} /></td>
                      <td className="p-2 border-r border-white/10 text-center"><input type="number" className="w-10 bg-transparent text-center" value={row.f2f_online.l} onChange={(e) => { const n = [...data.outlines]; n[idx].f2f_online.l = Number(e.target.value); updateField('outlines', n); }} /></td>
                      <td className="p-2 border-r border-white/10 text-center"><input type="number" className="w-10 bg-transparent text-center" value={row.f2f_online.t} onChange={(e) => { const n = [...data.outlines]; n[idx].f2f_online.t = Number(e.target.value); updateField('outlines', n); }} /></td>
                      <td className="p-2 border-r border-white/10 text-center"><input type="number" className="w-10 bg-transparent text-center" value={row.f2f_online.p} onChange={(e) => { const n = [...data.outlines]; n[idx].f2f_online.p = Number(e.target.value); updateField('outlines', n); }} /></td>
                      <td className="p-2 border-r border-white/10 text-center"><input type="number" className="w-10 bg-transparent text-center" value={row.f2f_online.o} onChange={(e) => { const n = [...data.outlines]; n[idx].f2f_online.o = Number(e.target.value); updateField('outlines', n); }} /></td>
                      <td className="p-2 border-r border-white/10 text-center"><input type="number" className="w-10 bg-transparent text-center" value={row.nf2f} onChange={(e) => { const n = [...data.outlines]; n[idx].nf2f = Number(e.target.value); updateField('outlines', n); }} /></td>
                      <td className="p-4 text-center font-bold text-[#ffdb89] bg-[#ffdb89]/5">{subtotal}</td>
                      <td className="p-4 text-center no-print"><button onClick={() => updateField('outlines', data.outlines.filter(o => o.id !== row.id))} className="text-slate-600 hover:text-red-500"><Trash2 className="w-3.5 h-3.5" /></button></td>
                    </tr>
                  )
                })}
              </tbody>
              <tfoot>
                <tr className="bg-[#ffdb89] text-[#030303] font-black">
                  <td colSpan={12} className="p-6 text-right uppercase tracking-widest text-xs">Total SLT Hours</td>
                  <td className="p-6 text-center text-2xl">{totalSLT}</td>
                  <td className="no-print"></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>

        {/* Transferable Skills */}
        <section className={sectionClasses}>
          <DualLabel label={LABELS.transferable} className="mb-6" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5">
              <button onClick={() => updateTransferable('cognitive', !data.transferableSkills.cognitive)} className={`w-5 h-5 rounded border ${data.transferableSkills.cognitive ? 'bg-[#ffdb89] border-[#ffdb89]' : 'border-slate-600'}`}>
                {data.transferableSkills.cognitive && <Check className="w-4 h-4 text-black stroke-[3]" />}
              </button>
              <div className="flex flex-col"><span className="text-sm font-bold">Cognitive</span><span className="text-[10px] text-slate-500 italic">Kognitif</span></div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5">
              <button onClick={() => updateTransferable('interpersonal', !data.transferableSkills.interpersonal)} className={`w-5 h-5 rounded border ${data.transferableSkills.interpersonal ? 'bg-[#ffdb89] border-[#ffdb89]' : 'border-slate-600'}`}>
                {data.transferableSkills.interpersonal && <Check className="w-4 h-4 text-black stroke-[3]" />}
              </button>
              <div className="flex flex-col"><span className="text-sm font-bold">Interpersonal</span><span className="text-[10px] text-slate-500 italic">Interpersonal</span></div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5">
              <button onClick={() => updateTransferable('communication', !data.transferableSkills.communication)} className={`w-5 h-5 rounded border ${data.transferableSkills.communication ? 'bg-[#ffdb89] border-[#ffdb89]' : 'border-slate-600'}`}>
                {data.transferableSkills.communication && <Check className="w-4 h-4 text-black stroke-[3]" />}
              </button>
              <div className="flex flex-col"><span className="text-sm font-bold">Communication</span><span className="text-[10px] text-slate-500 italic">Komunikasi</span></div>
            </div>
            <div className={`p-4 rounded-xl border ${data.transferableSkills.others ? 'bg-[#ffdb89]/10 border-[#ffdb89]' : 'bg-white/5 border-white/5'}`}>
              <div className="flex items-center gap-3 mb-2">
                <button onClick={() => updateTransferable('others', !data.transferableSkills.others)} className={`w-5 h-5 rounded border ${data.transferableSkills.others ? 'bg-[#ffdb89] border-[#ffdb89]' : 'border-slate-600'}`}>
                  {data.transferableSkills.others && <Check className="w-4 h-4 text-black stroke-[3]" />}
                </button>
                <span className="text-sm font-bold">Others</span>
              </div>
              <input value={data.transferableSkills.othersText} onChange={(e) => updateTransferable('othersText', e.target.value)} disabled={!data.transferableSkills.others} placeholder="Specify..." className="w-full bg-black/20 p-2 text-[10px] rounded outline-none" />
            </div>
          </div>
        </section>

        {/* References, Materials, Other */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <section className={sectionClasses}><DualLabel label={LABELS.reference} className="mb-4" /><textarea rows={6} value={data.mainReferences.join('\n')} onChange={(e) => updateField('mainReferences', e.target.value.split('\n'))} className={inputClasses} /></section>
          <section className={sectionClasses}><DualLabel label={LABELS.materials} className="mb-4" /><textarea rows={6} value={data.materials} onChange={(e) => updateField('materials', e.target.value)} className={inputClasses} /></section>
          <section className={sectionClasses}><DualLabel label={LABELS.otherInfo} className="mb-4" /><textarea rows={6} value={data.additionalInfo} onChange={(e) => updateField('additionalInfo', e.target.value)} className={inputClasses} /></section>
        </div>

        {/* About Section Footer */}
        <section className={sectionClasses}>
          <div className="flex items-center justify-between mb-10">
            <DualLabel label={LABELS.about} className="text-2xl" />
            <HelpCircle className="w-8 h-8 text-[#ffdb89] opacity-30" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="space-y-4">
              <h5 className="font-bold text-[#ffdb89] uppercase text-xs tracking-widest flex items-center gap-2"><Cpu className="w-4 h-4" /> About Application</h5>
              <p className="text-xs text-slate-400 leading-relaxed">Standardized CI builder for dual-language academic compliance. Features automatic SLT tracking and localized browser storage.</p>
            </div>
            <div className="space-y-4">
              <h5 className="font-bold text-[#ffdb89] uppercase text-xs tracking-widest flex items-center gap-2"><Layers className="w-4 h-4" /> Glossary</h5>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[10px]">
                <div className="flex justify-between border-b border-white/5 pb-1"><span>Lecture (L)</span><span className="text-white font-bold">L</span></div>
                <div className="flex justify-between border-b border-white/5 pb-1"><span>Tutorial (T)</span><span className="text-white font-bold">T</span></div>
                <div className="flex justify-between border-b border-white/5 pb-1"><span>Practical (P)</span><span className="text-white font-bold">P</span></div>
                <div className="flex justify-between border-b border-white/5 pb-1"><span>Learning Time</span><span className="text-white font-bold">SLT</span></div>
              </div>
            </div>
            <div className="space-y-4">
              <h5 className="font-bold text-[#ffdb89] uppercase text-xs tracking-widest flex items-center gap-2"><BookOpen className="w-4 h-4" /> MQA PLO Reference</h5>
              <p className="text-[9px] text-slate-500 leading-tight">Mapping 13 critical PLO domains from knowledge to digital skills & ethics.</p>
            </div>
          </div>
        </section>

        <footer className="mt-20 border-t border-white/10 pt-10 pb-12 flex flex-col items-center gap-6 no-print">
            <div className="flex items-center gap-3 opacity-20 grayscale"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><path fill="#fff" d="M2 8v11.529S6.621 19.357 12 22c5.379-2.643 10-2.471 10-2.471V8s-5.454 0-10 2.471C7.454 8 2 8 2 8"/><circle cx="12" cy="5" r="3" fill="#fff"/></svg><h2 className="font-bold text-lg uppercase tracking-widest">CoursePro</h2></div>
            <p className="text-[10px] text-slate-500 italic text-center">created by yeatz2026 • academic standard v1.2.0</p>
        </footer>
      </main>

      {/* Floating UI Elements */}
      <div className="fixed bottom-10 right-12 no-print z-40 flex flex-col items-end gap-3 group">
          <button onClick={() => setIsAboutOpen(true)} className="bg-[#2c2c2e] text-[#ffdb89] border border-white/10 shadow-2xl rounded-full p-4 hover:bg-[#3a3a3c] transition-all scale-0 group-hover:scale-100 opacity-0 group-hover:opacity-100 mb-0" title="Manual"><InfoIcon className="w-6 h-6" /></button>
          <button onClick={() => setIsLibraryOpen(true)} className="bg-[#2c2c2e] text-[#ffdb89] border border-white/10 shadow-2xl rounded-full p-4 hover:bg-[#3a3a3c] transition-all scale-0 group-hover:scale-100 opacity-0 group-hover:opacity-100 mb-0" title="Folders"><FolderOpen className="w-6 h-6" /></button>
          <div className="bg-[#ffdb89] shadow-[0_15px_45px_rgba(255,219,137,0.5)] rounded-3xl px-10 py-5 flex items-center gap-6 border border-black/10">
            <div className="w-3.5 h-3.5 bg-green-600 rounded-full animate-pulse shadow-[0_0_15px_rgba(22,163,74,0.5)]"></div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-black text-[#030303]/50 tracking-[0.2em]">Live SLT Counter</span>
              <span className="text-3xl font-black text-[#030303] leading-none tracking-tight">{totalSLT} <span className="text-sm font-bold opacity-60">HOURS</span></span>
            </div>
          </div>
      </div>
    </div>
  );
};

export default App;
