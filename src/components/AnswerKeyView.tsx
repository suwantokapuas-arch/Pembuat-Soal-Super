import React from 'react';
import { AssessmentData } from '../types';
import { Printer, KeyRound, CheckCircle, Calculator, Award, FileDown } from 'lucide-react';

interface AnswerKeyViewProps {
  data: AssessmentData;
  onPrint: () => void;
  onDownloadWord: () => void;
}

export const AnswerKeyView: React.FC<AnswerKeyViewProps> = ({ data, onPrint, onDownloadWord }) => {
  return (
    <div className="space-y-6">
      {/* Top Action Toolbar */}
      <div className="no-print bg-white border-2 border-slate-900 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-emerald-400 text-slate-950 rounded-xl border-2 border-slate-900 flex items-center justify-center font-bold">
            <KeyRound className="w-4 h-4" />
          </div>
          <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-tight">
            Kunci Jawaban, Pembahasan, & Pedoman Penskoran
          </h2>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={onDownloadWord}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white border-2 border-slate-900 rounded-xl text-xs font-black flex items-center space-x-2 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none transition"
            title="Unduh Kunci & Rubrik ke Format Word (.doc)"
          >
            <FileDown className="w-4 h-4" />
            <span>Unduh Word (.doc)</span>
          </button>

          <button
            onClick={onPrint}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-2 border-slate-900 rounded-xl text-xs font-black flex items-center space-x-2 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none transition"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak / PDF Kunci & Rubrik</span>
          </button>
        </div>
      </div>

      {/* Main Content Sheet */}
      <div className="print-sheet bg-white text-slate-900 p-8 md:p-12 rounded-xl shadow-xl max-w-4xl mx-auto border border-slate-200 font-sans space-y-6 text-sm">
        {/* Header Title with Logos */}
        <div className="border-b-2 border-slate-900 pb-3">
          <div className="flex items-center justify-between gap-4">
            {data.header.dinasLogoUrl ? (
              <div className="w-14 h-14 flex-shrink-0 flex items-center justify-center">
                <img src={data.header.dinasLogoUrl} alt="Logo Dinas" className="max-h-full max-w-full object-contain" />
              </div>
            ) : (
              <div className="w-14" />
            )}

            <div className="text-center space-y-1 flex-1">
              <h1 className="text-base md:text-lg font-bold uppercase tracking-wide text-slate-950">
                KUNCI JAWABAN & PEDOMAN PENSKORAN
              </h1>
              <h2 className="text-xs md:text-sm font-semibold uppercase text-slate-700">
                {data.header.assessmentType} - {data.header.subject} {data.header.gradeLevel} ({data.header.phase})
              </h2>
              <p className="text-xs text-slate-600 font-medium">
                {data.header.schoolName} | Semester {data.header.semester} TA {data.header.academicYear}
              </p>
            </div>

            {data.header.schoolLogoUrl ? (
              <div className="w-14 h-14 flex-shrink-0 flex items-center justify-center">
                <img src={data.header.schoolLogoUrl} alt="Logo Sekolah" className="max-h-full max-w-full object-contain" />
              </div>
            ) : (
              <div className="w-14" />
            )}
          </div>
        </div>

        {/* Tabel Kunci Jawaban Lengkap */}
        <div className="space-y-3">
          <h3 className="font-bold text-sm uppercase tracking-wider text-slate-950 flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            I. Kunci Jawaban & Pembahasan Per Soal
          </h3>

          <div className="overflow-x-auto border border-slate-300 rounded-lg">
            <table className="w-full text-left text-xs md:text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-300 text-slate-900 font-bold uppercase">
                  <th className="py-2.5 px-3 border-r border-slate-300 w-12 text-center">No</th>
                  <th className="py-2.5 px-3 border-r border-slate-300 w-28">Bentuk Soal</th>
                  <th className="py-2.5 px-3 border-r border-slate-300 w-48">Kunci Jawaban</th>
                  <th className="py-2.5 px-3 border-r border-slate-300 w-16 text-center">Bobot</th>
                  <th className="py-2.5 px-3">Pembahasan / Catatan Penilaian</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {data.questions.map((q) => (
                  <tr key={q.id} className="hover:bg-slate-50">
                    <td className="py-2 px-3 border-r border-slate-300 text-center font-bold">
                      {q.number}
                    </td>
                    <td className="py-2 px-3 border-r border-slate-300 uppercase text-[11px] font-semibold text-slate-700">
                      {q.type === 'pg'
                        ? 'Pilihan Ganda'
                        : q.type === 'pg_kompleks'
                        ? 'PG Majemuk'
                        : q.type === 'isian'
                        ? 'Isian Singkat'
                        : 'Uraian'}
                    </td>
                    <td className="py-2 px-3 border-r border-slate-300 font-bold text-emerald-800">
                      {q.correctAnswers && q.correctAnswers.length > 0
                        ? q.correctAnswers.join(', ')
                        : '-'}
                    </td>
                    <td className="py-2 px-3 border-r border-slate-300 text-center font-bold text-slate-900">
                      {q.weight}
                    </td>
                    <td className="py-2 px-3 text-slate-700 text-xs leading-relaxed">
                      {q.explanation || 'Sesuai dengan pembahasan materi.'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Rubrik Penilaian Soal Uraian */}
        {data.questions.some((q) => q.type === 'uraian') && (
          <div className="space-y-3 pt-4 border-t border-slate-300">
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-950 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-emerald-600" />
              II. Rubrik Penilaian Soal Uraian
            </h3>

            <div className="space-y-3 text-xs md:text-sm">
              {data.questions
                .filter((q) => q.type === 'uraian')
                .map((q) => (
                  <div
                    key={q.id}
                    className="bg-slate-50 border border-slate-300 rounded-lg p-3 space-y-1.5"
                  >
                    <div className="flex items-center justify-between font-bold text-slate-900">
                      <span>Soal Uraian Nomor {q.number}</span>
                      <span className="text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded text-xs">
                        Bobot Maksimal: {q.weight} Poin
                      </span>
                    </div>
                    <p className="text-slate-800 italic">"{q.questionText}"</p>
                    <div className="bg-white p-2.5 border border-slate-200 rounded text-slate-700 leading-relaxed font-mono text-xs">
                      <strong>Pedoman Penskoran:</strong>
                      <br />
                      {q.rubric ||
                        `- Skor ${q.weight}: Peserta didik dapat menjawab pertanyaan secara lengkap, benar, dan runtut.
- Skor ${Math.ceil(q.weight / 2)}: Peserta didik dapat menjawab sebagian pertanyaan dengan benar.
- Skor 1: Peserta didik mencoba menjawab tetapi kurang tepat.
- Skor 0: Tidak menjawab sama sekali.`}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Rumus Konversi Nilai Akhir */}
        <div className="bg-emerald-50 border-2 border-emerald-300 rounded-xl p-4 space-y-2 text-slate-900">
          <h3 className="font-bold text-sm uppercase tracking-wider text-emerald-950 flex items-center gap-1.5">
            <Calculator className="w-4 h-4 text-emerald-700" />
            III. Rumus Konversi Nilai Akhir Asesmen
          </h3>
          <div className="text-xs md:text-sm font-medium leading-relaxed">
            <p className="mb-2">
              Perhitungan Nilai Akhir (Skala 0 - 100) ditentukan menggunakan rumus standar Kurikulum Merdeka:
            </p>
            <div className="bg-white border border-emerald-300 rounded-lg p-3 font-mono font-bold text-center text-emerald-900 text-sm md:text-base">
              {data.scoringFormula ||
                `Nilai Akhir = (Total Skor Perolehan Siswa / ${data.header.totalMaxScore}) × 100`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
