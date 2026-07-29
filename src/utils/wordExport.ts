import { AssessmentData } from '../types';

export function downloadWordDocument(
  data: AssessmentData,
  section: 'paper' | 'answerKey' | 'kisiKisi' | 'all' = 'paper'
) {
  const school = data.header.schoolName || 'SD NEGERI NUSANTARA';
  const subject = data.header.subject || 'Mata Pelajaran';
  const grade = data.header.gradeLevel || 'Kelas';

  let titleDoc = `Soal_${subject}_${grade}`;
  if (section === 'answerKey') titleDoc = `Kunci_Jawaban_${subject}_${grade}`;
  if (section === 'kisiKisi') titleDoc = `Kisi_Kisi_${subject}_${grade}`;
  if (section === 'all') titleDoc = `Paket_Lengkap_Asesmen_${subject}_${grade}`;

  const fileName = `${titleDoc.replace(/[^a-zA-Z0-9_-]/g, '_')}.doc`;

  // CSS Styles for MS Word
  const cssStyles = `
    <style>
      @page {
        size: A4;
        margin: 2cm 2cm 2cm 2cm;
      }
      body {
        font-family: 'Calibri', 'Arial', sans-serif;
        font-size: 11pt;
        line-height: 1.4;
        color: #000000;
      }
      h1, h2, h3, h4 {
        margin: 4px 0;
        padding: 0;
      }
      .kop-header {
        text-align: center;
        text-transform: uppercase;
        border-bottom: 3px double #000000;
        padding-bottom: 8px;
        margin-bottom: 15px;
      }
      .kop-header h1 { font-size: 11pt; font-weight: bold; }
      .kop-header h2 { font-size: 14pt; font-weight: bold; }
      .kop-header p { font-size: 10pt; font-weight: bold; }

      table.grid-table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 10px;
        margin-bottom: 20px;
      }
      table.grid-table th, table.grid-table td {
        border: 1px solid #000000;
        padding: 6px;
        font-size: 10pt;
      }
      table.grid-table th {
        background-color: #f2f2f2;
        font-weight: bold;
        text-align: center;
      }

      .section-title {
        font-weight: bold;
        font-size: 11pt;
        margin-top: 15px;
        margin-bottom: 8px;
        text-transform: uppercase;
      }
      .stimulus-box {
        border: 1px solid #000000;
        background-color: #fafafa;
        padding: 10px;
        margin-bottom: 15px;
        font-size: 10.5pt;
      }
      .question-item {
        margin-bottom: 12px;
        page-break-inside: avoid;
      }
      .options-list {
        margin-left: 20px;
        margin-top: 4px;
      }
      .option-line {
        margin-bottom: 2px;
      }
      .page-break {
        page-break-before: always;
      }
    </style>
  `;

  // Helper to build formal Word Kop table with optional left and right logos
  const buildKopHeaderTable = (titleText: string, subTitleText: string) => {
    const dinasLogo = data.header.dinasLogoUrl;
    const schoolLogo = data.header.schoolLogoUrl;

    return `
      <table style="width: 100%; border-collapse: collapse; border: none; margin-bottom: 5px;">
        <tr>
          <td width="15%" align="left" valign="middle" style="border: none; padding: 0;">
            ${
              dinasLogo
                ? `<img src="${dinasLogo}" width="65" height="65" style="width:65px; height:65px; object-fit:contain;" />`
                : '&nbsp;'
            }
          </td>
          <td width="70%" align="center" valign="middle" style="border: none; padding: 0;">
            <h1 style="font-size: 11pt; font-weight: bold; margin: 0 0 2px 0; text-transform: uppercase;">PEMERINTAH KABUPATEN / KOTA DINAS PENDIDIKAN</h1>
            <h2 style="font-size: 13pt; font-weight: bold; margin: 0 0 2px 0; text-transform: uppercase;">${school.toUpperCase()}</h2>
            <p style="font-size: 10pt; font-weight: bold; margin: 0; text-transform: uppercase;">${titleText}</p>
            ${subTitleText ? `<p style="font-size: 9pt; font-weight: normal; margin: 2px 0 0 0;">${subTitleText}</p>` : ''}
          </td>
          <td width="15%" align="right" valign="middle" style="border: none; padding: 0;">
            ${
              schoolLogo
                ? `<img src="${schoolLogo}" width="65" height="65" style="width:65px; height:65px; object-fit:contain;" />`
                : '&nbsp;'
            }
          </td>
        </tr>
      </table>
      <div style="border-bottom: 3px double #000000; margin-bottom: 15px;"></div>
    `;
  };

  // Function to build Lembar Soal
  const buildPaperHtml = () => {
    const kopTitle = `${data.header.assessmentType.toUpperCase()} SEMESTER ${data.header.semester.toUpperCase()} TAHUN AJARAN ${data.header.academicYear}`;
    let content = buildKopHeaderTable(kopTitle, '');

    content += `
      <table class="grid-table" style="margin-bottom: 15px;">
        <tr>
          <td width="15%"><strong>Mata Pelajaran</strong></td>
          <td width="35%">: ${data.header.subject}</td>
          <td width="15%"><strong>Nama Siswa</strong></td>
          <td width="35%">: ...........................................</td>
        </tr>
        <tr>
          <td><strong>Kelas / Fase</strong></td>
          <td>: ${data.header.gradeLevel} (${data.header.phase})</td>
          <td><strong>No. Absen</strong></td>
          <td>: ...........................................</td>
        </tr>
        <tr>
          <td><strong>Waktu</strong></td>
          <td>: ${data.header.durationMinutes} Menit</td>
          <td><strong>Nilai / Paraf</strong></td>
          <td>: .................. / ..................</td>
        </tr>
      </table>
    `;

    // Stimulus
    if (data.stimuli && data.stimuli.length > 0) {
      data.stimuli.forEach((stim) => {
        content += `
          <div class="stimulus-box">
            <strong>BAHAN BACAAN STIMULUS: ${stim.title}</strong><br/>
            ${stim.content.replace(/\n/g, '<br/>')}
          </div>
        `;
      });
    }

    // Questions grouped
    const pg = data.questions.filter((q) => q.type === 'pg');
    const pgk = data.questions.filter((q) => q.type === 'pg_kompleks');
    const isian = data.questions.filter((q) => q.type === 'isian');
    const uraian = data.questions.filter((q) => q.type === 'uraian');

    if (pg.length > 0) {
      content += `<div class="section-title">I. PILIHAN GANDA</div>`;
      content += `<p style="font-size:10pt; font-style:italic;">Berilah tanda silang (X) pada huruf A, B, C, atau D pada jawaban yang paling benar!</p>`;
      pg.forEach((q) => {
        content += `
          <div class="question-item">
            <strong>${q.number}.</strong> ${q.questionText}
            <div class="options-list">
              ${(q.options || []).map((opt) => `<div class="option-line">${opt}</div>`).join('')}
            </div>
          </div>
        `;
      });
    }

    if (pgk.length > 0) {
      content += `<div class="section-title" style="margin-top:20px;">II. PILIHAN GANDA KOMPLEKS / MAJEMUK</div>`;
      content += `<p style="font-size:10pt; font-style:italic;">Berilah tanda centang (✓) pada kotak di depan jawaban yang BENAR! (Jawaban lebih dari satu)</p>`;
      pgk.forEach((q) => {
        content += `
          <div class="question-item">
            <strong>${q.number}.</strong> ${q.questionText}
            <div class="options-list">
              ${(q.options || []).map((opt) => `<div class="option-line">[ &nbsp; ] ${opt}</div>`).join('')}
            </div>
          </div>
        `;
      });
    }

    if (isian.length > 0) {
      content += `<div class="section-title" style="margin-top:20px;">III. ISIAN SINGKAT</div>`;
      content += `<p style="font-size:10pt; font-style:italic;">Isilah titik-titik di bawah ini dengan jawaban yang singkat dan tepat!</p>`;
      isian.forEach((q) => {
        content += `
          <div class="question-item">
            <strong>${q.number}.</strong> ${q.questionText}
            <div style="margin-top: 4px; margin-left: 20px; border-bottom: 1px dotted #000; width: 60%; height: 18px;"></div>
          </div>
        `;
      });
    }

    if (uraian.length > 0) {
      content += `<div class="section-title" style="margin-top:20px;">IV. URAIAN / ESSAY</div>`;
      content += `<p style="font-size:10pt; font-style:italic;">Jawablah pertanyaan-pertanyaan berikut secara jelas dan lengkap!</p>`;
      uraian.forEach((q) => {
        content += `
          <div class="question-item">
            <strong>${q.number}.</strong> ${q.questionText}
            <div style="margin-top: 8px; margin-left: 20px; min-height: 60px; border: 1px dashed #cccccc; padding: 6px;">
              <i>Jawaban:</i>
            </div>
          </div>
        `;
      });
    }

    return content;
  };

  // Function to build Answer Key & Rubric
  const buildAnswerKeyHtml = () => {
    const titleText = `KUNCI JAWABAN, PEMBAHASAN & PEDOMAN PENSKORAN`;
    const subTitleText = `Mata Pelajaran: ${subject} | Kelas: ${grade} | Semester: ${data.header.semester} TA ${data.header.academicYear}`;
    let content = buildKopHeaderTable(titleText, subTitleText);

    content += `
      <div class="section-title">I. KUNCI JAWABAN & PEMBAHASAN</div>
      <table class="grid-table">
        <thead>
          <tr>
            <th width="8%">No</th>
            <th width="20%">Bentuk Soal</th>
            <th width="30%">Kunci Jawaban</th>
            <th width="10%">Bobot</th>
            <th>Pembahasan</th>
          </tr>
        </thead>
        <tbody>
          ${data.questions
            .map(
              (q) => `
            <tr>
              <td style="text-align:center;"><strong>${q.number}</strong></td>
              <td>${
                q.type === 'pg'
                  ? 'Pilihan Ganda'
                  : q.type === 'pg_kompleks'
                  ? 'PG Majemuk'
                  : q.type === 'isian'
                  ? 'Isian Singkat'
                  : 'Uraian'
              }</td>
              <td><strong>${(q.correctAnswers || []).join(', ')}</strong></td>
              <td style="text-align:center;">${q.weight}</td>
              <td>${q.explanation || '-'}</td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
    `;

    const uraian = data.questions.filter((q) => q.type === 'uraian');
    if (uraian.length > 0) {
      content += `<div class="section-title" style="margin-top:20px;">II. RUBRIK PENILAIAN URAIAN</div>`;
      uraian.forEach((q) => {
        content += `
          <div style="margin-bottom:12px; border:1px solid #000; padding:8px; background-color:#fefefe;">
            <strong>Soal Nomor ${q.number} (Bobot Max: ${q.weight})</strong><br/>
            <em>"${q.questionText}"</em><br/><br/>
            <strong>Pedoman Penskoran:</strong><br/>
            <pre style="font-family:Calibri,sans-serif; font-size:10pt; white-space:pre-wrap;">${
              q.rubric ||
              `- Skor ${q.weight}: Jawaban sangat lengkap dan tepat.\n- Skor ${Math.ceil(q.weight / 2)}: Jawaban sebagian tepat.\n- Skor 0: Tidak menjawab.`
            }</pre>
          </div>
        `;
      });
    }

    content += `
      <div class="section-title" style="margin-top:20px;">III. RUMUS KONVERSI NILAI AKHIR</div>
      <div style="border:1px solid #000; padding:10px; text-align:center; font-weight:bold; background-color:#f0fdf4;">
        ${data.scoringFormula || `Nilai Akhir = (Total Skor Perolehan Siswa / ${data.header.totalMaxScore}) × 100`}
      </div>
    `;

    return content;
  };

  // Function to build Kisi-Kisi Table
  const buildKisiKisiHtml = () => {
    const titleText = `TABEL KISI-KISI PENULISAN SOAL KURIKULUM MERDEKA`;
    const subTitleText = `Mata Pelajaran: ${subject} | Kelas: ${grade} (${data.header.phase}) | Semester: ${data.header.semester} TA ${data.header.academicYear}`;
    let content = buildKopHeaderTable(titleText, subTitleText);

    content += `
      <table class="grid-table">
        <thead>
          <tr>
            <th width="5%">No</th>
            <th width="20%">Elemen / Materi</th>
            <th width="30%">Tujuan Pembelajaran (TP) / Indikator Soal</th>
            <th width="12%">Level Kognitif</th>
            <th width="15%">Bentuk Soal</th>
            <th width="8%">No. Soal</th>
            <th width="10%">Bobot</th>
          </tr>
        </thead>
        <tbody>
          ${(data.kisiKisi || [])
            .map(
              (item, idx) => `
            <tr>
              <td style="text-align:center;">${item.no || idx + 1}</td>
              <td>${item.elemen || subject}</td>
              <td>${item.indikatorSoal || item.tujuanPembelajaran || '-'}</td>
              <td style="text-align:center;"><strong>${item.levelKognitif || 'L2'}</strong></td>
              <td style="text-align:center;">${item.bentukSoal || 'Pilihan Ganda'}</td>
              <td style="text-align:center;"><strong>${item.nomorSoal || idx + 1}</strong></td>
              <td style="text-align:center;">${item.bobot || 1}</td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
    `;
    return content;
  };

  // Combine body based on section
  let htmlBody = '';
  if (section === 'paper') {
    htmlBody = buildPaperHtml();
  } else if (section === 'answerKey') {
    htmlBody = buildAnswerKeyHtml();
  } else if (section === 'kisiKisi') {
    htmlBody = buildKisiKisiHtml();
  } else {
    htmlBody = buildPaperHtml() + `<div class="page-break"></div>` + buildAnswerKeyHtml() + `<div class="page-break"></div>` + buildKisiKisiHtml();
  }

  // Wrap in complete Word HTML Document Schema
  const documentHtml = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <meta charset='utf-8'>
      <title>${titleDoc}</title>
      ${cssStyles}
    </head>
    <body>
      ${htmlBody}
    </body>
    </html>
  `;

  // Create Blob and trigger download
  const blob = new Blob(['\ufeff', documentHtml], {
    type: 'application/msword;charset=utf-8',
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
