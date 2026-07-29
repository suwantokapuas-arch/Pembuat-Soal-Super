import React, { useState } from 'react';
import { AssessmentData, QuestionItem } from '../types';
import {
  Award,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Sparkles,
  HelpCircle,
  FileText,
  BookOpen,
  Type,
  Check,
} from 'lucide-react';

interface StudentPracticeViewProps {
  data: AssessmentData;
}

export const StudentPracticeView: React.FC<StudentPracticeViewProps> = ({ data }) => {
  // Store user answers: questionId -> array of selected options or text string
  const [userAnswers, setUserAnswers] = useState<Record<string, string[]>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [largeLiteracyText, setLargeLiteracyText] = useState<boolean>(true);

  const handleOptionSelect = (qId: string, option: string, isMulti: boolean) => {
    if (isSubmitted) return;

    setUserAnswers((prev) => {
      const current = prev[qId] || [];
      if (isMulti) {
        // Toggle selection for multi-select PGK
        if (current.includes(option)) {
          return { ...prev, [qId]: current.filter((o) => o !== option) };
        } else {
          return { ...prev, [qId]: [...current, option] };
        }
      } else {
        // Single option for PG
        return { ...prev, [qId]: [option] };
      }
    });
  };

  const handleTextChange = (qId: string, val: string) => {
    if (isSubmitted) return;
    setUserAnswers((prev) => ({ ...prev, [qId]: [val] }));
  };

  const handleReset = () => {
    setUserAnswers({});
    setIsSubmitted(false);
  };

  // Calculate total score based on weights
  let earnedScore = 0;
  const totalScore = data.header.totalMaxScore || 100;

  data.questions.forEach((q) => {
    const userAns = userAnswers[q.id] || [];
    if (q.type === 'pg') {
      const correctOpt = q.correctAnswers[0]?.trim().toLowerCase();
      const userOpt = userAns[0]?.trim().toLowerCase();
      if (userOpt && correctOpt && userOpt.startsWith(correctOpt.charAt(0))) {
        earnedScore += q.weight;
      }
    } else if (q.type === 'pg_kompleks') {
      // Check if user selected all correct options
      const correctOpts = q.correctAnswers.map((a) => a.trim().toLowerCase().charAt(0));
      const userOpts = userAns.map((a) => a.trim().toLowerCase().charAt(0));
      const isMatch =
        correctOpts.length === userOpts.length &&
        correctOpts.every((opt) => userOpts.includes(opt));
      if (isMatch) {
        earnedScore += q.weight;
      }
    } else if (q.type === 'isian') {
      const key = q.correctAnswers[0]?.trim().toLowerCase();
      const userTxt = userAns[0]?.trim().toLowerCase();
      if (userTxt && key && (userTxt.includes(key) || key.includes(userTxt))) {
        earnedScore += q.weight;
      }
    } else if (q.type === 'uraian') {
      // Auto assign 80% score if answered for practice simulation
      if (userAns[0] && userAns[0].trim().length > 5) {
        earnedScore += Math.round(q.weight * 0.8);
      }
    }
  });

  const finalGrade = Math.min(100, Math.round((earnedScore / totalScore) * 100));

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="bg-white border-2 border-slate-900 p-5 rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-4 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
        <div className="flex items-center space-x-3">
          <div className="bg-amber-400 text-slate-950 p-3 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base md:text-lg font-black text-slate-950 uppercase tracking-tight">
              Simulasi Pengerjaan Ujian Siswa (Interaktif)
            </h2>
            <p className="text-xs font-bold text-slate-600">
              Uji coba menjawab soal langsung di layar dengan pemeriksaan skor otomatis
            </p>
          </div>
        </div>

        {isSubmitted ? (
          <div className="flex items-center space-x-3 bg-emerald-100 px-4 py-2.5 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
            <div className="text-right">
              <span className="text-[10px] text-slate-800 block uppercase font-extrabold">Skor Akhir</span>
              <span className="text-lg font-black text-emerald-950">
                {earnedScore} / {totalScore} Poin ({finalGrade})
              </span>
            </div>
            <button
              onClick={handleReset}
              className="p-2 bg-white hover:bg-slate-100 text-slate-950 rounded-xl text-xs flex items-center gap-1 border-2 border-slate-900 font-black transition shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5"
              title="Ulangi Simulasi"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi</span>
            </button>
          </div>
        ) : (
          <button
            onClick={() => setLargeLiteracyText(!largeLiteracyText)}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center space-x-1.5 transition border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] ${
              largeLiteracyText
                ? 'bg-amber-400 text-slate-950'
                : 'bg-slate-100 text-slate-800'
            }`}
          >
            <Type className="w-4 h-4" />
            <span>{largeLiteracyText ? 'Teks Bacaan: Besar' : 'Teks Bacaan: Normal'}</span>
          </button>
        )}
      </div>

      {/* High-Contrast Literacy / Stimulus Reading Box */}
      {data.stimuli && data.stimuli.length > 0 && (
        <div className="space-y-6">
          {data.stimuli.map((stim, idx) => (
            <div
              key={stim.id || idx}
              className="bg-amber-50/90 border-2 border-slate-900 rounded-[2rem] p-6 md:p-8 text-slate-950 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-4 relative"
            >
              {/* Header Badge */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-amber-300/80 pb-4">
                <div className="flex items-center space-x-2">
                  <span className="bg-amber-400 text-slate-950 border-2 border-slate-900 font-black text-xs uppercase px-3 py-1 rounded-xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" />
                    <span>BAHAN BACAAN LITERASI / STIMULUS #{idx + 1}</span>
                  </span>
                  {stim.type && (
                    <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 bg-white border border-slate-900 rounded-lg text-slate-800">
                      {stim.type}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setLargeLiteracyText(!largeLiteracyText)}
                  className="text-xs font-bold text-slate-700 hover:text-slate-950 flex items-center gap-1 bg-white/80 border border-slate-300 rounded-lg px-2.5 py-1"
                >
                  <Type className="w-3.5 h-3.5" />
                  <span>{largeLiteracyText ? 'Kecilkan Teks' : 'Besarkan Teks'}</span>
                </button>
              </div>

              {/* Title */}
              {stim.title && (
                <h3 className="text-lg md:text-xl font-black text-slate-950 tracking-tight leading-snug">
                  {stim.title}
                </h3>
              )}

              {/* Body Content - Crystal Clear Typography */}
              <div
                className={`bg-white border-2 border-slate-900 rounded-2xl p-5 md:p-6 text-slate-950 leading-relaxed font-serif whitespace-pre-wrap shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] transition-all ${
                  largeLiteracyText ? 'text-base md:text-xl' : 'text-sm md:text-base'
                }`}
              >
                {stim.content}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Questions Interactive Cards */}
      <div className="space-y-6">
        {data.questions.map((q) => {
          const userAns = userAnswers[q.id] || [];

          return (
            <div
              key={q.id}
              className={`bg-white border-2 border-slate-900 rounded-[2rem] p-6 space-y-5 transition-all shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] ${
                isSubmitted ? 'opacity-95' : 'hover:border-slate-900'
              }`}
            >
              {/* Question Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start space-x-3.5">
                  <span className="w-9 h-9 bg-slate-900 text-white font-black text-sm rounded-xl flex items-center justify-center shrink-0 border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                    {q.number}
                  </span>
                  <div>
                    <div className="flex items-center space-x-2 mb-1.5">
                      <span className="text-[10px] uppercase font-black px-2.5 py-0.5 bg-slate-100 text-slate-900 rounded-lg border-2 border-slate-900">
                        {q.type === 'pg'
                          ? 'Pilihan Ganda'
                          : q.type === 'pg_kompleks'
                          ? 'PG Majemuk'
                          : q.type === 'isian'
                          ? 'Isian'
                          : 'Uraian'}
                      </span>
                      <span className="text-[10px] text-emerald-800 font-extrabold px-2 py-0.5 bg-emerald-100 border border-emerald-300 rounded-lg">
                        Bobot: {q.weight} Poin
                      </span>
                    </div>
                    <p className="text-base md:text-lg font-extrabold text-slate-950 leading-relaxed">
                      {q.questionText}
                    </p>
                  </div>
                </div>
              </div>

              {/* Options or Answer Input */}
              {q.type === 'pg' && q.options && (
                <div className="pl-0 md:pl-12 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {q.options.map((opt, oIdx) => {
                    const isSelected = userAns.includes(opt);
                    return (
                      <button
                        type="button"
                        key={oIdx}
                        disabled={isSubmitted}
                        onClick={() => handleOptionSelect(q.id, opt, false)}
                        className={`text-left text-xs md:text-sm p-4 rounded-2xl border-2 transition-all flex items-start space-x-3 ${
                          isSelected
                            ? 'bg-emerald-400 border-slate-900 text-slate-950 font-black shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]'
                            : 'bg-slate-50 hover:bg-slate-100 border-slate-900 text-slate-900 font-bold shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-xl border-2 border-slate-900 flex items-center justify-center text-xs font-black shrink-0 ${
                            isSelected
                              ? 'bg-slate-900 text-white'
                              : 'bg-white text-slate-900'
                          }`}
                        >
                          {String.fromCharCode(65 + oIdx)}
                        </span>
                        <span className="leading-snug pt-0.5">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {q.type === 'pg_kompleks' && q.options && (
                <div className="pl-0 md:pl-12 space-y-3">
                  <p className="text-xs text-indigo-700 font-extrabold flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                    <span>*Pilihlah semua jawaban yang kamu anggap benar!</span>
                  </p>
                  <div className="space-y-2.5">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = userAns.includes(opt);
                      return (
                        <button
                          type="button"
                          key={oIdx}
                          disabled={isSubmitted}
                          onClick={() => handleOptionSelect(q.id, opt, true)}
                          className={`w-full text-left text-xs md:text-sm p-3.5 rounded-2xl border-2 transition-all flex items-center space-x-3 ${
                            isSelected
                              ? 'bg-amber-400 border-slate-900 text-slate-950 font-black shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]'
                              : 'bg-slate-50 hover:bg-slate-100 border-slate-900 text-slate-900 font-bold shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                          }`}
                        >
                          <div
                            className={`w-5 h-5 rounded-lg border-2 border-slate-900 flex items-center justify-center shrink-0 ${
                              isSelected
                                ? 'bg-slate-900 text-white font-black'
                                : 'bg-white'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <span className="leading-snug">{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {(q.type === 'isian' || q.type === 'uraian') && (
                <div className="pl-0 md:pl-12">
                  {q.type === 'isian' ? (
                    <input
                      type="text"
                      disabled={isSubmitted}
                      value={userAns[0] || ''}
                      onChange={(e) => handleTextChange(q.id, e.target.value)}
                      placeholder="Ketikkan jawaban singkat di sini..."
                      className="w-full bg-slate-50 border-2 border-slate-900 rounded-2xl px-4 py-3 text-sm text-slate-950 font-bold focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                    />
                  ) : (
                    <textarea
                      rows={4}
                      disabled={isSubmitted}
                      value={userAns[0] || ''}
                      onChange={(e) => handleTextChange(q.id, e.target.value)}
                      placeholder="Tuliskan uraian jawabanmu di sini..."
                      className="w-full bg-slate-50 border-2 border-slate-900 rounded-2xl p-4 text-sm text-slate-950 font-bold focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 leading-relaxed shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                    />
                  )}
                </div>
              )}

              {/* Submitted Feedback & Explanation */}
              {isSubmitted && (
                <div className="pl-0 md:pl-12 pt-4 border-t-2 border-slate-200 space-y-2 text-xs md:text-sm">
                  <div className="flex items-center space-x-2 font-black text-emerald-800 bg-emerald-100 p-2.5 rounded-xl border border-emerald-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>
                      Kunci Jawaban Benar: {q.correctAnswers?.join(', ') || '-'}
                    </span>
                  </div>
                  <p className="text-slate-800 leading-relaxed bg-slate-50 p-4 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                    <strong className="text-slate-950 font-black block mb-1">Pembahasan Soal:</strong>{' '}
                    {q.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit Button */}
      {!isSubmitted && (
        <div className="flex justify-center pt-4">
          <button
            onClick={() => setIsSubmitted(true)}
            className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-base border-2 border-slate-900 rounded-2xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none transition flex items-center space-x-2"
          >
            <Sparkles className="w-5 h-5 fill-slate-950" />
            <span>Kirim & Selesaikan Simulasi</span>
          </button>
        </div>
      )}
    </div>
  );
};

