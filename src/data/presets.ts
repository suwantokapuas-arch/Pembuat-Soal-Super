import { AssessmentRequest } from '../types';

export interface SubjectCPTP {
  subject: string;
  grades: {
    grade: string;
    phase: string;
    cpList: string[];
  }[];
}

export const CURRICULUM_CP_DATA: SubjectCPTP[] = [
  {
    subject: 'Bahasa Indonesia',
    grades: [
      {
        grade: 'Kelas 1',
        phase: 'Fase A',
        cpList: [
          'Membaca dan memirsa teks cerita bergambar sederhana, kata (KV, KVK), dan kalimat pendek tentang kehidupan sehari-hari.',
          'Menyimak instruksi lisan sederhana, menceritakan kembali isi bacaan, dan merespons pertanyaan lisan dengan santun.',
          'Menulis kata dan kalimat sederhana dengan kombinasi huruf kapital, spasi, dan tanda titik secara rapi.',
          'Berbicara secara santun dalam menyampaikan gagasan, keinginan, dan perasaan kepada guru atau teman sebaya.',
        ],
      },
      {
        grade: 'Kelas 2',
        phase: 'Fase A',
        cpList: [
          'Mengidentifikasi kosa kata baru, ungkapan, dan pesan moral sederhana dari teks narasi cerita rakyat/fabel.',
          'Menjelaskan perasaan tokoh dan gagasan utama dari teks bacaan fiksi serta nonfiksi bergambar.',
          'Menulis teks narasi & deskripsi pendek tentang pengalaman pribadi dengan ejaan dan tanda baca yang tepat (EYD/PUEBI).',
          'Mempresentasikan hasil pengamatan atau cerita pendek secara lisan dengan suara nyaring dan percaya diri.',
        ],
      },
      {
        grade: 'Kelas 3',
        phase: 'Fase B',
        cpList: [
          'Memahami ide pokok, informasi tersurat, dan tersirat dari teks deskripsi, narasi, dan petunjuk prosedur.',
          'Mengidentifikasi kata berimbuhan (me-, ber-) dan kosakata baru terkait kesehatan, lingkungan, serta budaya lokal.',
          'Menulis paragraf deskriptif dan naratif yang padu tentang kegiatan sekolah atau lingkungan sekitar.',
          'Berdiskusi secara aktif dengan mendengarkan pendapat teman dan menyampaikan tanggapan yang relevan.',
        ],
      },
      {
        grade: 'Kelas 4',
        phase: 'Fase B',
        cpList: [
          'Menganalisis kalimat utama, ide pokok, dan kalimat penjelas pada teks informatif (eksplanasi) dan teks cerita fiksi.',
          'Membandingkan dua teks tentang topik kebudayaan daerah atau pahlawan nasional untuk menemukan persamaan/perbedaan.',
          'Menulis karangan narasi dan cerita pengalaman dengan ragam kalimat efektif serta alur runtut (awal, tengah, akhir).',
          'Mengulas isi buku bacaan naratif/informatif (book review sederhana) dan menyampaikannya secara lisan.',
        ],
      },
      {
        grade: 'Kelas 5',
        phase: 'Fase C',
        cpList: [
          'Menganalisis unsur intrinsik teks sastra/cerpen (tokoh, perwatakan, alur, latar, sudut pandang, dan amanat).',
          'Mengidentifikasi fakta dan opini serta gagasan pendukung dari teks eksplanasi ilmiah populer dan media massa.',
          'Menulis teks prosedur kompleks dan teks laporan hasil pengamatan (LHO) dengan struktur dan kebahasaan yang benar.',
          'Mewawancarai narasumber dan menyampaikan hasil wawancara dalam bentuk laporan naratif/presentasi.',
        ],
      },
      {
        grade: 'Kelas 6',
        phase: 'Fase C',
        cpList: [
          'Evaluasi dan refleksi kritis pesan, argumen, dan sudut pandang penulis dalam teks pidato, artikel berita, dan teks persuasi.',
          'Membandingkan gaya bahasa (majas, ungkapan) dan efektivitas struktur kalimat pada berbagai jenis teks.',
          'Menulis teks argumentasi, teks tanggapan kritis, serta surat resmi/pribadi dengan ragam bahasa baku dan santun.',
          'Melakukan presentasi atau pidato singkat dengan gestur, artikulasi, dan intonasi yang persuasif dan komunikatif.',
        ],
      },
    ],
  },
  {
    subject: 'Matematika',
    grades: [
      {
        grade: 'Kelas 1',
        phase: 'Fase A',
        cpList: [
          'Bilangan s.d. 20: Membilang, membaca, menulis, mengurutkan, dan melakukan penjumlahan/pengurangan bilangan cacah.',
          'Geometri: Mengenal dan mengelompokkan bangun datar (segitiga, segiempat, lingkaran) & bangun ruang sederhana (kubus, tabung, bola).',
          'Pengukuran: Membandingkan dan mengurutkan panjang, berat, dan waktu menggunakan satuan tidak baku (jengkal, depa, kelereng).',
          'Analisis Data: Mengelompokkan benda berdasarkan atribut tertentu dan menyajikannya dalam turus atau gambar sederhana.',
        ],
      },
      {
        grade: 'Kelas 2',
        phase: 'Fase A',
        cpList: [
          'Bilangan Cacah s.d. 100: Memahami nilai tempat (ratusan, puluhan, satuan), penjumlahan dan pengurangan bersusun.',
          'Konsep Dasar Perkalian & Pembagian: Memahami perkalian sebagai penjumlahan berulang dan pembagian sebagai pengurangan berulang.',
          'Pengukuran Satuan Baku: Mengukur panjang (cm, m) dan berat (gram, kg) benda menggunakan alat ukur baku.',
          'Geometri & Data: Mengidentifikasi sisi, sudut, dan titik sudut bangun datar serta menyajikan data dalam piktogram.',
        ],
      },
      {
        grade: 'Kelas 3',
        phase: 'Fase B',
        cpList: [
          'Bilangan Cacah s.d. 1.000: Operasi hitung campuran penjumlahan, pengurangan, perkalian, dan pembagian kontekstual.',
          'Pecahan Sederhana: Memahami pecahan (1/2, 1/3, 1/4, 1/8) menggunakan benda konkret, gambar, dan garis bilangan.',
          'Geometri & Pengukuran: Menghitung keliling dan luas bangun datar sederhana (persegi, persegi panjang) dengan satuan tidak baku dan baku.',
          'Waktu dan Uang: Menghitung durasi waktu (jam, menit) serta menyelesaikan masalah nilai mata uang dalam kehidupan sehari-hari.',
        ],
      },
      {
        grade: 'Kelas 4',
        phase: 'Fase B',
        cpList: [
          'Bilangan Cacah s.d. 10.000: Memahami nilai tempat, pecahan senilai, pecahan campuran, dan desimal sederhana.',
          'Geometri & Sudut: Mengukur besar sudut menggunakan busur derajat serta menghitung keliling dan luas segi banyak.',
          'Pola Gambar dan Pola Bilangan: Mengidentifikasi dan memprediksi pola gambar atau pola bilangan membesar dan mengecil.',
          'Analisis Data & Statistika: Menyajikan, membaca, dan menganalisis data dalam bentuk tabel frekuensi dan diagram batang.',
        ],
      },
      {
        grade: 'Kelas 5',
        phase: 'Fase C',
        cpList: [
          'Operasi Hitung Pecahan & Desimal: Penjumlahan, pengurangan, perkalian, dan pembagian pecahan biasa, campuran, desimal, dan persen.',
          'Geometri Bangun Ruang: Menganalisis jaring-jaring kubus dan balok serta menghitung volume (V = p x l x t) dan luas permukaan.',
          'Rasio, Proporsi & Skala: Menyelesaikan masalah perbandingan senilai dan menggunakan skala pada peta/denah.',
          'Sistem Koordinat: Menentukan posisi titik dan bangun pada bidang koordinat Kartesius kuadran I.',
        ],
      },
      {
        grade: 'Kelas 6',
        phase: 'Fase C',
        cpList: [
          'Bilangan Bulat Negatif & Positif: Memahami letak pada garis bilangan dan melakukan operasi hitung penjumlahan, pengurangan, perkalian, pembagian.',
          'Geometri Lingkaran: Mengidentifikasi unsur-unsur lingkaran (jari-jari, diameter, juring, tembereng) serta menghitung keliling dan luas lingkaran.',
          'Volume Bangun Ruang Gabungan: Menghitung volume dan luas permukaan prisma, tabung, limas, kerucut, dan bola.',
          'Statistika Data Tunggal: Memahami dan menghitung nilai rerata (mean), nilai tengah (median), dan modus data tunggal.',
        ],
      },
    ],
  },
  {
    subject: 'IPAS (Science & Social)',
    grades: [
      {
        grade: 'Kelas 1',
        phase: 'Fase A',
        cpList: [
          'Mengenal Panca Indra dan Tubuhku: Mengidentifikasi nama dan fungsi organ panca indra serta cara merawat kebersihan diri.',
          'Lingkungan Sekitar & Alam: Mengamati jenis-jenis tumbuhan dan hewan di sekitar rumah/sekolah serta membedakan siang dan malam.',
          'Silsilah Keluarga & Peranku: Mengenal anggota keluarga, identitas diri, dan aturan saling menyayangi di rumah.',
        ],
      },
      {
        grade: 'Kelas 2',
        phase: 'Fase A',
        cpList: [
          'Benda Padat dan Cair di Sekitarku: Mengidentifikasi wujud benda, perubahan bentuk sederhana, dan kegunaannya dalam kehidupan sehari-hari.',
          'Denah & Lingkungan Tetangga: Membaca denah sederhana rumah/sekolah serta mengenal peran profesi di lingkungan sekitar.',
          'Siklus Pertumbuhan Makhluk Hidup: Mengamati tahap pertumbuhan tanaman dari biji dan siklus hidup hewan peliharaan.',
        ],
      },
      {
        grade: 'Kelas 3',
        phase: 'Fase B',
        cpList: [
          'Wujud Zat dan Perubahannya: Menganalisis sifat benda padat, cair, gas serta perubahan wujud (mencair, membeku, menguap, mengembun, menyublim).',
          'Siklus Hidup Makhluk Hidup: Membandingkan siklus hidup hewan (metamorfosis sempurna dan tidak sempurna) serta upaya pelestariannya.',
          'Peta & Pemanfaatan Alam Lokal: Membaca peta lingkungan setempat, kenampakan alam (daratan, perairan), dan sumber daya alam sekitar.',
        ],
      },
      {
        grade: 'Kelas 4',
        phase: 'Fase B',
        cpList: [
          'Tumbuhan Sumber Kehidupan: Menganalisis proses fotosintesis, bagian-bagian tumbuhan, dan cara perkembangbiakannya.',
          'Wujud Energi & Transformasinya: Memahami bentuk-bentuk energi (bunyi, cahaya, panas, listrik, gerak) dan perubahannya dalam alat sehari-hari.',
          'Keanekaragaman Hayati & Budaya Daerah: Mengidentifikasi kekayaan budaya nusantara, bentang alam, serta kegiatan ekonomi masyarakat lokal.',
        ],
      },
      {
        grade: 'Kelas 5',
        phase: 'Fase C',
        cpList: [
          'Harmoni dalam Ekosistem: Menganalisis hubungan rantai makanan, jaring-jaring makanan, transfer energi, dan dampak ketidakseimbangan ekosistem.',
          'Melihat karena Cahaya, Mendengar karena Bunyi: Memahami sifat-sifat cahaya (merambat lurus, dipantulkan, dibiaskan) dan bunyi serta organ indra terkait.',
          'Sistem Organ Manusia & Kesehatan: Menganalisis sistem pernapasan dan pencernaan manusia serta cara menjaga kesehatan organ tubuh.',
        ],
      },
      {
        grade: 'Kelas 6',
        phase: 'Fase C',
        cpList: [
          'Sistem Tata Surya & Gerak Bumi-Bulan: Menganalisis sistem tata surya, akibat rotasi dan revolusi bumi (siang-malam, gerhana, musim, zona waktu).',
          'Sistem Organ Tubuh & Pubertas: Menganalisis sistem gerak (rangka, otot) dan tahapan perkembangan remaja (pubertas & kesehatan reproduksi).',
          'Energi Terbarukan & Kelestarian Bumi: Menganalisis krisis energi, pemanfaatan energi terbarukan (panel surya, angin, air), dan aksi ramah lingkungan.',
        ],
      },
    ],
  },
  {
    subject: 'Pendidikan Pancasila',
    grades: [
      {
        grade: 'Kelas 1',
        phase: 'Fase A',
        cpList: [
          'Simbol & Sila Pancasila: Mengenal lambang Garuda Pancasila, simbol sila ke-1 sampai ke-5, dan pembiasaan doa/sikap santun.',
          'Aturan di Rumah & Sekolah: Mengidentifikasi tata tertib dan aturan sederhana serta melaksanakannya dengan bimbingan.',
          'Identitas & Kebhinekaan Diri: Mengenal identitas diri, ciri fisik, bahasa keluarga, dan kebiasaan baik di lingkungan rumah.',
        ],
      },
      {
        grade: 'Kelas 2',
        phase: 'Fase A',
        cpList: [
          'Penerapan Nilai Pancasila: Menunjukkan sikap saling tolong-menolong, berbagi, dan jujur sesuai nilai-nilai Pancasila di sekolah.',
          'Kesepakatan & Hak-Kewajiban: Melaksanakan aturan kelas bersama dan memahami pentingnya mendengarkan orang lain saat berbicara.',
          'Menghargai Keberagaman Teman: Menerima perbedaan suku, agama, dan latar belakang teman sebaya dalam permainan kelompok.',
        ],
      },
      {
        grade: 'Kelas 3',
        phase: 'Fase B',
        cpList: [
          'Makna Sila-sila Pancasila: Memahami simbol dan keterhubungan nilai-nilai Pancasila dalam kehidupan sehari-hari di masyarakat.',
          'Hak dan Kewajiban Warga Sekolah: Menganalisis pelaksanaan hak dan kewajiban sebagai siswa, anggota keluarga, dan tetangga.',
          'Gotong Royong & Musyawarah Sederhana: Mempraktikkan kebiasaan gotong royong dan keputusan bersama secara bermusyawarah.',
        ],
      },
      {
        grade: 'Kelas 4',
        phase: 'Fase B',
        cpList: [
          'Penerapan Pancasila di Masyarakat: Menganalisis contoh sikap positif sesuai sila Pancasila dalam memecahkan masalah lingkungan.',
          'Norma dan Aturan Masyarakat: Menjelaskan jenis-jenis norma (agama, kesopanan, kesusilaan, hukum) dan akibat pelanggarannya.',
          'Keanekaragaman Suku & Budaya Indonesia: Menganalisis semboyan Bhinneka Tunggal Ika serta menghargai tradisi budaya nusantara.',
        ],
      },
      {
        grade: 'Kelas 5',
        phase: 'Fase C',
        cpList: [
          'Pancasila Dasar Negara & Pandangan Hidup: Menganalisis fungsi Pancasila dan sejarah perumusan oleh para pendiri bangsa.',
          'Sikap Keadilan & Toleransi Beragama: Meneladani sikap toleransi antarumat beragama dan gotong royong dalam menjaga persatuan NKRI.',
          'Peran dan Tanggung Jawab Warga Negara: Menganalisis hak, kewajiban, dan tanggung jawab sosial sebagai warga negara Indonesia.',
        ],
      },
      {
        grade: 'Kelas 6',
        phase: 'Fase C',
        cpList: [
          'Pancasila sebagai Kepribadian Bangsa: Menganalisis implementasi nilai Pancasila dalam kehidupan berbangsa dan bernegara.',
          'Musyawarah Mufakat & Demokrasi Pancasila: Mempraktikkan tata cara musyawarah mufakat, menghargai pendapat mayoritas/minoritas secara bijak.',
          'Norma Hukum & Keutuhan NKRI: Menganalisis hierarki aturan hukum sederhana dan pentingnya menjaga keutuhan wilayah NKRI.',
        ],
      },
    ],
  },
  {
    subject: 'Seni Budaya & Prakarya',
    grades: [
      {
        grade: 'Kelas 1',
        phase: 'Fase A',
        cpList: [
          'Seni Rupa dasar: Mengenal dan mengidentifikasi garis (lurus, lengkung), warna primer (merah, kuning, biru), dan bentuk geometris.',
          'Seni Musik & Bunyi: Membedakan sumber bunyi alam dan buatan serta menirukan pola irama sederhana lagu anak-anak.',
          'Seni Tari & Gerak: Mempraktikkan gerak tubuh berirama sesuai tempo lagu (cepat, lambat) dan menirukan gerak hewan/tumbuhan.',
        ],
      },
      {
        grade: 'Kelas 2',
        phase: 'Fase A',
        cpList: [
          'Seni Rupa 2D/3D & Kriya: Membuat karya cetak, kolase, dan bentuk 3D sederhana dari bahan bekas/alam (daun, lempung, kardus).',
          'Seni Musik Ritmis: Memainkan alat musik ritmis sederhana (tepuk tangan, marakas, tamborin) mengiringi lagu nasional/daerah.',
          'Seni Tari Daerah: Menggabungkan gerak tari daerah sederhana dengan pola lantai dasar secara berpasangan atau kelompok.',
        ],
      },
      {
        grade: 'Kelas 3',
        phase: 'Fase B',
        cpList: [
          'Seni Rupa Tekstur & Pola: Eksplorasi elemen seni rupa (tekstur, bidang, pola simetris) dalam gambar imajinatif dan kerajinan tangan.',
          'Seni Musik Notasi & Nada: Membaca notasi angka sederhana dan menyanyikan lagu daerah/nasional dengan intonasi yang tepat.',
          'Seni Tari Kreasi: Memperagakan dinamika gerak tari kreasi (kuat-lembut) dengan ruang gerak dan iringan musik daerah.',
        ],
      },
      {
        grade: 'Kelas 4',
        phase: 'Fase B',
        cpList: [
          'Seni Rupa Ragam Hias Nusantara: Menganalisis prinsip proporsi, keseimbangan, dan ragam hias motif daerah pada karya kriya.',
          'Seni Musik Melodis: Memainkan instrumen melodis sederhana (pianika/rekorder) dengan teknik tiup/tekan yang benar dalam ansambel.',
          'Seni Tari Tradisional: Menganalisis makna simbolis gerak dan busana tari tradisional nusantara serta mementaskannya secara santun.',
        ],
      },
      {
        grade: 'Kelas 5',
        phase: 'Fase C',
        cpList: [
          'Seni Rupa 3D & Teknik Butsir/Cetakan: Merancang karya patung/maket 3D dengan teknik mengukir, membusir, atau merakit bahan daur ulang.',
          'Seni Musik Tangga Nada Diatonis: Memahami tangga nada diatonis mayor dan minor serta mengaransemen iringan musik lagu daerah sederhana.',
          'Seni Tari kelompok & Cerita Rakyat: Merancang dan memperagakan koreografi tari kelompok berbasis cerita legenda atau mitos nusantara.',
        ],
      },
      {
        grade: 'Kelas 6',
        phase: 'Fase C',
        cpList: [
          'Seni Rupa Modern & Apresiasi Pameran: Merancang tata pameran seni rupa sekolah serta membuat karya ekspresif campuran (mixed media).',
          'Seni Musik Campuran (Ansambel): Bermain musik ansambel campuran (ritmis & melodis) membawakan lagu nasional/populer secara terpadu.',
          'Pertunjukan Seni Terpadu (Teater/Tari/Prakarya): Mengolaborasikan karya seni rupa, musik, tari, dan drama dalam pementasan pertunjukan sekolah.',
        ],
      },
    ],
  },
  {
    subject: 'PJOK',
    grades: [
      {
        grade: 'Kelas 1',
        phase: 'Fase A',
        cpList: [
          'Gerak Dasar Lokomotor & Non-Lokomotor: Mempraktikkan pola gerak jalan, lari, lompat, membungkuk, dan memutar badan dengan seimbang.',
          'Gerak Manipulatif Dasar: Mempraktikkan gerak melempar, menangkap, dan menendang bola besar secara aman.',
          'Kesehatan Diri: Memahami cara menjaga kebersihan anggota tubuh (tangan, kaki, gigi, rambut) dan memilih pakaian bersih.',
        ],
      },
      {
        grade: 'Kelas 2',
        phase: 'Fase A',
        cpList: [
          'Kombinasi Gerak Dasar Permainan: Mempraktikkan kombinasi gerak lokomotor, non-lokomotor, dan manipulatif dalam permainan tradisional.',
          'Senam Lantai & Keseimbangan: Mempraktikkan gerak bertumpu, bergantung, keseimbangan (sikap lilin/kapal terbang), dan guling sederhana.',
          'Gizi Seimbang & Makanan Sehat: Memahami jenis makanan sehat bergizi seimbang (4 sehat 5 sempurna) dan manfaat minum air putih.',
        ],
      },
      {
        grade: 'Kelas 3',
        phase: 'Fase B',
        cpList: [
          'Permainan Bola Besar & Kecil: Mempraktikkan variasi gerak dasar menendang/menggiring bola (sepak bola) dan memukul bola (kasti).',
          'Senam Ritmik & Kebugaran Jasmani: Mempraktikkan langkah kaki dan ayunan lengan berirama serta latihan kekuatan daya tahan tubuh.',
          'Kesehatan Lingkungan & Kebersihan: Memahami cara menjaga kebersihan lingkungan rumah/sekolah dan pencegahan penyakit menular.',
        ],
      },
      {
        grade: 'Kelas 4',
        phase: 'Fase B',
        cpList: [
          'Atletik & Bela Diri Tradisional: Mempraktikkan variasi gerak jalan cepat, lari jarak pendek, lompat jauh, serta kuda-kuda pencak silat.',
          'Aktivitas Renang & Keselamatan Air: Mempraktikkan gerak meluncur, mengapung, dan gaya dada serta aturan keselamatan di kolam renang.',
          'Kesehatan Reproduksi Dasar: Memahami cara menjaga kebersihan alat reproduksi dan pakaian dalam secara mandiri dan benar.',
        ],
      },
      {
        grade: 'Kelas 5',
        phase: 'Fase C',
        cpList: [
          'Kombinasi Gerak Spesifik Olahraga Beregu: Mempraktikkan kombinasi passing, dribbling, shooting pada sepak bola, basket, atau bulu tangkis.',
          'Latihan Kebugaran Jasmani: Menganalisis dan mempraktikkan bentuk latihan kekuatan, daya tahan, kelentukan, dan kecepatan jasmani.',
          'Bahaya NAPZA & Merokok: Memahami dampak buruk rokok, minuman keras, dan obat terlarang (NAPZA) bagi kesehatan tubuh.',
        ],
      },
      {
        grade: 'Kelas 6',
        phase: 'Fase C',
        cpList: [
          'Taktik & Strategi Gerak Kompleks: Menganalisis dan menerapkan kombinasi gerak permainan bola besar, bola kecil, dan olahraga atletik.',
          'Rangkaian Senam Lantai & Ritmik: Mempraktikkan rangkaian guling depan, guling belakang, lenting badan, dan senam irama terpadu.',
          'Pertolongan Pertama (P3K) & Kesehatan Remaja: Memahami langkah penanganan pertama pada cedera ringan (pingsan, kram, luka) dan gaya hidup sehat.',
        ],
      },
    ],
  },
  {
    subject: 'Pendidikan Agama & Budi Pekerti',
    grades: [
      {
        grade: 'Kelas 1',
        phase: 'Fase A',
        cpList: [
          'Mengenal Tuhan & Kitab Suci: Memahami rukun iman/kepercayaan, mengenal huruf hijaiyah/kitab suci, dan doa harian sebelum/sesudah kegiatan.',
          'Kasih Sayang & Perilaku Terpuji: Menunjukkan sikap kasih sayang kepada sesama makhluk ciptaan Tuhan dan membiasakan kata maaf, tolong, terima kasih.',
          'Tata Cara Bersuci & Ibadah: Mempraktikkan tata cara bersuci (wudu/pembersihan diri) dan sikap berdoa yang khusyuk.',
        ],
      },
      {
        grade: 'Kelas 2',
        phase: 'Fase A',
        cpList: [
          'Akhlak Mulia kepada Orang Tua & Guru: Menunjukkan sikap patuh, santun, dan hormat kepada orang tua, guru, dan tetangga.',
          'Kisah Teladan Tokoh Agama: Memahami cerita singkat keteladanan para nabi/tokoh agama dalam bersikap jujur dan sabar.',
          'Ibadah Harian & Kebersihan: Mempraktikkan bacaan dan gerakan ibadah harian serta menjaga kebersihan tempat tinggal dan sekolah.',
        ],
      },
      {
        grade: 'Kelas 3',
        phase: 'Fase B',
        cpList: [
          'Pemahaman Ayat/Kitab Suci Pilihan: Membaca dan memahami arti surat-surat pendek atau ayat pilihan dengan tajwid/pelafalan yang benar.',
          'Sikap Kerja Sama & Menghargai Perbedaan: Menumbuhkan sikap saling menghargai antarpemeluk agama dan tolong-menolong tanpa membeda-bedakan.',
          'Kisah Nabi/Tokoh Agama & Hikmahnya: Menganalisis sikap keteladanan para nabi/sahabat dalam menghadapi ujian hidup.',
        ],
      },
      {
        grade: 'Kelas 4',
        phase: 'Fase B',
        cpList: [
          'Hukum Bacaan & Makna Kitab Suci: Menganalisis hukum bacaan dan pesan pokok surat pilihan terkait persaudaraan dan kepedulian sosial.',
          'Mengenal Hari Akhir & Takdir: Memahami makna beriman kepada hari akhir, qada, dan qadar dalam pembentukan karakter taat.',
          'Ibadah Wajib & Zakat/Derma: Memahami tata cara pelaksanaan ibadah wajib, salat berjamaah/doa bersama, serta nilai berbagi melalui zakat/infaq.',
        ],
      },
      {
        grade: 'Kelas 5',
        phase: 'Fase C',
        cpList: [
          'Pesan Moral Ayat/Kitab Suci Pilihan: Menganalisis kandungan ayat/surat pilihan tentang toleransi, moderasi beragama, dan persaudaraan sesama manusia.',
          'Pengampunan & Keadilan Sosial: Menganalisis konsep bertobat, memaafkan kesalahan orang lain, dan bersikap adil dalam bermasyarakat.',
          'Kisah Perjuangan Tokoh Agama: Meneladani nilai-nilai keteguhan iman, kejujuran, dan kebijaksanaan tokoh agama dalam sejarah.',
        ],
      },
      {
        grade: 'Kelas 6',
        phase: 'Fase C',
        cpList: [
          'Pengamalan Kitab Suci dalam Kehidupan: Menerapkan ayat-ayat hukum dan ajaran moral kitab suci dalam memecahkan masalah sehari-hari.',
          'Moderasi Beragama & Kebhinekaan: Menunjukkan sikap mawas diri, menghormati perayaan hari besar agama lain, dan menjaga perdamaian.',
          'Perilaku Istikamah & Mawas Diri: Membiasakan sikap jujur, bertanggung jawab, dan istikamah dalam menuntut ilmu dan berbakti kepada bangsa.',
        ],
      },
    ],
  },
];


export interface PresetItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  request: AssessmentRequest;
}

export const PRESET_ASSESSMENTS: PresetItem[] = [
  {
    id: 'ipas_kelas5_hots',
    title: 'STS IPAS Kelas 5: Ekosistem & Rantai Makanan',
    badge: 'HOTS + Literasi Data',
    description: 'Soal berbasis teks narasi ekosistem hutan dan diagram rantai makanan untuk menguji penalaran L3.',
    request: {
      schoolName: 'SD Negeri Nusantara 01',
      subject: 'IPAS (Science & Social)',
      gradeLevel: 'Kelas 5',
      semester: 'Ganjil (1)',
      academicYear: '2026/2027',
      assessmentType: 'Sumatif Lingkup Materi (STS)',
      durationMinutes: 60,
      learningObjectives: 'Menganalisis hubungan antar makhluk hidup dalam ekosistem (rantai makanan, jaring-jaring makanan) dan dampak kepunahan salah satu populasi.',
      cognitiveLevelDistribution: {
        l1Percentage: 20,
        l2Percentage: 40,
        l3Percentage: 40,
      },
      useLiteracyStimulus: true,
      stimulusTopic: 'Cerita pengamatan ekosistem sawah dan tabel populasi tikus, ular, dan burung hantu.',
      optionsCount: 4,
      questionConfigs: {
        pg: { type: 'pg', label: 'Pilihan Ganda', count: 5, weight: 1, description: '1 jawaban benar' },
        pg_kompleks: { type: 'pg_kompleks', label: 'Pilihan Ganda Kompleks', count: 3, weight: 2, description: 'Pilih lebih dari 1 jawaban benar' },
        isian: { type: 'isian', label: 'Isian Singkat', count: 3, weight: 2, description: 'Jawaban singkat & tepat' },
        uraian: { type: 'uraian', label: 'Uraian/Essay', count: 2, weight: 5, description: 'Langkah penjelasan runtut' },
      },
      additionalInstructions: 'Sertakan contoh kasus nyata penggunaan pestisida berlebih dan dampaknya pada rantai makanan.',
    },
  },
  {
    id: 'bindo_kelas4_literasi',
    title: 'Literasi Membaca Bahasa Indonesia Kelas 4',
    badge: 'Fase B - Literasi Cerita',
    description: 'Mengukur pemahaman ide pokok, pesan moral, dan kosa kata baru melalui teks cerita fabel/budaya.',
    request: {
      schoolName: 'SD Melati Indah',
      subject: 'Bahasa Indonesia',
      gradeLevel: 'Kelas 4',
      semester: 'Ganjil (1)',
      academicYear: '2026/2027',
      assessmentType: 'Asesmen Formatif (Ulangan Harian)',
      durationMinutes: 45,
      learningObjectives: 'Menganalisis unsur intrinsik teks cerita, menemukan ide pokok paragraf, serta membedakan kalimat utama dan penjelas.',
      cognitiveLevelDistribution: {
        l1Percentage: 30,
        l2Percentage: 50,
        l3Percentage: 20,
      },
      useLiteracyStimulus: true,
      stimulusTopic: 'Teks fabel cerita Kancil, Kerbau, dan Buaya di tepi sungai.',
      optionsCount: 4,
      questionConfigs: {
        pg: { type: 'pg', label: 'Pilihan Ganda', count: 5, weight: 1, description: '1 jawaban benar' },
        pg_kompleks: { type: 'pg_kompleks', label: 'Pilihan Ganda Kompleks', count: 2, weight: 2, description: 'Centang pernyataan yang benar' },
        isian: { type: 'isian', label: 'Isian Singkat', count: 3, weight: 2, description: 'Isi kata kunci' },
        uraian: { type: 'uraian', label: 'Uraian/Essay', count: 1, weight: 5, description: 'Penjelasan pesan moral' },
      },
      additionalInstructions: 'Bahasa komunikatif dan mudah dipahami anak kelas 4 SD.',
    },
  },
  {
    id: 'matematika_kelas2_numerasi',
    title: 'Numerasi Matematika Kelas 2 (Fase A)',
    badge: 'Fase A - Numerasi Kontekstual',
    description: 'Soal cerita konteks sehari-hari (belanja di kantin, mengelompokkan benda) untuk Kelas 2 SD.',
    request: {
      schoolName: 'SD Cerdas Bangsa',
      subject: 'Matematika',
      gradeLevel: 'Kelas 2',
      semester: 'Ganjil (1)',
      academicYear: '2026/2027',
      assessmentType: 'Asesmen Formatif (Ulangan Harian)',
      durationMinutes: 40,
      learningObjectives: 'Menyelesaikan masalah penjumlahan dan pengurangan bilangan cacah sampai 100 dalam kehidupan sehari-hari.',
      cognitiveLevelDistribution: {
        l1Percentage: 40,
        l2Percentage: 40,
        l3Percentage: 20,
      },
      useLiteracyStimulus: true,
      stimulusTopic: 'Cerita Siti belanja buah apel dan jeruk di pasar bersama Ibu.',
      optionsCount: 3, // Kelas 2 uses A, B, C options
      questionConfigs: {
        pg: { type: 'pg', label: 'Pilihan Ganda', count: 4, weight: 1, description: 'Pilih A, B, atau C' },
        pg_kompleks: { type: 'pg_kompleks', label: 'Pilihan Ganda Kompleks', count: 2, weight: 2, description: 'Centang 2 jawaban benar' },
        isian: { type: 'isian', label: 'Isian Singkat', count: 3, weight: 2, description: 'Hitung dan tulis angka' },
        uraian: { type: 'uraian', label: 'Uraian/Essay', count: 1, weight: 4, description: 'Tuliskan cara menghitung' },
      },
      additionalInstructions: 'Gunakan Bahasa Indonesia yang singkat, ramah anak, dan angka di bawah 100.',
    },
  },
  {
    id: 'pancasila_kelas6_sas',
    title: 'Sumatif Akhir Semester Pendidikan Pancasila Kelas 6',
    badge: 'Fase C - Nilai Pancasila',
    description: 'Evaluasi penerapan sila Pancasila, kewajiban warga negara, dan musyawarah di lingkungan masyarakat.',
    request: {
      schoolName: 'SD Harapan Utama',
      subject: 'Pendidikan Pancasila',
      gradeLevel: 'Kelas 6',
      semester: 'Ganjil (1)',
      academicYear: '2026/2027',
      assessmentType: 'Sumatif Akhir Semester (SAS/PAS)',
      durationMinutes: 75,
      learningObjectives: 'Menganalisis keterhubungan nilai Sila Pancasila dalam kehidupan bermasyarakat dan memecahkan konflik dengan musyawarah mufakat.',
      cognitiveLevelDistribution: {
        l1Percentage: 20,
        l2Percentage: 50,
        l3Percentage: 30,
      },
      useLiteracyStimulus: true,
      stimulusTopic: 'Kisah warga Desa Sukamaju mengadakan gotong royong membenahi jembatan desa.',
      optionsCount: 4,
      questionConfigs: {
        pg: { type: 'pg', label: 'Pilihan Ganda', count: 6, weight: 1, description: 'Pilih 1 jawaban benar' },
        pg_kompleks: { type: 'pg_kompleks', label: 'Pilihan Ganda Kompleks', count: 3, weight: 2, description: 'Pilih beberapa jawaban tepat' },
        isian: { type: 'isian', label: 'Isian Singkat', count: 4, weight: 2, description: 'Isi nilai/prinsip yang sesuai' },
        uraian: { type: 'uraian', label: 'Uraian/Essay', count: 2, weight: 5, description: 'Analisis dan tanggapan sikap' },
      },
      additionalInstructions: 'Sertakan contoh kasus penerapan nilai Sila ke-3, 4, dan 5 Pancasila.',
    },
  },
];
