import React, { useState } from 'react';
import { AssessmentData, QuestionItem } from '../types';
import {
  Printer,
  Edit3,
  RefreshCw,
  Sparkles,
  Type,
  CheckSquare,
  FileText,
  AlertCircle,
  HelpCircle,
  FileDown,
  Upload,
  Image as ImageIcon,
} from 'lucide-react';
import { LogoUploadModal } from './LogoUploadModal';

interface TestPaperViewProps {
  data: AssessmentData;
  onUpdateHeader?: (header: Partial<AssessmentData['header']>) => void;
  onUpdateQuestion: (questionId: string, updated: Partial<QuestionItem>) => void;
  onRegenerateQuestion: (question: QuestionItem) => Promise<void>;
  onPrint: () => void;
  onDownloadWord: () => void;
}

export const TestPaperView: React.FC<TestPaperViewProps> = ({
  data,
  onUpdateHeader,
  onUpdateQuestion,
  onRegenerateQuestion,
  onPrint,
  onDownloadWord,
}) => {
  const [largeFont, setLargeFont] = useState<boolean>(
    data.header.gradeLevel.includes('1') || data.header.gradeLevel.includes('2')
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [regeneratingId, setRegeneratingId] = useState<string | null>(null);
  const [isLogoModalOpen, setIsLogoModalOpen] = useState<boolean>(false);

  // Group questions by type
  const pgQuestions = data.questions.filter((q) => q.type === 'pg');
  const pgkQuestions = data.questions.filter((q) => q.type === 'pg_kompleks');
  const isianQuestions = data.questions.filter((q) => q.type === 'isian');
  const uraianQuestions = data.questions.filter((q) => q.type === 'uraian');

  const handleRegen = async (q: QuestionItem) => {
    setRegeneratingId(q.id);
    await onRegenerateQuestion(q);
    setRegeneratingId(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Toolbar Controls */}
      <div className="no-print bg-white border-2 border-slate-900 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsLogoModalOpen(true)}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-900 border-2 border-slate-900 rounded-xl text-xs font-black flex items-center space-x-1.5 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none transition"
            title="Unggah / Kelola Logo Dinas & Logo Sekolah untuk Kop Soal"
          >
            <ImageIcon className="w-4 h-4 text-indigo-600" />
            <span>Unggah Logo Kop</span>
          </button>

          <button
            onClick={() => setLargeFont(!largeFont)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition border-2 border-slate-900 ${
              largeFont
                ? 'bg-amber-400 text-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
            }`}
          >
            <Type className="w-4 h-4" />
            <span>Teks Besar (Fase A)</span>
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={onDownloadWord}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white border-2 border-slate-900 rounded-xl text-xs font-black flex items-center space-x-2 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none transition"
            title="Unduh Lembar Soal ke Format Microsoft Word (.doc)"
          >
            <FileDown className="w-4 h-4" />
            <span>Unduh Word (.doc)</span>
          </button>

          <button
            onClick={onPrint}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-2 border-slate-900 rounded-xl text-xs font-black flex items-center space-x-2 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none transition"
            title="Cetak Langsung atau Simpan ke PDF"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak / PDF Lembar Soal</span>
          </button>
        </div>
      </div>

      {/* Printable Test Paper Sheet */}
      <div
        className={`print-sheet bg-white text-slate-900 p-8 md:p-12 rounded-xl shadow-xl max-w-4xl mx-auto border border-slate-200 font-sans leading-relaxed ${
          largeFont ? 'text-base space-y-7' : 'text-sm space-y-6'
        }`}
      >
        {/* Formal Kop Soal Sekolah dengan Logo Dinas & Sekolah */}
        <div className="border-b-4 border-double border-slate-950 pb-4 mb-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            
            {/* Sisi Kiri: Logo Dinas Pendidikan */}
            <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 flex items-center justify-center relative group">
              {data.header.dinasLogoUrl ? (
                <div className="relative group/logo w-full h-full flex items-center justify-center">
                  <img
                    src={data.header.dinasLogoUrl}
                    alt="Logo Dinas"
                    className="max-h-full max-w-full object-contain cursor-pointer transition hover:scale-105"
                    onClick={() => setIsLogoModalOpen(true)}
                    title="Klik untuk mengubah Logo Dinas"
                  />
                  <button
                    type="button"
                    onClick={() => setIsLogoModalOpen(true)}
                    className="no-print absolute -bottom-2 -right-1 bg-slate-900 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow opacity-0 group-hover/logo:opacity-100 transition"
                  >
                    Ubah
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsLogoModalOpen(true)}
                  className="no-print w-16 h-16 md:w-20 md:h-20 border-2 border-dashed border-indigo-300 hover:border-indigo-600 rounded-xl bg-indigo-50/60 hover:bg-indigo-100/60 flex flex-col items-center justify-center text-indigo-600 transition p-1 cursor-pointer"
                  title="Klik untuk mengunggah Logo Dinas Pendidikan"
                >
                  <Upload className="w-4 h-4 mb-0.5" />
                  <span className="text-[9px] font-bold text-center leading-tight">+ Logo Dinas</span>
                </button>
              )}
            </div>

            {/* Sisi Tengah: Judul & Informasi Sekolah */}
            <div className="text-center space-y-1 flex-1">
              <h1 className="text-xs md:text-sm font-bold uppercase tracking-wide text-slate-950">
                PEMERINTAH KABUPATEN / KOTA DINAS PENDIDIKAN
              </h1>
              <h2 className="text-base md:text-xl font-black uppercase text-slate-950 tracking-wider">
                {data.header.schoolName || 'SD NEGERI NUSANTARA'}
              </h2>
              <p className="text-[11px] md:text-xs font-semibold uppercase text-slate-700">
                {data.header.assessmentType} SEMESTER {data.header.semester.toUpperCase()} TAHUN AJARAN {data.header.academicYear}
              </p>
            </div>

            {/* Sisi Kanan: Logo Sekolah */}
            <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 flex items-center justify-center relative group">
              {data.header.schoolLogoUrl ? (
                <div className="relative group/logo w-full h-full flex items-center justify-center">
                  <img
                    src={data.header.schoolLogoUrl}
                    alt="Logo Sekolah"
                    className="max-h-full max-w-full object-contain cursor-pointer transition hover:scale-105"
                    onClick={() => setIsLogoModalOpen(true)}
                    title="Klik untuk mengubah Logo Sekolah"
                  />
                  <button
                    type="button"
                    onClick={() => setIsLogoModalOpen(true)}
                    className="no-print absolute -bottom-2 -right-1 bg-slate-900 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow opacity-0 group-hover/logo:opacity-100 transition"
                  >
                    Ubah
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsLogoModalOpen(true)}
                  className="no-print w-16 h-16 md:w-20 md:h-20 border-2 border-dashed border-emerald-300 hover:border-emerald-600 rounded-xl bg-emerald-50/60 hover:bg-emerald-100/60 flex flex-col items-center justify-center text-emerald-600 transition p-1 cursor-pointer"
                  title="Klik untuk mengunggah Logo Sekolah"
                >
                  <Upload className="w-4 h-4 mb-0.5" />
                  <span className="text-[9px] font-bold text-center leading-tight">+ Logo Sekolah</span>
                </button>
              )}
            </div>

          </div>

          {/* Grid Informasi Matpel & Form Nama Siswa */}
          <div className="border border-slate-900 rounded-lg p-3 grid grid-cols-2 text-xs md:text-sm font-semibold gap-y-2 gap-x-4 bg-slate-50/50">
            <div>
              <span className="inline-block w-28">Mata Pelajaran</span>: {data.header.subject}
            </div>
            <div>
              <span className="inline-block w-28">Nama Siswa</span>: ...........................................
            </div>
            <div>
              <span className="inline-block w-28">Kelas / Fase</span>: {data.header.gradeLevel} ({data.header.phase})
            </div>
            <div>
              <span className="inline-block w-28">Nomor Absen</span>: ...........................................
            </div>
            <div>
              <span className="inline-block w-28">Waktu</span>: {data.header.durationMinutes} Menit
            </div>
            <div className="flex items-center space-x-4">
              <span>Nilai:</span>
              <div className="w-16 h-8 border border-slate-900 rounded bg-white flex items-center justify-center font-bold text-xs">
                / {data.header.totalMaxScore}
              </div>
              <span>Paraf Guru: .........</span>
            </div>
          </div>
        </div>

        {/* Petunjuk Umum */}
        <div className="bg-slate-100 p-3 rounded-lg border border-slate-300 text-xs text-slate-800 space-y-1">
          <span className="font-bold uppercase tracking-wider block text-slate-950">
            Petunjuk Umum Pengerjaan:
          </span>
          <ol className="list-decimal list-inside space-y-0.5">
            <li>Tuliskan nama dan nomor absenmu pada tempat yang tersedia di atas.</li>
            <li>Bacalah setiap soal dan bacaan stimulus dengan cermat dan teliti.</li>
            <li>Kerjakan soal yang kamu anggap paling mudah terlebih dahulu.</li>
            <li>Periksa kembali seluruh jawabanmu sebelum diserahkan kepada guru.</li>
          </ol>
        </div>

        {/* Render Stimulus Teks / Tabel jika ada */}
        {data.stimuli && data.stimuli.length > 0 && (
          <div className="space-y-4 my-6">
            {data.stimuli.map((stim) => (
              <div
                key={stim.id}
                className="bg-amber-50/60 border-2 border-amber-300/80 rounded-xl p-4 text-slate-900 space-y-2"
              >
                <div className="flex items-center space-x-2 border-b border-amber-200 pb-1.5">
                  <FileText className="w-4 h-4 text-amber-700" />
                  <h3 className="font-bold text-sm uppercase text-amber-900 tracking-wide">
                    {stim.title || 'BAHAN BACAAN STIMULUS'}
                  </h3>
                </div>
                <div className="text-xs md:text-sm whitespace-pre-wrap leading-relaxed font-serif text-slate-800">
                  {stim.content}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* BAGIAN I: PILIHAN GANDA (PG) */}
        {pgQuestions.length > 0 && (
          <div className="space-y-4">
            <div className="border-b-2 border-slate-900 pb-1 flex items-center justify-between">
              <h3 className="font-bold text-sm md:text-base uppercase tracking-wider text-slate-950">
                I. PILIHAN GANDA
              </h3>
              <span className="text-xs text-slate-600 font-medium">
                Pilihlah salah satu jawaban {data.header.gradeLevel.includes('1') || data.header.gradeLevel.includes('2') || data.header.gradeLevel.includes('3') ? 'A, B, atau C' : 'A, B, C, atau D'} yang paling tepat!
              </span>
            </div>

            <div className="space-y-5">
              {pgQuestions.map((q) => (
                <div key={q.id} className="relative group hover:bg-slate-50/80 p-2.5 rounded-lg transition">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-start space-x-2 font-medium text-slate-900 leading-relaxed">
                      <span className="font-bold shrink-0">{q.number}.</span>
                      <div>
                        {editingId === q.id ? (
                          <textarea
                            value={q.questionText}
                            onChange={(e) =>
                              onUpdateQuestion(q.id, { questionText: e.target.value })
                            }
                            className="w-full border border-emerald-500 rounded p-2 text-sm bg-white"
                            rows={3}
                          />
                        ) : (
                          <span>{q.questionText}</span>
                        )}
                      </div>
                    </div>

                    {/* Teacher Action Controls (No Print) */}
                    <div className="no-print flex items-center space-x-1 shrink-0 opacity-80 group-hover:opacity-100 transition">
                      <button
                        onClick={() => setEditingId(editingId === q.id ? null : q.id)}
                        className="p-1 hover:bg-slate-200 text-slate-700 rounded text-xs flex items-center gap-1"
                        title="Edit Teks Soal"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleRegen(q)}
                        disabled={regeneratingId === q.id}
                        className="p-1 hover:bg-emerald-100 text-emerald-700 rounded text-xs flex items-center gap-1"
                        title="Ganti Soal Lain dengan AI"
                      >
                        <RefreshCw
                          className={`w-3.5 h-3.5 ${regeneratingId === q.id ? 'animate-spin' : ''}`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Options Grid */}
                  {q.options && q.options.length > 0 && (
                    <div className="pl-6 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs md:text-sm text-slate-800">
                      {q.options.map((opt, oIdx) => (
                        <div key={oIdx} className="flex items-start space-x-2">
                          <span className="font-semibold">{opt}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BAGIAN II: PILIHAN GANDA KOMPLEKS / MAJEMUK (PGK) */}
        {pgkQuestions.length > 0 && (
          <div className="space-y-4 pt-4 border-t border-slate-300">
            <div className="border-b-2 border-slate-900 pb-1">
              <h3 className="font-bold text-sm md:text-base uppercase tracking-wider text-slate-950">
                II. PILIHAN GANDA KOMPLEKS (PG MAJEMUK)
              </h3>
              <p className="text-xs text-amber-800 font-semibold italic bg-amber-100/60 p-1.5 rounded border border-amber-200 mt-1">
                *Petunjuk: Pilihlah lebih dari satu jawaban yang benar dengan memberikan tanda centang (✓) pada kotak di sebelah kiri jawaban!
              </p>
            </div>

            <div className="space-y-5">
              {pgkQuestions.map((q) => (
                <div key={q.id} className="relative group hover:bg-slate-50/80 p-2.5 rounded-lg transition">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-start space-x-2 font-medium text-slate-900 leading-relaxed">
                      <span className="font-bold shrink-0">{q.number}.</span>
                      <div>
                        {editingId === q.id ? (
                          <textarea
                            value={q.questionText}
                            onChange={(e) =>
                              onUpdateQuestion(q.id, { questionText: e.target.value })
                            }
                            className="w-full border border-emerald-500 rounded p-2 text-sm bg-white"
                            rows={3}
                          />
                        ) : (
                          <span>{q.questionText}</span>
                        )}
                      </div>
                    </div>

                    <div className="no-print flex items-center space-x-1 shrink-0">
                      <button
                        onClick={() => handleRegen(q)}
                        disabled={regeneratingId === q.id}
                        className="p-1 hover:bg-emerald-100 text-emerald-700 rounded text-xs"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${regeneratingId === q.id ? 'animate-spin' : ''}`} />
                      </button>
                    </div>
                  </div>

                  {q.options && q.options.length > 0 && (
                    <div className="pl-6 space-y-1.5 text-xs md:text-sm text-slate-800">
                      {q.options.map((opt, oIdx) => (
                        <div key={oIdx} className="flex items-start space-x-2">
                          <span className="inline-block w-4 h-4 border-2 border-slate-800 rounded text-center leading-none mt-0.5 shrink-0 font-bold text-slate-950">
                            
                          </span>
                          <span>{opt}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BAGIAN III: ISIAN SINGKAT */}
        {isianQuestions.length > 0 && (
          <div className="space-y-4 pt-4 border-t border-slate-300">
            <div className="border-b-2 border-slate-900 pb-1">
              <h3 className="font-bold text-sm md:text-base uppercase tracking-wider text-slate-950">
                III. ISIAN SINGKAT
              </h3>
              <span className="text-xs text-slate-600 font-medium">
                Isilah titik-titik di bawah ini dengan jawaban yang singkat dan tepat!
              </span>
            </div>

            <div className="space-y-4">
              {isianQuestions.map((q) => (
                <div key={q.id} className="group hover:bg-slate-50/80 p-2 rounded-lg transition">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start space-x-2 font-medium text-slate-900 leading-relaxed w-full">
                      <span className="font-bold shrink-0">{q.number}.</span>
                      <div className="w-full">
                        <span>{q.questionText}</span>
                        <div className="mt-2 text-slate-400 font-mono tracking-widest text-xs">
                          Jawaban: ................................................................................................
                        </div>
                      </div>
                    </div>

                    <div className="no-print flex items-center space-x-1 shrink-0">
                      <button
                        onClick={() => handleRegen(q)}
                        disabled={regeneratingId === q.id}
                        className="p-1 hover:bg-emerald-100 text-emerald-700 rounded text-xs"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${regeneratingId === q.id ? 'animate-spin' : ''}`} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BAGIAN IV: URAIAN / ESSAY */}
        {uraianQuestions.length > 0 && (
          <div className="space-y-4 pt-4 border-t border-slate-300">
            <div className="border-b-2 border-slate-900 pb-1">
              <h3 className="font-bold text-sm md:text-base uppercase tracking-wider text-slate-950">
                IV. URAIAN / ESSAY
              </h3>
              <span className="text-xs text-slate-600 font-medium">
                Jawablah pertanyaan-pertanyaan berikut secara lengkap, runtut, dan jelas!
              </span>
            </div>

            <div className="space-y-6">
              {uraianQuestions.map((q) => (
                <div key={q.id} className="group hover:bg-slate-50/80 p-2.5 rounded-lg transition space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start space-x-2 font-medium text-slate-900 leading-relaxed">
                      <span className="font-bold shrink-0">{q.number}.</span>
                      <div>
                        <span>{q.questionText}</span>
                      </div>
                    </div>

                    <div className="no-print flex items-center space-x-1 shrink-0">
                      <button
                        onClick={() => handleRegen(q)}
                        disabled={regeneratingId === q.id}
                        className="p-1 hover:bg-emerald-100 text-emerald-700 rounded text-xs"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${regeneratingId === q.id ? 'animate-spin' : ''}`} />
                      </button>
                    </div>
                  </div>

                  {/* Answer Lines Box */}
                  <div className="pl-6 space-y-2">
                    <div className="border-b border-dashed border-slate-400 h-6"></div>
                    <div className="border-b border-dashed border-slate-400 h-6"></div>
                    <div className="border-b border-dashed border-slate-400 h-6"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <LogoUploadModal
        isOpen={isLogoModalOpen}
        onClose={() => setIsLogoModalOpen(false)}
        dinasLogoUrl={data.header.dinasLogoUrl}
        schoolLogoUrl={data.header.schoolLogoUrl}
        schoolName={data.header.schoolName}
        onSave={(dinas, school) => {
          if (onUpdateHeader) {
            onUpdateHeader({
              dinasLogoUrl: dinas,
              schoolLogoUrl: school,
            });
          }
        }}
      />
    </div>
  );
};
