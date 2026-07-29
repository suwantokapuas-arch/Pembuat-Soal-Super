import React, { useState, useEffect } from 'react';
import { AssessmentData, AssessmentRequest, QuestionItem } from './types';
import { PresetItem, PRESET_ASSESSMENTS } from './data/presets';
import { Header } from './components/Header';
import { PresetSelector } from './components/PresetSelector';
import { GeneratorForm } from './components/GeneratorForm';
import { TestPaperView } from './components/TestPaperView';
import { AnswerKeyView } from './components/AnswerKeyView';
import { KisiKisiView } from './components/KisiKisiView';
import { StudentPracticeView } from './components/StudentPracticeView';
import { SavedAssessmentsView } from './components/SavedAssessmentsView';
import { AlertCircle, Check, Copy, Sparkles } from 'lucide-react';
import { downloadWordDocument } from './utils/wordExport';

export default function App() {
  const [activeTab, setActiveTab] = useState<
    'generator' | 'paper' | 'answerKey' | 'kisiKisi' | 'practice' | 'saved'
  >('generator');

  const [assessmentData, setAssessmentData] = useState<AssessmentData | null>(null);
  const [currentRequest, setCurrentRequest] = useState<AssessmentRequest | undefined>(
    PRESET_ASSESSMENTS[0].request
  );
  const [savedAssessments, setSavedAssessments] = useState<AssessmentData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load saved assessments from localStorage on startup
  useEffect(() => {
    try {
      const stored = localStorage.getItem('asesmen_sd_saved');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setSavedAssessments(parsed);
        }
      }
    } catch (e) {
      console.error('Failed to parse saved assessments from localStorage:', e);
    }
  }, []);

  // Save assessment to localStorage
  const saveToLocalStorage = (data: AssessmentData) => {
    try {
      const existing = savedAssessments.filter((item) => item.id !== data.id);
      const updatedList = [data, ...existing];
      setSavedAssessments(updatedList);
      localStorage.setItem('asesmen_sd_saved', JSON.stringify(updatedList));
    } catch (e) {
      console.error('Failed to save assessment to localStorage:', e);
    }
  };

  // Show temporary toast message
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Call API to generate assessment
  const handleGenerate = async (request: AssessmentRequest) => {
    setIsLoading(true);
    setError(null);
    setCurrentRequest(request);

    try {
      const response = await fetch('/api/generate-assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        const errJson = await response.json();
        throw new Error(errJson.error || 'Gagal memproses pembuatan soal dari server.');
      }

      const data: AssessmentData = await response.json();
      setAssessmentData(data);
      saveToLocalStorage(data);
      setActiveTab('paper');
      showToast('Perangkat Soal Kurikulum Merdeka Berhasil Di-generate!');
    } catch (err: any) {
      console.error('Error generating assessment:', err);
      setError(err?.message || 'Terjadi kesalahan saat memproses AI. Mohon coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  // Update question inline
  const handleUpdateQuestion = (qId: string, updated: Partial<QuestionItem>) => {
    if (!assessmentData) return;
    const updatedQuestions = assessmentData.questions.map((q) =>
      q.id === qId ? { ...q, ...updated } : q
    );
    const updatedData = { ...assessmentData, questions: updatedQuestions };
    setAssessmentData(updatedData);
    saveToLocalStorage(updatedData);
  };

  // Regenerate single question
  const handleRegenerateQuestion = async (question: QuestionItem) => {
    if (!assessmentData) return;
    try {
      const res = await fetch('/api/regenerate-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          subject: assessmentData.header.subject,
          gradeLevel: assessmentData.header.gradeLevel,
          learningObjectives: assessmentData.request.learningObjectives,
        }),
      });

      if (!res.ok) throw new Error('Gagal mengganti soal.');

      const newQ = await res.json();
      const updatedQuestions = assessmentData.questions.map((q) =>
        q.id === question.id
          ? {
              ...q,
              questionText: newQ.questionText || q.questionText,
              options: newQ.options || q.options,
              correctAnswers: newQ.correctAnswers || q.correctAnswers,
              explanation: newQ.explanation || q.explanation,
              rubric: newQ.rubric || q.rubric,
            }
          : q
      );

      const updatedData = { ...assessmentData, questions: updatedQuestions };
      setAssessmentData(updatedData);
      saveToLocalStorage(updatedData);
      showToast(`Soal Nomor ${question.number} Berhasil Diperbarui AI!`);
    } catch (e) {
      alert('Gagal mengganti soal. Silakan coba lagi.');
    }
  };

  // Update assessment header (e.g., logo URLs, school name)
  const handleUpdateHeader = (headerUpdates: Partial<AssessmentData['header']>) => {
    if (!assessmentData) return;
    const updatedData: AssessmentData = {
      ...assessmentData,
      header: {
        ...assessmentData.header,
        ...headerUpdates,
      },
    };
    setAssessmentData(updatedData);
    saveToLocalStorage(updatedData);
    showToast('Logo Kop Soal Berhasil Diperbarui!');
  };

  // Print paper
  const handlePrint = () => {
    window.print();
  };

  // Download Word Document (.doc)
  const handleDownloadWord = (section: 'paper' | 'answerKey' | 'kisiKisi' | 'all' = 'paper') => {
    if (!assessmentData) return;
    try {
      downloadWordDocument(assessmentData, section);
      const sectionLabel =
        section === 'paper'
          ? 'Lembar Soal'
          : section === 'answerKey'
          ? 'Kunci & Rubrik'
          : section === 'kisiKisi'
          ? 'Kisi-Kisi'
          : 'Paket Lengkap';
      showToast(`Berkas Word (.doc) ${sectionLabel} Berhasil Diunduh!`);
    } catch (e) {
      console.error('Download Word error:', e);
      alert('Gagal mengunduh berkas Word.');
    }
  };

  // Copy formatted text for Microsoft Word / Google Docs
  const handleCopyFormattedText = () => {
    if (!assessmentData) return;

    let text = `=========================================================\n`;
    text += `PEMERINTAH KABUPATEN/KOTA DINAS PENDIDIKAN\n`;
    text += `${assessmentData.header.schoolName.toUpperCase()}\n`;
    text += `${assessmentData.header.assessmentType.toUpperCase()}\n`;
    text += `Mata Pelajaran : ${assessmentData.header.subject}\n`;
    text += `Kelas/Fase     : ${assessmentData.header.gradeLevel} (${assessmentData.header.phase})\n`;
    text += `Semester       : ${assessmentData.header.semester}\n`;
    text += `Tahun Ajaran   : ${assessmentData.header.academicYear}\n`;
    text += `Waktu          : ${assessmentData.header.durationMinutes} Menit\n`;
    text += `=========================================================\n\n`;

    if (assessmentData.stimuli && assessmentData.stimuli.length > 0) {
      assessmentData.stimuli.forEach((stim) => {
        text += `[BAHAN BACAAN STIMULUS: ${stim.title}]\n`;
        text += `${stim.content}\n\n`;
      });
    }

    text += `LEMBAR SOAL SISWA:\n\n`;
    assessmentData.questions.forEach((q) => {
      text += `${q.number}. ${q.questionText}\n`;
      if (q.options && q.options.length > 0) {
        q.options.forEach((opt) => {
          text += `   ${opt}\n`;
        });
      }
      text += `\n`;
    });

    navigator.clipboard.writeText(text);
    showToast('Teks Lembar Soal Berhasil Disalin ke Clipboard!');
  };

  // Handle Preset Selection
  const handleSelectPreset = (preset: PresetItem) => {
    setCurrentRequest(preset.request);
    setActiveTab('generator');
    showToast(`Template "${preset.title}" Diaktifkan!`);
  };

  // Delete saved assessment
  const handleDeleteSaved = (id: string) => {
    const updated = savedAssessments.filter((item) => item.id !== id);
    setSavedAssessments(updated);
    localStorage.setItem('asesmen_sd_saved', JSON.stringify(updated));
    if (assessmentData?.id === id) {
      setAssessmentData(null);
    }
    showToast('Asesmen Dihapus dari Arsip.');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased pb-16">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="no-print fixed bottom-6 right-6 z-50 bg-emerald-400 text-slate-950 font-black px-5 py-3.5 rounded-2xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex items-center space-x-2 animate-bounce">
          <Check className="w-5 h-5 stroke-[3]" />
          <span className="text-xs md:text-sm">{toastMessage}</span>
        </div>
      )}

      {/* Main App Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        hasData={!!assessmentData}
        onPrint={handlePrint}
        onCopyText={handleCopyFormattedText}
        onDownloadWord={handleDownloadWord}
        savedCount={savedAssessments.length}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Error Alert Box */}
        {error && (
          <div className="no-print mb-6 bg-rose-100 border-2 border-slate-900 text-rose-950 rounded-2xl p-4 flex items-start space-x-3 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-700" />
            <div className="text-xs md:text-sm">
              <strong className="font-extrabold block uppercase">Gagal Membuat Asesmen</strong>
              <span className="font-medium">{error}</span>
            </div>
          </div>
        )}

        {/* Tab 1: Generator Configurator */}
        {activeTab === 'generator' && (
          <div className="space-y-6">
            <PresetSelector onSelectPreset={handleSelectPreset} />
            <GeneratorForm
              initialRequest={currentRequest}
              onSubmit={handleGenerate}
              isLoading={isLoading}
            />
          </div>
        )}

        {/* Tab 2: Student Test Paper */}
        {activeTab === 'paper' && assessmentData && (
          <TestPaperView
            data={assessmentData}
            onUpdateHeader={handleUpdateHeader}
            onUpdateQuestion={handleUpdateQuestion}
            onRegenerateQuestion={handleRegenerateQuestion}
            onPrint={handlePrint}
            onDownloadWord={() => handleDownloadWord('paper')}
          />
        )}

        {/* Tab 3: Answer Key & Rubric */}
        {activeTab === 'answerKey' && assessmentData && (
          <AnswerKeyView
            data={assessmentData}
            onPrint={handlePrint}
            onDownloadWord={() => handleDownloadWord('answerKey')}
          />
        )}

        {/* Tab 4: Kisi-Kisi Specification Grid */}
        {activeTab === 'kisiKisi' && assessmentData && (
          <KisiKisiView
            data={assessmentData}
            onPrint={handlePrint}
            onCopyText={handleCopyFormattedText}
            onDownloadWord={() => handleDownloadWord('kisiKisi')}
          />
        )}

        {/* Tab 5: Student Practice Simulation */}
        {activeTab === 'practice' && assessmentData && (
          <StudentPracticeView data={assessmentData} />
        )}

        {/* Tab 6: Saved Assessments Archive */}
        {activeTab === 'saved' && (
          <SavedAssessmentsView
            savedList={savedAssessments}
            onLoadAssessment={(item) => {
              setAssessmentData(item);
              setActiveTab('paper');
            }}
            onDeleteAssessment={handleDeleteSaved}
            onCreateNew={() => setActiveTab('generator')}
          />
        )}
      </main>
    </div>
  );
}
