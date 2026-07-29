import React, { useState } from 'react';
import { AssessmentData } from '../types';
import {
  BookOpen,
  Trash2,
  ExternalLink,
  Calendar,
  GraduationCap,
  Sparkles,
  Search,
} from 'lucide-react';

interface SavedAssessmentsViewProps {
  savedList: AssessmentData[];
  onLoadAssessment: (assessment: AssessmentData) => void;
  onDeleteAssessment: (id: string) => void;
  onCreateNew: () => void;
}

export const SavedAssessmentsView: React.FC<SavedAssessmentsViewProps> = ({
  savedList,
  onLoadAssessment,
  onDeleteAssessment,
  onCreateNew,
}) => {
  const [search, setSearch] = useState('');

  const filtered = savedList.filter(
    (item) =>
      item.header.subject.toLowerCase().includes(search.toLowerCase()) ||
      item.header.schoolName.toLowerCase().includes(search.toLowerCase()) ||
      item.header.gradeLevel.toLowerCase().includes(search.toLowerCase()) ||
      item.header.assessmentType.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="bg-white border-2 border-slate-900 p-5 rounded-[2rem] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 text-white p-2.5 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-black text-slate-900 uppercase">
              Bank Soal & Arsip Asesmen Tersimpan ({savedList.length})
            </h2>
            <p className="text-xs font-bold text-slate-600">
              Semua paket soal yang pernah dibuat tersimpan otomatis di memori browser Anda
            </p>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-900 absolute left-3 top-3 font-bold" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari matpel / kelas..."
            className="w-full bg-white border-2 border-slate-900 rounded-xl pl-9 pr-3 py-2 text-xs font-bold text-slate-900 focus:outline-none shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
          />
        </div>
      </div>

      {/* Grid of Saved Items */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white border-2 border-slate-900 rounded-[2rem] p-5 space-y-4 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black px-3 py-1 rounded-full bg-indigo-100 text-indigo-950 border-2 border-slate-900 uppercase tracking-wider">
                    {item.header.gradeLevel} ({item.header.phase})
                  </span>
                  <span className="text-xs text-slate-600 flex items-center gap-1 font-extrabold">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(item.createdAt).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>

                <h3 className="text-base font-black text-slate-900 leading-tight">
                  {item.header.assessmentType} - {item.header.subject}
                </h3>
                <p className="text-xs font-bold text-slate-600">
                  {item.header.schoolName} | Semester {item.header.semester} TA {item.header.academicYear}
                </p>

                <div className="flex items-center space-x-2 text-xs text-slate-900 font-extrabold pt-1">
                  <span className="bg-amber-100 px-3 py-1 rounded-xl border-2 border-slate-900">
                    {item.questions.length} Soal Total
                  </span>
                  <span className="bg-emerald-100 px-3 py-1 rounded-xl border-2 border-slate-900">
                    Max Skor: {item.header.totalMaxScore} Poin
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t-2 border-slate-900 flex items-center justify-between">
                <button
                  onClick={() => onDeleteAssessment(item.id)}
                  className="px-3 py-1.5 text-xs text-rose-700 hover:text-rose-900 bg-rose-100 border-2 border-slate-900 rounded-xl font-black transition flex items-center gap-1 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Hapus</span>
                </button>

                <button
                  onClick={() => onLoadAssessment(item)}
                  className="px-4 py-2 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black rounded-xl text-xs flex items-center gap-1.5 border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none transition"
                >
                  <span>Buka Asesmen</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white border-2 border-slate-900 rounded-[2rem] p-12 text-center space-y-4 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
          <div className="w-14 h-14 bg-amber-100 text-slate-900 rounded-2xl border-2 border-slate-900 flex items-center justify-center mx-auto shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
            <BookOpen className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-base font-black text-slate-900 uppercase">Belum Ada Soal Tersimpan</h3>
            <p className="text-xs font-bold text-slate-600 mt-1">
              Soal yang Anda buat menggunakan AI akan otomatis tersimpan di sini.
            </p>
          </div>
          <button
            onClick={onCreateNew}
            className="px-6 py-3 bg-orange-400 hover:bg-orange-300 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none transition inline-flex items-center space-x-2"
          >
            <Sparkles className="w-4 h-4 fill-slate-950" />
            <span>Buat Asesmen Baru Sekarang</span>
          </button>
        </div>
      )}
    </div>
  );
};
