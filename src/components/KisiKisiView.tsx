import React from 'react';
import { AssessmentData } from '../types';
import { Printer, Grid3X3, Copy, FileDown } from 'lucide-react';

interface KisiKisiViewProps {
  data: AssessmentData;
  onPrint: () => void;
  onCopyText: () => void;
  onDownloadWord: () => void;
}

export const KisiKisiView: React.FC<KisiKisiViewProps> = ({
  data,
  onPrint,
  onCopyText,
  onDownloadWord,
}) => {
  return (
    <div className="space-y-6">
      {/* Action Bar */}
      <div className="no-print bg-white border-2 border-slate-900 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-orange-400 text-slate-950 rounded-xl border-2 border-slate-900 flex items-center justify-center font-bold">
            <Grid3X3 className="w-4 h-4" />
          </div>
          <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-tight">
            Tabel Kisi-Kisi Penulisan Soal Kurikulum Merdeka
          </h2>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={onDownloadWord}
            className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white border-2 border-slate-900 rounded-xl text-xs font-black flex items-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none transition"
            title="Unduh Tabel Kisi-Kisi ke Format Word (.doc)"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Unduh Word (.doc)</span>
          </button>

          <button
            onClick={onCopyText}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 border-2 border-slate-900 rounded-xl text-xs font-bold flex items-center gap-1.5 transition shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Salin Teks</span>
          </button>

          <button
            onClick={onPrint}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-2 border-slate-900 rounded-xl text-xs font-black flex items-center space-x-2 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none transition"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak / PDF Kisi-Kisi</span>
          </button>
        </div>
      </div>

      {/* Main Matrix Sheet */}
      <div className="print-sheet bg-white text-slate-900 p-8 md:p-12 rounded-xl shadow-xl max-w-5xl mx-auto border border-slate-200 font-sans space-y-6 text-sm">
        {/* Header Title with Logos */}
        <div className="border-b-2 border-slate-900 pb-3">
          <div className="flex items-center justify-between gap-4 mb-2">
            {data.header.dinasLogoUrl ? (
              <div className="w-14 h-14 flex-shrink-0 flex items-center justify-center">
                <img src={data.header.dinasLogoUrl} alt="Logo Dinas" className="max-h-full max-w-full object-contain" />
              </div>
            ) : (
              <div className="w-14" />
            )}

            <div className="text-center space-y-1 flex-1">
              <h1 className="text-base md:text-lg font-bold uppercase tracking-wide text-slate-950">
                KISI-KISI PENULISAN SOAL ASESMEN
              </h1>
              <h2 className="text-xs md:text-sm font-semibold uppercase text-slate-700">
                KURIKULUM MERDEKA SD - {data.header.schoolName.toUpperCase()}
              </h2>
            </div>

            {data.header.schoolLogoUrl ? (
              <div className="w-14 h-14 flex-shrink-0 flex items-center justify-center">
                <img src={data.header.schoolLogoUrl} alt="Logo Sekolah" className="max-h-full max-w-full object-contain" />
              </div>
            ) : (
              <div className="w-14" />
            )}
          </div>

          <div className="grid grid-cols-2 text-xs text-slate-800 pt-1 font-medium">
            <div className="text-left">
              <span>Mata Pelajaran: {data.header.subject}</span> | <span>Kelas/Fase: {data.header.gradeLevel} ({data.header.phase})</span>
            </div>
            <div className="text-right">
              <span>Semester: {data.header.semester}</span> | <span>Tahun Ajaran: {data.header.academicYear}</span>
            </div>
          </div>
        </div>

        {/* Matrix Table */}
        <div className="overflow-x-auto border border-slate-300 rounded-lg">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-300 text-slate-950 font-bold uppercase text-center">
                <th className="py-2.5 px-2 border-r border-slate-300 w-8">No</th>
                <th className="py-2.5 px-3 border-r border-slate-300 w-32">Elemen / Topik</th>
                <th className="py-2.5 px-3 border-r border-slate-300 w-48">Tujuan Pembelajaran (TP)</th>
                <th className="py-2.5 px-3 border-r border-slate-300">Indikator Soal</th>
                <th className="py-2.5 px-2 border-r border-slate-300 w-16">Level</th>
                <th className="py-2.5 px-2 border-r border-slate-300 w-24">Bentuk</th>
                <th className="py-2.5 px-2 border-r border-slate-300 w-12">No. Soal</th>
                <th className="py-2.5 px-2 w-12">Bobot</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {data.kisiKisi && data.kisiKisi.length > 0 ? (
                data.kisiKisi.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="py-2 px-2 border-r border-slate-300 text-center font-bold">
                      {item.no || idx + 1}
                    </td>
                    <td className="py-2 px-3 border-r border-slate-300 font-semibold text-slate-800">
                      {item.elemen || data.header.subject}
                    </td>
                    <td className="py-2 px-3 border-r border-slate-300 text-slate-700 leading-relaxed">
                      {item.tujuanPembelajaran || data.request.learningObjectives}
                    </td>
                    <td className="py-2 px-3 border-r border-slate-300 text-slate-800 leading-relaxed">
                      {item.indikatorSoal || 'Disajikan stimulus, siswa dapat menganalisis jawaban yang tepat.'}
                    </td>
                    <td className="py-2 px-2 border-r border-slate-300 text-center font-bold text-emerald-800">
                      {item.levelKognitif || 'L2'}
                    </td>
                    <td className="py-2 px-2 border-r border-slate-300 text-center uppercase font-medium text-[10px] text-slate-700">
                      {item.bentukSoal}
                    </td>
                    <td className="py-2 px-2 border-r border-slate-300 text-center font-bold">
                      {item.nomorSoal}
                    </td>
                    <td className="py-2 px-2 text-center font-bold text-slate-900">
                      {item.bobot}
                    </td>
                  </tr>
                ))
              ) : (
                data.questions.map((q, idx) => (
                  <tr key={q.id} className="hover:bg-slate-50">
                    <td className="py-2 px-2 border-r border-slate-300 text-center font-bold">
                      {idx + 1}
                    </td>
                    <td className="py-2 px-3 border-r border-slate-300 font-semibold text-slate-800">
                      {data.header.subject}
                    </td>
                    <td className="py-2 px-3 border-r border-slate-300 text-slate-700 leading-relaxed">
                      {q.learningObjective || data.request.learningObjectives}
                    </td>
                    <td className="py-2 px-3 border-r border-slate-300 text-slate-800 leading-relaxed">
                      Disajikan soal {q.type}, siswa dapat menentukan jawaban dengan tepat.
                    </td>
                    <td className="py-2 px-2 border-r border-slate-300 text-center font-bold text-emerald-800">
                      {q.cognitiveLevel || 'L2'}
                    </td>
                    <td className="py-2 px-2 border-r border-slate-300 text-center uppercase font-medium text-[10px] text-slate-700">
                      {q.type}
                    </td>
                    <td className="py-2 px-2 border-r border-slate-300 text-center font-bold">
                      {q.number}
                    </td>
                    <td className="py-2 px-2 text-center font-bold text-slate-900">
                      {q.weight}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Validation Footer */}
        <div className="pt-8 grid grid-cols-2 text-center text-xs text-slate-800 font-medium">
          <div>
            <span>Mengetahui,</span>
            <br />
            <span>Kepala Sekolah {data.header.schoolName}</span>
            <div className="h-16"></div>
            <span className="font-bold underline">...................................................</span>
            <br />
            <span>NIP. ..............................................</span>
          </div>
          <div>
            <span>Guru Kelas {data.header.gradeLevel}</span>
            <br />
            <span>Penyusun Asesmen</span>
            <div className="h-16"></div>
            <span className="font-bold underline">...................................................</span>
            <br />
            <span>NIP. ..............................................</span>
          </div>
        </div>
      </div>
    </div>
  );
};
