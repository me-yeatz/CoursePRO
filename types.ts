
export interface CLO {
  id: string;
  code: string;
  statement: string;
  plos: number[]; // Indices 1-13
  teachingMethods: string;
  assessmentMethods: string;
}

export interface ContentOutline {
  id: string;
  topic: string;
  cloIds: string[];
  f2f_physical: { l: number; t: number; p: number; o: number };
  f2f_online: { l: number; t: number; p: number; o: number };
  nf2f: number;
}

export interface AssessmentItem {
  id: string;
  name: string;
  weight: number;
  f2f_physical: number;
  f2f_online: number;
  nf2f: number;
}

export interface TransferableSkills {
  cognitive: boolean;
  interpersonal: boolean;
  communication: boolean;
  others: boolean;
  othersText: string;
}

export interface CourseData {
  title: string;
  code: string;
  classification: string;
  synopsis: string;
  justification: string;
  academicStaff: string[];
  academicStaffContact: string; // New field added
  semesterYear: string;
  semester: string;
  creditValue: number;
  preRequisite: string;
  rationale: string;
  duration: string;
  transferableSkills: TransferableSkills;
  materials: string;
  teachingApproaches: string;
  mainReferences: string[];
  additionalInfo: string;
  clos: CLO[];
  outlines: ContentOutline[];
  assessments: AssessmentItem[];
}
