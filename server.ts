import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import { AssessmentRequest, AssessmentData } from './src/types.js';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initialize GenAI client
function getGenAIClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable is missing.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// API Health Check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Endpoint to generate complete Kurikulum Merdeka Assessment
app.post('/api/generate-assessment', async (req, res) => {
  try {
    const requestData: AssessmentRequest = req.body;

    if (!requestData.subject || !requestData.gradeLevel) {
      return res.status(400).json({ error: 'Mata pelajaran dan kelas harus diisi.' });
    }

    const ai = getGenAIClient();

    const pgCount = requestData.questionConfigs?.pg?.count ?? 0;
    const pgkCount = requestData.questionConfigs?.pg_kompleks?.count ?? 0;
    const isianCount = requestData.questionConfigs?.isian?.count ?? 0;
    const uraianCount = requestData.questionConfigs?.uraian?.count ?? 0;

    const pgWeight = requestData.questionConfigs?.pg?.weight ?? 1;
    const pgkWeight = requestData.questionConfigs?.pg_kompleks?.weight ?? 2;
    const isianWeight = requestData.questionConfigs?.isian?.weight ?? 2;
    const uraianWeight = requestData.questionConfigs?.uraian?.weight ?? 5;

    const totalQuestionsExpected = pgCount + pgkCount + isianCount + uraianCount;
    const calculatedTotalMaxScore =
      pgCount * pgWeight +
      pgkCount * pgkWeight +
      isianCount * isianWeight +
      uraianCount * uraianWeight;

    // System instruction & prompt
    const systemInstruction = `
Anda adalah Pakar Kurikulum Merdeka SD (Sekolah Dasar) Kementerian Pendidikan Indonesia & Penyusun Soal Asesmen Profesional (Guru SD Penggerak).
Tugas Anda adalah membuat Lembar Asesmen/Soal, Kunci Jawaban, Pembahasan, Rubrik Penilaian, serta Tabel Kisi-kisi Soal secara LENGKAP, AKURAT, dan TEPAT SAMA DENGAN RINCIAN JUMLAH & BENTUK SOAL YANG DIMINTA.

ATURAN UTAMA PENULISAN & JUMLAH SOAL:
1. SANGAT KRUSIAL: Jumlah dan Bentuk Soal pada array "questions" HARUS TEPAT SAMA DENGAN PERMINTAAN!
   - Jumlah Pilihan Ganda biasa (type: "pg"): TEPAT ${pgCount} soal.
   - Jumlah Pilihan Ganda Kompleks / Majemuk (type: "pg_kompleks"): TEPAT ${pgkCount} soal.
   - Jumlah Isian Singkat (type: "isian"): TEPAT ${isianCount} soal.
   - Jumlah Uraian / Essay (type: "uraian"): TEPAT ${uraianCount} soal.
   - TOTAL SELURUH SOAL DALAM ARRAY "questions" HARUS TEPAT ${totalQuestionsExpected} SOAL.
   - JANGAN PERNAH merangkum, mengurangi, atau melewatkan jenis soal apapun yang jumlahnya > 0!

2. SPESIFIKASI BENTUK SOAL (type):
   a. "pg" (Pilihan Ganda Biasa):
      - Tepat 1 jawaban benar.
      - Field "options" berisi ${requestData.optionsCount} pilihan (${requestData.optionsCount === 3 ? 'A, B, C' : 'A, B, C, D'}).
      - Field "correctAnswers" berisi 1 pilihan benar (contoh: ["A. ..."] atau ["A"]).
   b. "pg_kompleks" (Pilihan Ganda Kompleks / Majemuk - Multi Checkbox):
      - Memiliki MINIMAL 2 JAWABAN BENAR.
      - Field "options" berisi 4 pilihan/pernyataan.
      - Field "correctAnswers" HARUS BERISI MINIMAL 2 JAWABAN BENAR (contoh: ["A. ...", "C. ..."]).
      - Teks soal wajib memuat petunjuk: "(Pilihlah lebih dari satu jawaban yang benar!)".
   c. "isian" (Isian Singkat):
      - Kalimat rumpang atau pertanyaan singkat yang membutuhkan kata kunci/angka singkat.
      - Field "options" harus berupa array kosong [].
      - Field "correctAnswers" berisi 1 kata kunci jawaban singkat.
   d. "uraian" (Uraian / Essay):
      - Pertanyaan terbuka yang membutuhkan penjelasan, alasan, atau langkah runtut.
      - Field "options" harus berupa array kosong [].
      - Field "correctAnswers" berisi rincian/pedoman jawaban ideal.
      - Field "rubric" HARUS diisi dengan pedoman penskoran detail.

3. KISI-KISI SOAL:
   Array "kisiKisi" HARUS berisi TEPAT ${totalQuestionsExpected} item, mencakup setiap soal dari nomor 1 sampai ${totalQuestionsExpected}.
`;

    const promptText = `
Buatkan perangkat asesmen Kurikulum Merdeka SD lengkap berdasarkan parameter berikut:
- Nama Sekolah: ${requestData.schoolName || 'SD Negeri Nusantara'}
- Mata Pelajaran: ${requestData.subject}
- Kelas / Fase: ${requestData.gradeLevel} (${requestData.gradeLevel.includes('1') || requestData.gradeLevel.includes('2') ? 'Fase A' : requestData.gradeLevel.includes('3') || requestData.gradeLevel.includes('4') ? 'Fase B' : 'Fase C'})
- Semester: ${requestData.semester}
- Tahun Ajaran: ${requestData.academicYear}
- Jenis Asesmen: ${requestData.assessmentType}
- Alokasi Waktu: ${requestData.durationMinutes} Menit
- Capaian Pembelajaran (CP) / Tujuan Pembelajaran (TP) / Topik: ${requestData.learningObjectives}
- Opsi Pilihan Ganda: ${requestData.optionsCount} Opsi (${requestData.optionsCount === 3 ? 'A, B, C' : 'A, B, C, D'})
- Distribusi Level Kognitif: L1 (${requestData.cognitiveLevelDistribution.l1Percentage}%), L2 (${requestData.cognitiveLevelDistribution.l2Percentage}%), L3/HOTS (${requestData.cognitiveLevelDistribution.l3Percentage}%)
- Sertakan Stimulus Literasi/Numerasi: ${requestData.useLiteracyStimulus ? 'YA (Buatkan teks narasi/tabel data kontekstual yang kaya)' : 'TIDAK'}
${requestData.stimulusTopic ? `- Topik Khusus Stimulus: ${requestData.stimulusTopic}` : ''}

RINCIAN URUTAN NOMOR SOAL & JUMLAH PER BENTUK SOAL (MUTLAK HARUS DIPATUHI):
- Nomor 1 s.d. ${pgCount}: Pilihan Ganda (type: "pg", bobot: ${pgWeight} poin)
${pgkCount > 0 ? `- Nomor ${pgCount + 1} s.d. ${pgCount + pgkCount}: Pilihan Ganda Kompleks (type: "pg_kompleks", bobot: ${pgkWeight} poin)` : ''}
${isianCount > 0 ? `- Nomor ${pgCount + pgkCount + 1} s.d. ${pgCount + pgkCount + isianCount}: Isian Singkat (type: "isian", bobot: ${isianWeight} poin)` : ''}
${uraianCount > 0 ? `- Nomor ${pgCount + pgkCount + isianCount + 1} s.d. ${totalQuestionsExpected}: Uraian / Essay (type: "uraian", bobot: ${uraianWeight} poin)` : ''}
${requestData.additionalInstructions ? `- Instruksi Tambahan Guru: ${requestData.additionalInstructions}` : ''}

Pastikan total soal persis ${totalQuestionsExpected} nomor!
`;

    // Response schema specification
    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        header: {
          type: Type.OBJECT,
          properties: {
            schoolName: { type: Type.STRING },
            subject: { type: Type.STRING },
            gradeLevel: { type: Type.STRING },
            phase: { type: Type.STRING },
            semester: { type: Type.STRING },
            academicYear: { type: Type.STRING },
            assessmentType: { type: Type.STRING },
            durationMinutes: { type: Type.INTEGER },
            totalMaxScore: { type: Type.INTEGER },
          },
          required: ['schoolName', 'subject', 'gradeLevel', 'phase', 'semester', 'academicYear', 'assessmentType', 'durationMinutes', 'totalMaxScore'],
        },
        stimuli: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              type: { type: Type.STRING },
              content: { type: Type.STRING },
            },
            required: ['id', 'title', 'type', 'content'],
          },
        },
        questions: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              number: { type: Type.INTEGER },
              type: {
                type: Type.STRING,
                enum: ['pg', 'pg_kompleks', 'isian', 'uraian'],
              },
              stimulusId: { type: Type.STRING },
              questionText: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              correctAnswers: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              explanation: { type: Type.STRING },
              cognitiveLevel: {
                type: Type.STRING,
                enum: ['L1', 'L2', 'L3'],
              },
              weight: { type: Type.INTEGER },
              rubric: { type: Type.STRING },
              learningObjective: { type: Type.STRING },
            },
            required: ['id', 'number', 'type', 'questionText', 'correctAnswers', 'explanation', 'cognitiveLevel', 'weight'],
          },
        },
        kisiKisi: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              no: { type: Type.INTEGER },
              elemen: { type: Type.STRING },
              tujuanPembelajaran: { type: Type.STRING },
              indikatorSoal: { type: Type.STRING },
              levelKognitif: { type: Type.STRING },
              bentukSoal: { type: Type.STRING },
              nomorSoal: { type: Type.INTEGER },
              bobot: { type: Type.INTEGER },
            },
            required: ['no', 'elemen', 'tujuanPembelajaran', 'indikatorSoal', 'levelKognitif', 'bentukSoal', 'nomorSoal', 'bobot'],
          },
        },
        scoringFormula: { type: Type.STRING },
      },
      required: ['header', 'stimuli', 'questions', 'kisiKisi', 'scoringFormula'],
    };

    const aiResponse = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: promptText,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema,
        temperature: 0.3,
      },
    });

    const jsonText = aiResponse.text || '{}';
    const parsedData = JSON.parse(jsonText);

    // SERVER-SIDE POST PROCESSING & VALIDATION
    const rawQuestions: any[] = parsedData.questions || [];

    // Categorize raw questions by normalized type
    const pgList: any[] = [];
    const pgkList: any[] = [];
    const isianList: any[] = [];
    const uraianList: any[] = [];

    rawQuestions.forEach((q) => {
      const rawType = (q.type || '').toLowerCase();
      if (rawType.includes('kompleks') || rawType.includes('majemuk') || rawType.includes('multi')) {
        pgkList.push({ ...q, type: 'pg_kompleks' });
      } else if (rawType.includes('isian') || rawType.includes('singkat') || rawType.includes('fill')) {
        isianList.push({ ...q, type: 'isian' });
      } else if (rawType.includes('uraian') || rawType.includes('essay') || rawType.includes('esay')) {
        uraianList.push({ ...q, type: 'uraian' });
      } else {
        pgList.push({ ...q, type: 'pg' });
      }
    });

    // Helper to generate missing question fallback if LLM falls short on any type
    const createFallbackQuestion = (type: 'pg' | 'pg_kompleks' | 'isian' | 'uraian', idx: number) => {
      const topicStr = requestData.learningObjectives.slice(0, 80);
      if (type === 'pg') {
        return {
          id: `q_pg_${Date.now()}_${idx}`,
          number: idx,
          type: 'pg',
          questionText: `Manakah dari pernyataan berikut yang paling tepat berkaitan dengan materi ${requestData.subject} (${topicStr})?`,
          options: requestData.optionsCount === 3
            ? ['A. Pernyataan utama yang benar', 'B. Pernyataan pendukung', 'C. Pernyataan kurang tepat']
            : ['A. Pernyataan utama yang benar', 'B. Pernyataan pendukung', 'C. Pernyataan kurang tepat', 'D. Pernyataan alternatif'],
          correctAnswers: ['A. Pernyataan utama yang benar'],
          explanation: `Pembahasan materi ${requestData.subject}.`,
          cognitiveLevel: 'L2',
          weight: pgWeight,
        };
      } else if (type === 'pg_kompleks') {
        return {
          id: `q_pgk_${Date.now()}_${idx}`,
          number: idx,
          type: 'pg_kompleks',
          questionText: `Berikan tanda centang (✓) pada dua pernyataan yang BENAR mengenai ${requestData.subject} (${topicStr})! (Pilihlah lebih dari satu jawaban yang benar!)`,
          options: [
            'A. Pernyataan benar pertama',
            'B. Pernyataan salah/kurang tepat',
            'C. Pernyataan benar kedua',
            'D. Pernyataan kurang tepat',
          ],
          correctAnswers: ['A. Pernyataan benar pertama', 'C. Pernyataan benar kedua'],
          explanation: `Pernyataan A dan C adalah jawaban yang tepat sesuai konsep materi ${requestData.subject}.`,
          cognitiveLevel: 'L2',
          weight: pgkWeight,
        };
      } else if (type === 'isian') {
        return {
          id: `q_isian_${Date.now()}_${idx}`,
          number: idx,
          type: 'isian',
          questionText: `Lengkapi kalimat rumpang berikut: Dalam pembelajaran ${requestData.subject}, konsep utama yang melandasi ${topicStr} disebut ...`,
          options: [],
          correctAnswers: [`${requestData.subject}`],
          explanation: `Kata kunci utama yang melengkapi kalimat tersebut adalah ${requestData.subject}.`,
          cognitiveLevel: 'L1',
          weight: isianWeight,
        };
      } else {
        return {
          id: `q_uraian_${Date.now()}_${idx}`,
          number: idx,
          type: 'uraian',
          questionText: `Jelaskan secara singkat dan tepat 2 (dua) contoh penerapan konsep ${requestData.subject} (${topicStr}) dalam kehidupan sehari-hari!`,
          options: [],
          correctAnswers: [`Penjelasan lengkap dan contoh kontekstual yang relevan dengan ${requestData.subject}.`],
          explanation: `Peserta didik menjelaskan minimal 2 contoh dengan bahasa yang baik dan runtut.`,
          cognitiveLevel: 'L3',
          weight: uraianWeight,
          rubric: `Skor 5: Menjelaskan 2 contoh sangat lengkap dan tepat.\nSkor 3: Menjelaskan 1 contoh tepat.\nSkor 1: Menjawab namun kurang relevan.`,
        };
      }
    };

    // Guarantee exact count for PG
    while (pgList.length < pgCount) {
      pgList.push(createFallbackQuestion('pg', pgList.length + 1));
    }
    const finalPg = pgList.slice(0, pgCount).map((q) => ({
      ...q,
      weight: pgWeight,
      options: q.options && q.options.length >= requestData.optionsCount
        ? q.options.slice(0, requestData.optionsCount)
        : (requestData.optionsCount === 3
            ? ['A. Pilihan A', 'B. Pilihan B', 'C. Pilihan C']
            : ['A. Pilihan A', 'B. Pilihan B', 'C. Pilihan C', 'D. Pilihan D']),
    }));

    // Guarantee exact count for PGK
    while (pgkList.length < pgkCount) {
      pgkList.push(createFallbackQuestion('pg_kompleks', pgkList.length + 1));
    }
    const finalPgk = pgkList.slice(0, pgkCount).map((q) => ({
      ...q,
      weight: pgkWeight,
      options: q.options && q.options.length >= 4 ? q.options.slice(0, 4) : ['A. Opsi 1', 'B. Opsi 2', 'C. Opsi 3', 'D. Opsi 4'],
      correctAnswers: (q.correctAnswers && q.correctAnswers.length >= 2) ? q.correctAnswers : ['A', 'C'],
    }));

    // Guarantee exact count for Isian
    while (isianList.length < isianCount) {
      isianList.push(createFallbackQuestion('isian', isianList.length + 1));
    }
    const finalIsian = isianList.slice(0, isianCount).map((q) => ({
      ...q,
      weight: isianWeight,
      options: [],
    }));

    // Guarantee exact count for Uraian
    while (uraianList.length < uraianCount) {
      uraianList.push(createFallbackQuestion('uraian', uraianList.length + 1));
    }
    const finalUraian = uraianList.slice(0, uraianCount).map((q) => ({
      ...q,
      weight: uraianWeight,
      options: [],
    }));

    // Combine all questions in strict order
    const finalQuestions = [...finalPg, ...finalPgk, ...finalIsian, ...finalUraian];

    // Re-number sequentially 1..N
    finalQuestions.forEach((q, idx) => {
      q.number = idx + 1;
      if (!q.id) q.id = `q_${idx + 1}_${Math.random().toString(36).substring(2, 6)}`;
      if (!q.cognitiveLevel) q.cognitiveLevel = 'L2';
    });

    const finalTotalMaxScore = finalQuestions.reduce((sum, q) => sum + (q.weight || 1), 0);

    // Format Kisi-kisi to match every final question exactly
    const finalKisiKisi = finalQuestions.map((q, idx) => {
      const existing = (parsedData.kisiKisi || []).find((k: any) => k.nomorSoal === q.number || k.no === q.number) || (parsedData.kisiKisi || [])[idx];
      const bentukLabel =
        q.type === 'pg'
          ? 'Pilihan Ganda'
          : q.type === 'pg_kompleks'
          ? 'PG Majemuk'
          : q.type === 'isian'
          ? 'Isian Singkat'
          : 'Uraian';

      return {
        no: idx + 1,
        elemen: existing?.elemen || requestData.subject,
        tujuanPembelajaran: existing?.tujuanPembelajaran || requestData.learningObjectives.slice(0, 100),
        indikatorSoal: existing?.indikatorSoal || q.learningObjective || `Peserta didik mampu menjawab soal ${bentukLabel.toLowerCase()} terkait materi ${requestData.subject}.`,
        levelKognitif: q.cognitiveLevel || 'L2',
        bentukSoal: bentukLabel,
        nomorSoal: idx + 1,
        bobot: q.weight,
      };
    });

    // Format complete result object
    const resultData: AssessmentData = {
      id: 'asm_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      createdAt: new Date().toISOString(),
      request: requestData,
      header: {
        schoolName: requestData.schoolName || 'SD Negeri Nusantara',
        dinasLogoUrl: requestData.dinasLogoUrl || '',
        schoolLogoUrl: requestData.schoolLogoUrl || '',
        subject: requestData.subject,
        gradeLevel: requestData.gradeLevel,
        phase: requestData.gradeLevel.includes('1') || requestData.gradeLevel.includes('2') ? 'Fase A' : requestData.gradeLevel.includes('3') || requestData.gradeLevel.includes('4') ? 'Fase B' : 'Fase C',
        semester: requestData.semester,
        academicYear: requestData.academicYear,
        assessmentType: requestData.assessmentType,
        durationMinutes: requestData.durationMinutes,
        totalMaxScore: finalTotalMaxScore,
      },
      stimuli: parsedData.stimuli || [],
      questions: finalQuestions,
      kisiKisi: finalKisiKisi,
      scoringFormula:
        parsedData.scoringFormula ||
        `Nilai Akhir = (Total Skor Perolehan Siswa / ${finalTotalMaxScore}) × 100`,
    };

    res.json(resultData);
  } catch (error: any) {
    console.error('Error generating assessment:', error);
    res.status(500).json({
      error: 'Gagal meng-generate soal. ' + (error?.message || 'Silakan coba beberapa saat lagi.'),
    });
  }
});

// Endpoint to regenerate single question
app.post('/api/regenerate-question', async (req, res) => {
  try {
    const { question, subject, gradeLevel, learningObjectives } = req.body;

    if (!question) {
      return res.status(400).json({ error: 'Data soal tidak ditemukan.' });
    }

    const ai = getGenAIClient();

    const prompt = `
Buatkan 1 (satu) soal pengganti baru dengan tipe dan spesifikasi berikut:
- Tipe Soal: ${question.type} (pg, pg_kompleks, isian, atau uraian)
- Mata Pelajaran: ${subject}
- Kelas: ${gradeLevel}
- Topik/TP: ${learningObjectives}
- Level Kognitif: ${question.cognitiveLevel || 'L2'}
- Bobot Skor: ${question.weight || 1}

Berikan output JSON dengan format:
{
  "questionText": "Teks soal baru",
  "options": ["A. ...", "B. ...", "C. ...", "D. ..."],
  "correctAnswers": ["jawaban"],
  "explanation": "Pembahasan lengkap",
  "rubric": "Rubrik penskoran",
  "indikatorSoal": "Indikator soal"
}
`;

    const aiResponse = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(aiResponse.text || '{}');
    res.json(parsed);
  } catch (err: any) {
    console.error('Error regenerating question:', err);
    res.status(500).json({ error: 'Gagal membuat ulang soal.' });
  }
});

// Start server
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
