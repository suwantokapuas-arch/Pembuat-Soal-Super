import React, { useState, useEffect } from 'react';
import {
  AssessmentRequest,
  Subject,
  GradeLevel,
  AssessmentType,
  QuestionConfig,
} from '../types';
import { CURRICULUM_CP_DATA } from '../data/presets';
import {
  Sparkles,
  BookOpen,
  Sliders,
  Layers,
  GraduationCap,
  PlusCircle,
  Image as ImageIcon,
} from 'lucide-react';
import { LogoUploadModal } from './LogoUploadModal';

interface GeneratorFormProps {
  initialRequest?: AssessmentRequest;
  onSubmit: (request: AssessmentRequest) => void;
  isLoading: boolean;
}

export const GeneratorForm: React.FC<GeneratorFormProps> = ({
  initialRequest,
  onSubmit,
  isLoading,
}) => {
  const [schoolName, setSchoolName] = useState(
    initialRequest?.schoolName || 'SD Negeri Nusantara 01'
  );
  const [dinasLogoUrl, setDinasLogoUrl] = useState<string>(
    initialRequest?.dinasLogoUrl || localStorage.getItem('app_logo_dinas') || ''
  );
  const [schoolLogoUrl, setSchoolLogoUrl] = useState<string>(
    initialRequest?.schoolLogoUrl || localStorage.getItem('app_logo_sekolah') || ''
  );
  const [isLogoModalOpen, setIsLogoModalOpen] = useState(false);
  const [subject, setSubject] = useState<Subject>(
    initialRequest?.subject || 'IPAS (Science & Social)'
  );
  const [gradeLevel, setGradeLevel] = useState<GradeLevel>(
    initialRequest?.gradeLevel || 'Kelas 5'
  );
  const [semester, setSemester] = useState<'Ganjil (1)' | 'Genap (2)'>(
    initialRequest?.semester || 'Ganjil (1)'
  );
  const [academicYear, setAcademicYear] = useState(
    initialRequest?.academicYear || '2026/2027'
  );
  const [assessmentType, setAssessmentType] = useState<AssessmentType>(
    initialRequest?.assessmentType || 'Sumatif Lingkup Materi (STS)'
  );
  const [durationMinutes, setDurationMinutes] = useState(
    initialRequest?.durationMinutes || 60
  );
  const [learningObjectives, setLearningObjectives] = useState(
    initialRequest?.learningObjectives ||
      'Menganalisis hubungan antar makhluk hidup dalam ekosistem (rantai makanan) dan dampak perubahan lingkungan.'
  );

  const [useLiteracyStimulus, setUseLiteracyStimulus] = useState(
    initialRequest?.useLiteracyStimulus ?? true
  );
  const [stimulusTopic, setStimulusTopic] = useState(
    initialRequest?.stimulusTopic || ''
  );
  const [optionsCount, setOptionsCount] = useState<3 | 4>(
    initialRequest?.optionsCount || (gradeLevel.includes('1') || gradeLevel.includes('2') || gradeLevel.includes('3') ? 3 : 4)
  );

  const [cognitiveDist, setCognitiveDist] = useState(
    initialRequest?.cognitiveLevelDistribution || {
      l1Percentage: 30,
      l2Percentage: 40,
      l3Percentage: 30,
    }
  );

  // Question configurations with custom weighting
  const [questionConfigs, setQuestionConfigs] = useState<{
    pg: QuestionConfig;
    pg_kompleks: QuestionConfig;
    isian: QuestionConfig;
    uraian: QuestionConfig;
  }>(
    initialRequest?.questionConfigs || {
      pg: { type: 'pg', label: 'Pilihan Ganda (PG)', count: 5, weight: 1, description: '1 jawaban benar' },
      pg_kompleks: { type: 'pg_kompleks', label: 'Pilihan Ganda Majemuk (PGK)', count: 3, weight: 2, description: '2 atau lebih jawaban benar' },
      isian: { type: 'isian', label: 'Isian Singkat', count: 3, weight: 2, description: 'Jawaban singkat & kata kunci' },
      uraian: { type: 'uraian', label: 'Uraian / Essay', count: 2, weight: 5, description: 'Penjelasan runtut & pembahasan' },
    }
  );

  const [additionalInstructions, setAdditionalInstructions] = useState(
    initialRequest?.additionalInstructions || ''
  );

  useEffect(() => {
    if (gradeLevel.includes('1') || gradeLevel.includes('2') || gradeLevel.includes('3')) {
      setOptionsCount(3);
    } else {
      setOptionsCount(4);
    }
  }, [gradeLevel]);

  useEffect(() => {
    if (initialRequest) {
      setSchoolName(initialRequest.schoolName);
      if (initialRequest.dinasLogoUrl !== undefined) setDinasLogoUrl(initialRequest.dinasLogoUrl);
      if (initialRequest.schoolLogoUrl !== undefined) setSchoolLogoUrl(initialRequest.schoolLogoUrl);
      setSubject(initialRequest.subject);
      setGradeLevel(initialRequest.gradeLevel);
      setSemester(initialRequest.semester);
      setAcademicYear(initialRequest.academicYear);
      setAssessmentType(initialRequest.assessmentType);
      setDurationMinutes(initialRequest.durationMinutes);
      setLearningObjectives(initialRequest.learningObjectives);
      setUseLiteracyStimulus(initialRequest.useLiteracyStimulus);
      setStimulusTopic(initialRequest.stimulusTopic || '');
      setOptionsCount(initialRequest.optionsCount);
      setCognitiveDist(initialRequest.cognitiveLevelDistribution);
      setQuestionConfigs(initialRequest.questionConfigs);
      setAdditionalInstructions(initialRequest.additionalInstructions || '');
    }
  }, [initialRequest]);

  const totalQuestions =
    (questionConfigs.pg.count || 0) +
    (questionConfigs.pg_kompleks.count || 0) +
    (questionConfigs.isian.count || 0) +
    (questionConfigs.uraian.count || 0);

  const totalMaxScore =
    (questionConfigs.pg.count || 0) * (questionConfigs.pg.weight || 0) +
    (questionConfigs.pg_kompleks.count || 0) * (questionConfigs.pg_kompleks.weight || 0) +
    (questionConfigs.isian.count || 0) * (questionConfigs.isian.weight || 0) +
    (questionConfigs.uraian.count || 0) * (questionConfigs.uraian.weight || 0);

  const currentSubjectCP = CURRICULUM_CP_DATA.find((s) => s.subject === subject);
  const currentGradeCP = currentSubjectCP?.grades.find((g) => g.grade === gradeLevel);

  const handleAppendCP = (cpText: string) => {
    if (!learningObjectives) {
      setLearningObjectives(cpText);
    } else {
      setLearningObjectives((prev) => `${prev}\n- ${cpText}`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (totalQuestions === 0) {
      alert('Mohon tentukan jumlah soal minimal 1 pada salah satu bentuk soal.');
      return;
    }
    const req: AssessmentRequest = {
      schoolName,
      dinasLogoUrl,
      schoolLogoUrl,
      subject,
      gradeLevel,
      semester,
      academicYear,
      assessmentType,
      durationMinutes,
      learningObjectives,
      cognitiveLevelDistribution: cognitiveDist,
      useLiteracyStimulus,
      stimulusTopic,
      optionsCount,
      questionConfigs,
      additionalInstructions,
    };
    onSubmit(req);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Grid Layout Bento */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Bento 1: Identitas Asesmen (Large Card - 7 cols) */}
        <div className="lg:col-span-7 bg-white border-2 border-slate-900 rounded-[2rem] p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-5 pb-3 border-b-2 border-slate-900">
              <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl border-2 border-slate-900 flex items-center justify-center font-bold shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">
                  1. Identitas Asesmen SD
                </h2>
                <p className="text-xs text-slate-500 font-medium">Satuan Pendidikan & Informasi Ujian</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-slate-600 mb-1">
                  Nama Sekolah
                </label>
                <input
                  type="text"
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-slate-900 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 font-semibold focus:outline-none focus:bg-amber-50"
                  placeholder="Contoh: SD Negeri 1 Nusantara"
                  required
                />
              </div>

              {/* Logo Kop Soal Box */}
              <div className="bg-indigo-50/70 border-2 border-indigo-200 rounded-2xl p-3 flex items-center justify-between gap-2">
                <div className="flex items-center space-x-2.5">
                  <div className="flex items-center space-x-1.5">
                    <div className="w-8 h-8 border border-indigo-300 rounded-lg bg-white flex items-center justify-center p-0.5">
                      {dinasLogoUrl ? (
                        <img src={dinasLogoUrl} alt="Logo Dinas" className="max-h-full max-w-full object-contain" />
                      ) : (
                        <span className="text-[8px] font-bold text-indigo-400">Dinas</span>
                      )}
                    </div>
                    <div className="w-8 h-8 border border-indigo-300 rounded-lg bg-white flex items-center justify-center p-0.5">
                      {schoolLogoUrl ? (
                        <img src={schoolLogoUrl} alt="Logo Sekolah" className="max-h-full max-w-full object-contain" />
                      ) : (
                        <span className="text-[8px] font-bold text-indigo-400">Sekolah</span>
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-900">Logo Kop Soal</h4>
                    <p className="text-[10px] text-slate-600 font-medium">
                      {dinasLogoUrl || schoolLogoUrl ? 'Logo terpasang' : 'Belum terpasang'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsLogoModalOpen(true)}
                  className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white border-2 border-slate-900 rounded-xl text-xs font-bold flex items-center space-x-1 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none transition flex-shrink-0"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>{dinasLogoUrl || schoolLogoUrl ? 'Atur Logo' : 'Unggah Logo'}</span>
                </button>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-slate-600 mb-1">
                  Mata Pelajaran (Guru Kelas)
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value as Subject)}
                  className="w-full bg-slate-50 border-2 border-slate-900 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 font-semibold focus:outline-none focus:bg-amber-50"
                >
                  <option value="Bahasa Indonesia">Bahasa Indonesia</option>
                  <option value="Matematika">Matematika</option>
                  <option value="IPAS (Science & Social)">IPAS (Ilmu Pengetahuan Alam & Sosial)</option>
                  <option value="Pendidikan Pancasila">Pendidikan Pancasila (PPKn)</option>
                  <option value="Seni Budaya & Prakarya">Seni Budaya & Prakarya</option>
                  <option value="PJOK">PJOK</option>
                  <option value="Pendidikan Agama & Budi Pekerti">Pendidikan Agama & Budi Pekerti</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-slate-600 mb-1">
                  Kelas & Fase Kurikulum Merdeka
                </label>
                <select
                  value={gradeLevel}
                  onChange={(e) => setGradeLevel(e.target.value as GradeLevel)}
                  className="w-full bg-slate-50 border-2 border-slate-900 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 font-semibold focus:outline-none focus:bg-amber-50"
                >
                  <option value="Kelas 1">Kelas 1 (Fase A)</option>
                  <option value="Kelas 2">Kelas 2 (Fase A)</option>
                  <option value="Kelas 3">Kelas 3 (Fase B)</option>
                  <option value="Kelas 4">Kelas 4 (Fase B)</option>
                  <option value="Kelas 5">Kelas 5 (Fase C)</option>
                  <option value="Kelas 6">Kelas 6 (Fase C)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-slate-600 mb-1">
                  Jenis Asesmen
                </label>
                <select
                  value={assessmentType}
                  onChange={(e) => setAssessmentType(e.target.value as AssessmentType)}
                  className="w-full bg-slate-50 border-2 border-slate-900 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 font-semibold focus:outline-none focus:bg-amber-50"
                >
                  <option value="Asesmen Formatif (Ulangan Harian)">Asesmen Formatif (Ulangan Harian)</option>
                  <option value="Sumatif Lingkup Materi (STS)">Sumatif Tengah Semester (STS)</option>
                  <option value="Sumatif Akhir Semester (SAS/PAS)">Sumatif Akhir Semester (SAS/PAS)</option>
                  <option value="Sumatif Akhir Tahun (SAT/PAT)">Sumatif Akhir Tahun (SAT/PAT)</option>
                  <option value="Asesmen Literasi & Numerasi (AKM Kelas)">Asesmen Literasi & Numerasi (AKM SD)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-slate-600 mb-1">Semester & TA</label>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={semester}
                    onChange={(e) => setSemester(e.target.value as 'Ganjil (1)' | 'Genap (2)')}
                    className="w-full bg-slate-50 border-2 border-slate-900 rounded-xl px-2.5 py-2.5 text-xs text-slate-900 font-semibold focus:outline-none"
                  >
                    <option value="Ganjil (1)">Ganjil (1)</option>
                    <option value="Genap (2)">Genap (2)</option>
                  </select>
                  <input
                    type="text"
                    value={academicYear}
                    onChange={(e) => setAcademicYear(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-slate-900 rounded-xl px-2.5 py-2.5 text-xs text-slate-900 font-semibold focus:outline-none"
                    placeholder="2026/2027"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-slate-600 mb-1">Waktu & Opsi PG</label>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center space-x-1 bg-slate-50 border-2 border-slate-900 rounded-xl px-2 py-1.5">
                    <input
                      type="number"
                      min={15}
                      max={180}
                      value={durationMinutes}
                      onChange={(e) => setDurationMinutes(Number(e.target.value))}
                      className="w-full bg-transparent text-center font-bold text-sm text-slate-900 focus:outline-none"
                    />
                    <span className="text-[10px] font-bold text-slate-500">Mnt</span>
                  </div>
                  <select
                    value={optionsCount}
                    onChange={(e) => setOptionsCount(Number(e.target.value) as 3 | 4)}
                    className="w-full bg-slate-50 border-2 border-slate-900 rounded-xl px-2 py-2.5 text-xs text-slate-900 font-bold focus:outline-none"
                  >
                    <option value={3}>3 Opsi (A-C)</option>
                    <option value={4}>4 Opsi (A-D)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bento 2: Capaian Pembelajaran (Medium Indigo Card - 5 cols) */}
        <div className="lg:col-span-5 bg-indigo-900 text-white border-2 border-slate-900 rounded-[2rem] p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-indigo-700">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 bg-amber-400 text-slate-950 rounded-xl border-2 border-slate-900 flex items-center justify-center font-bold shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                  <BookOpen className="w-4 h-4" />
                </div>
                <h2 className="text-base font-extrabold uppercase tracking-wide">
                  2. Capaian Pembelajaran (CP)
                </h2>
              </div>
              <span className="text-[10px] bg-amber-400 text-slate-950 font-black px-2.5 py-0.5 rounded-full border border-slate-900">
                Merdeka 2.0
              </span>
            </div>

            {/* Quick Suggestion Chips */}
            {currentGradeCP && currentGradeCP.cpList.length > 0 && (
              <div className="mb-3">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-indigo-200 mb-2">
                  Saran CP Standar Kemdikbud:
                </span>
                <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
                  {currentGradeCP.cpList.map((cp, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => handleAppendCP(cp)}
                      className="text-[11px] bg-indigo-800/90 hover:bg-amber-400 hover:text-slate-950 text-indigo-100 border border-indigo-600 px-2.5 py-1 rounded-lg text-left transition flex items-center gap-1 font-medium"
                    >
                      <PlusCircle className="w-3 h-3 shrink-0" />
                      <span className="line-clamp-1">{cp}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-indigo-200 mb-1">
                Materi Pokok & Tujuan Pembelajaran:
              </label>
              <textarea
                rows={4}
                value={learningObjectives}
                onChange={(e) => setLearningObjectives(e.target.value)}
                className="w-full bg-indigo-950 border-2 border-indigo-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-400 leading-relaxed font-sans"
                placeholder="Tuliskan materi atau indikator pembelajaran yang ingin diuji..."
                required
              />
            </div>
          </div>
        </div>

        {/* Bento 3: Bentuk Soal & Pengaturan Bobot (Full Width - 12 cols) */}
        <div className="lg:col-span-12 bg-white border-2 border-slate-900 rounded-[2rem] p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-3 border-b-2 border-slate-900 gap-2">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 bg-emerald-400 text-slate-950 rounded-xl border-2 border-slate-900 flex items-center justify-center font-bold shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                <Sliders className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-extrabold text-slate-900 uppercase tracking-tight">
                  3. Bentuk Soal & Bobot Nilai (Custom Weighting)
                </h2>
                <p className="text-xs text-slate-500 font-medium">Konfigurasi jumlah soal & bobot per butir soal</p>
              </div>
            </div>

            {/* Total Soal Live Display */}
            <div className="flex items-center space-x-3 bg-amber-100 border-2 border-slate-900 px-4 py-1.5 rounded-2xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <span className="text-xs text-slate-900 font-bold">Total Soal: <strong className="text-indigo-900 text-base font-black">{totalQuestions}</strong></span>
              <span className="text-slate-400">|</span>
              <span className="text-xs text-slate-900 font-bold">Skor Maks: <strong className="text-emerald-700 text-base font-black">{totalMaxScore} Poin</strong></span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Pilihan Ganda (PG) */}
            <div className="bg-slate-50 border-2 border-slate-900 rounded-2xl p-4 space-y-3 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-900 uppercase">1. Pilihan Ganda</span>
                <span className="text-[10px] bg-indigo-100 text-indigo-900 font-bold px-2 py-0.5 rounded-full border border-indigo-200">
                  1 Jawaban
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-500 mb-1">Jumlah</label>
                  <input
                    type="number"
                    min={0}
                    max={30}
                    value={questionConfigs.pg.count}
                    onChange={(e) =>
                      setQuestionConfigs({
                        ...questionConfigs,
                        pg: { ...questionConfigs.pg, count: parseInt(e.target.value) || 0 },
                      })
                    }
                    className="w-full bg-white border-2 border-slate-900 rounded-xl px-2 py-1.5 text-sm font-black text-center text-slate-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-500 mb-1">Bobot/Soal</label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={questionConfigs.pg.weight}
                    onChange={(e) =>
                      setQuestionConfigs({
                        ...questionConfigs,
                        pg: { ...questionConfigs.pg, weight: parseInt(e.target.value) || 1 },
                      })
                    }
                    className="w-full bg-white border-2 border-slate-900 rounded-xl px-2 py-1.5 text-sm font-black text-center text-emerald-700 focus:outline-none"
                  />
                </div>
              </div>
              <div className="text-[11px] font-bold text-slate-600 text-right">
                Subtotal: <strong className="text-slate-900">{questionConfigs.pg.count * questionConfigs.pg.weight} Poin</strong>
              </div>
            </div>

            {/* Pilihan Ganda Kompleks (PGK) */}
            <div className="bg-slate-50 border-2 border-slate-900 rounded-2xl p-4 space-y-3 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-900 uppercase">2. PG Majemuk</span>
                <span className="text-[10px] bg-amber-400 text-slate-950 font-bold px-2 py-0.5 rounded-full border border-slate-900">
                  Multi Checkbox
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-500 mb-1">Jumlah</label>
                  <input
                    type="number"
                    min={0}
                    max={20}
                    value={questionConfigs.pg_kompleks.count}
                    onChange={(e) =>
                      setQuestionConfigs({
                        ...questionConfigs,
                        pg_kompleks: {
                          ...questionConfigs.pg_kompleks,
                          count: parseInt(e.target.value) || 0,
                        },
                      })
                    }
                    className="w-full bg-white border-2 border-slate-900 rounded-xl px-2 py-1.5 text-sm font-black text-center text-slate-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-500 mb-1">Bobot/Soal</label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={questionConfigs.pg_kompleks.weight}
                    onChange={(e) =>
                      setQuestionConfigs({
                        ...questionConfigs,
                        pg_kompleks: {
                          ...questionConfigs.pg_kompleks,
                          weight: parseInt(e.target.value) || 2,
                        },
                      })
                    }
                    className="w-full bg-white border-2 border-slate-900 rounded-xl px-2 py-1.5 text-sm font-black text-center text-emerald-700 focus:outline-none"
                  />
                </div>
              </div>
              <div className="text-[11px] font-bold text-slate-600 text-right">
                Subtotal: <strong className="text-slate-900">{questionConfigs.pg_kompleks.count * questionConfigs.pg_kompleks.weight} Poin</strong>
              </div>
            </div>

            {/* Isian Singkat */}
            <div className="bg-slate-50 border-2 border-slate-900 rounded-2xl p-4 space-y-3 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-900 uppercase">3. Isian Singkat</span>
                <span className="text-[10px] bg-slate-200 text-slate-800 font-bold px-2 py-0.5 rounded-full border border-slate-300">
                  Singkat
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-500 mb-1">Jumlah</label>
                  <input
                    type="number"
                    min={0}
                    max={20}
                    value={questionConfigs.isian.count}
                    onChange={(e) =>
                      setQuestionConfigs({
                        ...questionConfigs,
                        isian: { ...questionConfigs.isian, count: parseInt(e.target.value) || 0 },
                      })
                    }
                    className="w-full bg-white border-2 border-slate-900 rounded-xl px-2 py-1.5 text-sm font-black text-center text-slate-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-500 mb-1">Bobot/Soal</label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={questionConfigs.isian.weight}
                    onChange={(e) =>
                      setQuestionConfigs({
                        ...questionConfigs,
                        isian: { ...questionConfigs.isian, weight: parseInt(e.target.value) || 2 },
                      })
                    }
                    className="w-full bg-white border-2 border-slate-900 rounded-xl px-2 py-1.5 text-sm font-black text-center text-emerald-700 focus:outline-none"
                  />
                </div>
              </div>
              <div className="text-[11px] font-bold text-slate-600 text-right">
                Subtotal: <strong className="text-slate-900">{questionConfigs.isian.count * questionConfigs.isian.weight} Poin</strong>
              </div>
            </div>

            {/* Uraian / Essay */}
            <div className="bg-slate-50 border-2 border-slate-900 rounded-2xl p-4 space-y-3 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-900 uppercase">4. Uraian Essay</span>
                <span className="text-[10px] bg-emerald-400 text-slate-950 font-bold px-2 py-0.5 rounded-full border border-slate-900">
                  Rubrik Penilaian
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-500 mb-1">Jumlah</label>
                  <input
                    type="number"
                    min={0}
                    max={15}
                    value={questionConfigs.uraian.count}
                    onChange={(e) =>
                      setQuestionConfigs({
                        ...questionConfigs,
                        uraian: { ...questionConfigs.uraian, count: parseInt(e.target.value) || 0 },
                      })
                    }
                    className="w-full bg-white border-2 border-slate-900 rounded-xl px-2 py-1.5 text-sm font-black text-center text-slate-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-500 mb-1">Bobot/Soal</label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={questionConfigs.uraian.weight}
                    onChange={(e) =>
                      setQuestionConfigs({
                        ...questionConfigs,
                        uraian: { ...questionConfigs.uraian, weight: parseInt(e.target.value) || 5 },
                      })
                    }
                    className="w-full bg-white border-2 border-slate-900 rounded-xl px-2 py-1.5 text-sm font-black text-center text-emerald-700 focus:outline-none"
                  />
                </div>
              </div>
              <div className="text-[11px] font-bold text-slate-600 text-right">
                Subtotal: <strong className="text-slate-900">{questionConfigs.uraian.count * questionConfigs.uraian.weight} Poin</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Bento 4: Stimulus Literasi & Level Kognitif (2 columns layout) */}
        <div className="lg:col-span-6 bg-emerald-500 text-slate-950 border-2 border-slate-900 rounded-[2rem] p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-3">
          <div className="flex items-center space-x-2.5 pb-2 border-b-2 border-slate-900">
            <div className="w-8 h-8 bg-white text-slate-950 rounded-xl border-2 border-slate-900 flex items-center justify-center font-bold">
              <Layers className="w-4 h-4" />
            </div>
            <h2 className="text-base font-black uppercase tracking-wide">
              4. Stimulus Literasi & AKM SD
            </h2>
          </div>

          <label className="flex items-center space-x-3 cursor-pointer bg-emerald-400 p-3 rounded-xl border-2 border-slate-900">
            <input
              type="checkbox"
              checked={useLiteracyStimulus}
              onChange={(e) => setUseLiteracyStimulus(e.target.checked)}
              className="w-5 h-5 accent-slate-900 rounded border-2 border-slate-900"
            />
            <span className="text-xs font-black">
              Sertakan Bahan Bacaan Stimulus Literasi / Data Tabel
            </span>
          </label>
          <p className="text-[11px] font-medium leading-relaxed">
            Soal akan dilengkapi bahan narasi cerita, tabel data, atau teks bacaan sebagai acuan pengerjaan siswa.
          </p>

          {useLiteracyStimulus && (
            <div>
              <label className="block text-xs font-extrabold mb-1">Tema Stimulus Khusus (Opsional):</label>
              <input
                type="text"
                value={stimulusTopic}
                onChange={(e) => setStimulusTopic(e.target.value)}
                className="w-full bg-white border-2 border-slate-900 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none"
                placeholder="Contoh: Cerita fabel Kancil & Buaya / Tabel Sampah Desa"
              />
            </div>
          )}
        </div>

        {/* Bento 5: Level Kognitif Bloom (6 cols) */}
        <div className="lg:col-span-6 bg-slate-900 text-white border-2 border-slate-900 rounded-[2rem] p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-3">
          <div className="flex items-center justify-between pb-2 border-b-2 border-slate-800">
            <h2 className="text-base font-black uppercase tracking-wide text-amber-400">
              5. Bobot Level Kognitif
            </h2>
            <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full border border-slate-700">
              Bloom C1-C6
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-slate-800 p-2.5 rounded-xl border border-slate-700">
              <span className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">L1 (Pemahaman)</span>
              <input
                type="number"
                value={cognitiveDist.l1Percentage}
                onChange={(e) =>
                  setCognitiveDist({ ...cognitiveDist, l1Percentage: parseInt(e.target.value) || 0 })
                }
                className="w-full bg-slate-950 border border-slate-700 rounded-lg py-1 text-xs text-center text-white font-extrabold"
              />
              <span className="text-[10px] text-slate-400">%</span>
            </div>

            <div className="bg-slate-800 p-2.5 rounded-xl border border-slate-700">
              <span className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">L2 (Aplikasi)</span>
              <input
                type="number"
                value={cognitiveDist.l2Percentage}
                onChange={(e) =>
                  setCognitiveDist({ ...cognitiveDist, l2Percentage: parseInt(e.target.value) || 0 })
                }
                className="w-full bg-slate-950 border border-slate-700 rounded-lg py-1 text-xs text-center text-white font-extrabold"
              />
              <span className="text-[10px] text-slate-400">%</span>
            </div>

            <div className="bg-slate-800 p-2.5 rounded-xl border border-slate-700">
              <span className="block text-[10px] font-bold text-emerald-400 mb-1 uppercase">L3 (HOTS)</span>
              <input
                type="number"
                value={cognitiveDist.l3Percentage}
                onChange={(e) =>
                  setCognitiveDist({ ...cognitiveDist, l3Percentage: parseInt(e.target.value) || 0 })
                }
                className="w-full bg-slate-950 border border-slate-700 rounded-lg py-1 text-xs text-center text-emerald-400 font-extrabold"
              />
              <span className="text-[10px] text-slate-400">%</span>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-300 mb-1">
              Instruksi Tambahan AI (Opsional):
            </label>
            <input
              type="text"
              value={additionalInstructions}
              onChange={(e) => setAdditionalInstructions(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none"
              placeholder="Contoh: Gunakan cerita khas kearifan lokal..."
            />
          </div>
        </div>

        {/* Bento Action Button (Full Width - Large Orange Card) */}
        <div className="lg:col-span-12">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-5 px-8 bg-orange-400 hover:bg-orange-300 active:bg-orange-500 text-slate-950 font-black text-xl rounded-[2rem] border-2 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center space-x-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <div className="w-6 h-6 border-3 border-slate-950 border-t-transparent rounded-full animate-spin" />
                <span>MEMPROSES SOAL DENGAN AI GEMINI...</span>
              </>
            ) : (
              <>
                <div className="w-10 h-10 bg-white rounded-full border-2 border-slate-900 flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                  <Sparkles className="w-6 h-6 fill-amber-400 text-slate-950" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xl font-black uppercase tracking-wider leading-none">GENERATE SEKARANG</span>
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-widest mt-0.5">Soal, Kunci Jawaban, Rubrik & Kisi-Kisi Lengkap</span>
                </div>
              </>
            )}
          </button>
        </div>

      </div>

      <LogoUploadModal
        isOpen={isLogoModalOpen}
        onClose={() => setIsLogoModalOpen(false)}
        dinasLogoUrl={dinasLogoUrl}
        schoolLogoUrl={schoolLogoUrl}
        schoolName={schoolName}
        onSave={(dinas, school) => {
          setDinasLogoUrl(dinas);
          setSchoolLogoUrl(school);
        }}
      />
    </form>
  );
};
