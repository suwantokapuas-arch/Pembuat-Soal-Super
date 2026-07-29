export type GradeLevel = 'Kelas 1' | 'Kelas 2' | 'Kelas 3' | 'Kelas 4' | 'Kelas 5' | 'Kelas 6';
export type Phase = 'Fase A (Kelas 1-2)' | 'Fase B (Kelas 3-4)' | 'Fase C (Kelas 5-6)';

export type Subject =
  | 'Bahasa Indonesia'
  | 'Matematika'
  | 'IPAS (Science & Social)'
  | 'Pendidikan Pancasila'
  | 'Seni Budaya & Prakarya'
  | 'PJOK'
  | 'Pendidikan Agama & Budi Pekerti';

export type AssessmentType =
  | 'Asesmen Formatif (Ulangan Harian)'
  | 'Sumatif Lingkup Materi (STS)'
  | 'Sumatif Akhir Semester (SAS/PAS)'
  | 'Sumatif Akhir Tahun (SAT/PAT)'
  | 'Asesmen Literasi & Numerasi (AKM Kelas)';

export type CognitiveLevel = 'L1 (Pemahaman/C1-C2)' | 'L2 (Penerapan/C3)' | 'L3 (HOTS/Penalaran C4-C6)';

export type QuestionType = 'pg' | 'pg_kompleks' | 'isian' | 'uraian';

export interface QuestionConfig {
  type: QuestionType;
  label: string;
  count: number;
  weight: number; // Bobot poin per soal
  description: string;
}

export interface AssessmentRequest {
  schoolName: string;
  dinasLogoUrl?: string;
  schoolLogoUrl?: string;
  subject: Subject;
  gradeLevel: GradeLevel;
  semester: 'Ganjil (1)' | 'Genap (2)';
  academicYear: string;
  assessmentType: AssessmentType;
  durationMinutes: number;
  learningObjectives: string; // CP / TP / Topik Materi
  cognitiveLevelDistribution: {
    l1Percentage: number; // e.g. 30%
    l2Percentage: number; // e.g. 50%
    l3Percentage: number; // e.g. 20%
  };
  useLiteracyStimulus: boolean;
  stimulusTopic?: string;
  optionsCount: 3 | 4; // 3 options (A,B,C) for Kelas 1-3, 4 options (A,B,C,D) for Kelas 4-6
  questionConfigs: {
    pg: QuestionConfig;
    pg_kompleks: QuestionConfig;
    isian: QuestionConfig;
    uraian: QuestionConfig;
  };
  additionalInstructions?: string;
}

export interface Stimulus {
  id: string;
  title: string;
  type: 'text' | 'table' | 'dialogue' | 'data';
  content: string; // Markdown / Text or table representation
}

export interface QuestionItem {
  id: string;
  number: number;
  type: QuestionType;
  stimulusId?: string; // Links to stimulus if applicable
  questionText: string;
  options?: string[]; // For PG (e.g., ["A. ...", "B. ..."]) or PG Kompleks
  correctAnswers: string[]; // PG: ["A"], PG Kompleks: ["A", "C"], Isian: ["jawaban"], Uraian: ["Pedoman Jawaban"]
  explanation: string; // Pembahasan
  cognitiveLevel: 'L1' | 'L2' | 'L3';
  weight: number; // Bobot skor
  rubric?: string; // Rubrik penskoran untuk uraian / isian
  learningObjective?: string; // Indikator/TP
}

export interface KisiKisiItem {
  no: number;
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: 'L1' | 'L2' | 'L3';
  bentukSoal: string;
  nomorSoal: number;
  bobot: number;
}

export interface AssessmentData {
  id: string;
  createdAt: string;
  request: AssessmentRequest;
  header: {
    schoolName: string;
    dinasLogoUrl?: string;
    schoolLogoUrl?: string;
    subject: string;
    gradeLevel: string;
    phase: string;
    semester: string;
    academicYear: string;
    assessmentType: string;
    durationMinutes: number;
    totalMaxScore: number;
  };
  stimuli: Stimulus[];
  questions: QuestionItem[];
  kisiKisi: KisiKisiItem[];
  scoringFormula: string;
}
