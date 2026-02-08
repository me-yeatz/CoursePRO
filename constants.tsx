
import React from 'react';

export const LABELS = {
  courseTitle: { bm: '1. Tajuk Kursus', en: 'Title of the Course' },
  courseCode: { bm: '1.1 Kod Kursus', en: 'Course Code' },
  classification: { bm: '1.2 Klasifikasi Kursus', en: 'Course Classification' },
  semester: { bm: '1.3 Semester dan Tahun Ditawarkan', en: 'Semester and Year Offered' },
  credits: { bm: '1.4 Nilai Kredit', en: 'Credit Value' },
  
  synopsis: { bm: '2. Sinopsis Kursus', en: 'Course Descriptions / Synopsis' },
  staff: { bm: '2.1 Nama Kakitangan Akademik', en: 'Name(s) of Academic Staff' },
  staffContact: { bm: '2.1.1 Maklumat Hubungan (E-mel & Waktu Pejabat)', en: 'Contact Information (Email & Office Hours)' },
  justification: { bm: '2.2 Justifikasi Kursus', en: 'Course Justification' },
  
  rationale: { bm: '3. Rasional', en: 'Rationale' },
  duration: { bm: '4. Durations Of The Course', en: 'Tempoh Kursus' },
  clo: { bm: '5. Hasil Pembelajaran Kursus (HPK)', en: 'Course Learning Outcomes (CLO)' },
  content: { bm: '6. Kandungan Kursus', en: 'Content' },
  transferable: { bm: '7. Transferable Skill (if Applicable)', en: 'Kemahiran Boleh Pindah' },
  reference: { bm: '8. Rujukan Utama', en: 'Main Reference' },
  materials: { bm: '9. Bahan-bahan', en: 'Materials' },
  otherInfo: { bm: '10. Maklumat Tambahan Lain', en: 'Other Additional Information' },
  about: { bm: '11. Mengenai Aplikasi & Glosari', en: 'About the App & Glossary' },
};

export const PLO_LIST = [
  "PLO1: Knowledge & Understanding",
  "PLO2: Cognitive Skills",
  "PLO3: Practical Skills",
  "PLO4: Interpersonal Skills",
  "PLO5: Communication Skills",
  "PLO6: Digital Skills",
  "PLO7: Numeracy Skills",
  "PLO8: Leadership, Autonomy & Responsibility",
  "PLO9: Personal Skills",
  "PLO10: Entrepreneurial Skills",
  "PLO11: Ethics & Professionalism",
  "PLO12: Teamwork Skills",
  "PLO13: Lifelong Learning"
];

export const DualLabel: React.FC<{ label: { bm: string; en: string }; className?: string }> = ({ label, className = "" }) => (
  <div className={`flex flex-col ${className}`}>
    <span className="font-semibold text-white print:text-slate-800">{label.bm}</span>
    <span className="text-[10px] italic text-[#ffdb89] opacity-90 print:text-slate-500">{label.en}</span>
  </div>
);
