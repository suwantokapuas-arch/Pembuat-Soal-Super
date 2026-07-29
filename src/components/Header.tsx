import React from 'react';
import {
  FileText,
  KeyRound,
  Grid3X3,
  BookOpen,
  Printer,
  Copy,
  Sparkles,
  Award,
  FileDown,
} from 'lucide-react';

interface HeaderProps {
  activeTab: 'generator' | 'paper' | 'answerKey' | 'kisiKisi' | 'practice' | 'saved';
  setActiveTab: (tab: 'generator' | 'paper' | 'answerKey' | 'kisiKisi' | 'practice' | 'saved') => void;
  hasData: boolean;
  onPrint: () => void;
  onCopyText: () => void;
  onDownloadWord: (section?: 'paper' | 'answerKey' | 'kisiKisi' | 'all') => void;
  savedCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  hasData,
  onPrint,
  onCopyText,
  onDownloadWord,
  savedCount,
}) => {
  return (
    <header className="no-print bg-white border-b-2 border-slate-900 sticky top-0 z-50 shadow-[0_4px_0_0_rgba(15,23,42,0.1)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Logo & Profile Badge */}
          <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-start">
            <div
              className="flex items-center space-x-3 cursor-pointer group"
              onClick={() => setActiveTab('generator')}
            >
              <div className="bg-indigo-600 text-white p-2.5 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform">
                <Sparkles className="w-5 h-5 fill-white" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="font-extrabold text-xl tracking-tight text-indigo-950">
                    Asesmen Pintar <span className="text-indigo-600">SD</span>
                  </h1>
                  <span className="bg-amber-400 text-slate-950 text-[10px] font-black uppercase px-2 py-0.5 rounded-full border border-slate-900 shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]">
                    Kurikulum Merdeka
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium">Generator Soal & Dashboard Guru Kelas SD</p>
              </div>
            </div>

            {/* Teacher Badge Info */}
            <div className="hidden lg:flex items-center gap-2.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
              <div className="w-7 h-7 bg-indigo-100 border border-indigo-300 rounded-lg flex items-center justify-center text-indigo-800 font-bold text-xs italic">
                GA
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-bold text-slate-800">Guru Kelas SD</span>
                <span className="text-[10px] text-slate-400">Kelas 1 - 6 (Fase A-C)</span>
              </div>
            </div>

            {/* Mobile quick actions */}
            {hasData && (
              <div className="flex items-center space-x-1 md:hidden">
                <button
                  onClick={onPrint}
                  className="p-2 bg-emerald-500 text-slate-950 rounded-xl border-2 border-slate-900 text-xs flex items-center gap-1 font-bold shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none transition"
                  title="Cetak/PDF"
                >
                  <Printer className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Navigation Bento Pills */}
          <nav className="flex items-center space-x-1.5 overflow-x-auto max-w-full pb-1 md:pb-0 scrollbar-none">
            <button
              onClick={() => setActiveTab('generator')}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold transition whitespace-nowrap border-2 border-slate-900 ${
                activeTab === 'generator'
                  ? 'bg-amber-400 text-slate-950 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-transparent'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>1. Buat Soal AI</span>
            </button>

            <button
              onClick={() => setActiveTab('paper')}
              disabled={!hasData}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold transition whitespace-nowrap border-2 border-slate-900 ${
                !hasData
                  ? 'opacity-40 cursor-not-allowed text-slate-400 bg-slate-100 border-transparent'
                  : activeTab === 'paper'
                  ? 'bg-indigo-600 text-white shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-transparent'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Lembar Soal Siswa</span>
            </button>

            <button
              onClick={() => setActiveTab('answerKey')}
              disabled={!hasData}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold transition whitespace-nowrap border-2 border-slate-900 ${
                !hasData
                  ? 'opacity-40 cursor-not-allowed text-slate-400 bg-slate-100 border-transparent'
                  : activeTab === 'answerKey'
                  ? 'bg-emerald-500 text-slate-950 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-transparent'
              }`}
            >
              <KeyRound className="w-4 h-4" />
              <span>Kunci & Rubrik</span>
            </button>

            <button
              onClick={() => setActiveTab('kisiKisi')}
              disabled={!hasData}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold transition whitespace-nowrap border-2 border-slate-900 ${
                !hasData
                  ? 'opacity-40 cursor-not-allowed text-slate-400 bg-slate-100 border-transparent'
                  : activeTab === 'kisiKisi'
                  ? 'bg-orange-400 text-slate-950 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-transparent'
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
              <span>Kisi-Kisi</span>
            </button>

            <button
              onClick={() => setActiveTab('practice')}
              disabled={!hasData}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold transition whitespace-nowrap border-2 border-slate-900 ${
                !hasData
                  ? 'opacity-40 cursor-not-allowed text-slate-400 bg-slate-100 border-transparent'
                  : activeTab === 'practice'
                  ? 'bg-indigo-900 text-white shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-transparent'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Simulasi Interaktif</span>
            </button>

            <button
              onClick={() => setActiveTab('saved')}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold transition whitespace-nowrap border-2 border-slate-900 ${
                activeTab === 'saved'
                  ? 'bg-amber-400 text-slate-950 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-transparent'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Arsip Soal ({savedCount})</span>
            </button>
          </nav>

          {/* Desktop Right Action Buttons */}
          {hasData && (
            <div className="hidden md:flex items-center space-x-2">
              <button
                onClick={() => {
                  const targetSection =
                    activeTab === 'paper' || activeTab === 'answerKey' || activeTab === 'kisiKisi'
                      ? activeTab
                      : 'paper';
                  onDownloadWord(targetSection);
                }}
                className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white border-2 border-slate-900 rounded-xl text-xs flex items-center gap-1.5 font-extrabold shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none transition"
                title="Unduh Berkas Microsoft Word (.doc)"
              >
                <FileDown className="w-4 h-4" />
                <span>Unduh Word (.doc)</span>
              </button>

              <button
                onClick={onPrint}
                className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-2 border-slate-900 rounded-xl text-xs flex items-center gap-1.5 font-extrabold shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none transition"
                title="Cetak Cetakan Resmi atau Simpan ke PDF"
              >
                <Printer className="w-4 h-4" />
                <span>Cetak / PDF</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
