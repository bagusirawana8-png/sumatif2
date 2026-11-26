import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas VI)
 * Mata Pelajaran: Pendidikan Agama Islam (Lingkup Materi: Halal dan Haram)
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Fikih',
    tujuanPembelajaran:
      'Peserta didik memahami pengertian halal dan haram menurut ketentuan syariat Islam.',
    indikatorSoal:
      'Disajikan pernyataan tentang hukum konsumsi dan perbuatan dalam Islam, peserta didik dapat menentukan pengertian istilah halal yang paling tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: "Al-Qur'an dan Hadis",
    tujuanPembelajaran:
      'Peserta didik memahami makna perintah mengonsumsi makanan yang halalan thayyiban dalam QS. Al-Baqarah ayat 168.',
    indikatorSoal:
      'Disajikan gambar hidangan bergizi seimbang dan rujukan QS. Al-Baqarah ayat 168, peserta didik dapat menjelaskan makna thayyib dalam makanan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Fikih',
    tujuanPembelajaran:
      'Peserta didik memahami sumber hukum penetapan halal dan haram dalam ajaran Islam.',
    indikatorSoal:
      'Disajikan pernyataan mengenai kewenangan hukum syariat, peserta didik dapat menentukan sumber hukum utama penetapan halal dan haram.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  4: {
    elemen: "Al-Qur'an dan Hadis",
    tujuanPembelajaran:
      'Peserta didik mengidentifikasi jenis makanan yang diharamkan berdasarkan QS. Al-Ma\'idah ayat 3.',
    indikatorSoal:
      'Disajikan potongan lafal QS. Al-Ma\'idah ayat 3, peserta didik dapat menentukan jenis makanan yang diharamkan dalam ayat tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Fikih',
    tujuanPembelajaran:
      'Peserta didik mampu mengenali tanda kehalalan dan keamanan pada produk makanan dan minuman kemasan.',
    indikatorSoal:
      'Disajikan gambar produk makanan/minuman kemasan berlogo halal, peserta didik dapat menentukan langkah cermat sebelum membeli produk kemasan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  6: {
    elemen: "Al-Qur'an dan Hadis",
    tujuanPembelajaran:
      'Peserta didik memahami pengecualian bangkai yang dihalalkan menurut hadis Nabi Muhammad saw.',
    indikatorSoal:
      'Disajikan ketentuan hukum bangkai dan rujukan hadis Nabi saw., peserta didik dapat menentukan dua jenis bangkai yang dihalalkan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  7: {
    elemen: "Al-Qur'an dan Hadis",
    tujuanPembelajaran:
      'Peserta didik memahami larangan mengonsumsi khamr (minuman memabukkan) dalam QS. Al-Ma\'idah ayat 90.',
    indikatorSoal:
      'Disajikan potongan lafal QS. Al-Ma\'idah ayat 90 tentang khamr, peserta didik dapat menentukan arti dan sikap yang tepat terhadap minuman keras.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Fikih',
    tujuanPembelajaran:
      'Peserta didik membedakan konsep halal zatnya (halal lidzatihi) dan halal cara memperolehnya (halal lighairihi).',
    indikatorSoal:
      'Disajikan studi kasus pembelian buah menggunakan uang hasil kecurangan timbangan, peserta didik dapat menganalisis status kehalalannya.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Fikih',
    tujuanPembelajaran:
      'Peserta didik membedakan minuman yang halal dengan minuman haram yang memabukkan serta memahami mudaratnya.',
    indikatorSoal:
      'Disajikan gambar perbandingan minuman halal dan haram, peserta didik dapat menentukan alasan utama pengharaman minuman memabukkan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Akidah',
    tujuanPembelajaran:
      'Peserta didik meyakini hikmah dan tujuan Allah Swt. menetapkan aturan halal dan haram demi kemaslahatan manusia.',
    indikatorSoal:
      'Disajikan pernyataan tentang ketetapan Allah Swt., peserta didik dapat menentukan hikmah utama disyariatkannya aturan halal dan haram.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  11: {
    elemen: "Al-Qur'an dan Hadis",
    tujuanPembelajaran:
      'Peserta didik mengidentifikasi jenis hewan yang diharamkan berdasarkan hadis tentang binatang buas bertaring dan burung bercakar tajam.',
    indikatorSoal:
      'Disajikan kandungan hadis riwayat Muslim, peserta didik dapat menentukan contoh kelompok hewan yang haram dikonsumsi.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  12: {
    elemen: "Al-Qur'an dan Hadis",
    tujuanPembelajaran:
      'Peserta didik memahami konsep perkara syubhat dan sikap hati-hati (wara\') berdasarkan hadis Nu\'man bin Basyir r.a.',
    indikatorSoal:
      'Disajikan narasi hadis tentang halal, haram, dan syubhat, peserta didik dapat mengevaluasi sikap terbaik saat menghadapi makanan syubhat.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Akhlak',
    tujuanPembelajaran:
      'Peserta didik membiasakan diri menghindari perolehan harta dan jajanan dengan cara yang haram.',
    indikatorSoal:
      'Disajikan kasus godaan menggunakan uang kas kelas tanpa izin, peserta didik dapat menentukan alasan keharamannya menurut ajaran Islam.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Fikih',
    tujuanPembelajaran:
      'Peserta didik memahami syarat dan adab penyembelihan hewan yang halal menurut syariat Islam.',
    indikatorSoal:
      'Disajikan gambar persiapan penyembelihan ayam secara syar\'i, peserta didik dapat menentukan rukun dan adab penyembelihan yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Sejarah Peradaban Islam',
    tujuanPembelajaran:
      'Peserta didik meneladani ketaatan para sahabat Nabi saw. ketika turun ayat pengharaman khamr secara mutlak di Madinah.',
    indikatorSoal:
      'Disajikan kisah sejarah turunnya QS. Al-Ma\'idah ayat 90 di Madinah, peserta didik dapat menganalisis sikap teladan para sahabat Rasulullah saw.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Fikih',
    tujuanPembelajaran:
      'Peserta didik mengidentifikasi hewan yang diharamkan karena sifat kotor/menjijikkan (khaba\'its) dan hewan dua alam.',
    indikatorSoal:
      'Disajikan rujukan QS. Al-A\'raf ayat 157 tentang khaba\'its, peserta didik dapat menentukan contoh hewan yang haram dikonsumsi.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Akhlak',
    tujuanPembelajaran:
      'Peserta didik mampu bersikap tegas menolak makanan yang mengandung campuran bahan haram dalam kehidupan sehari-hari.',
    indikatorSoal:
      'Disajikan kasus jajanan tradisional yang dicampur rhum beralkohol, peserta didik dapat menentukan sikap konsumen Muslim yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Akidah',
    tujuanPembelajaran:
      'Peserta didik memahami dampak mengonsumsi makanan dan harta haram terhadap diterimanya ibadah dan doa.',
    indikatorSoal:
      'Disajikan kisah hadis riwayat Muslim tentang seorang musafir yang berdoa namun makanannya haram, peserta didik dapat menyimpulkan pesan utamanya.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Fikih',
    tujuanPembelajaran:
      'Peserta didik menentukan kriteria lengkap makanan yang memenuhi syarat halalan thayyiban.',
    indikatorSoal:
      'Disajikan konteks penyediaan menu makan siang keluarga dan tiga opsi pernyataan, peserta didik dapat memilih semua kriteria makanan halalan thayyiban.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Akhlak',
    tujuanPembelajaran:
      'Peserta didik menerapkan sikap kehati-hatian (wara\') terhadap produk pangan olahan modern agar terhindar dari hal haram dan syubhat.',
    indikatorSoal:
      'Disajikan situasi peredaran produk pangan modern dan tiga opsi tindakan, peserta didik dapat memilih semua sikap kehati-hatian yang benar.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  21: {
    elemen: "Al-Qur'an dan Hadis",
    tujuanPembelajaran:
      'Peserta didik mengklasifikasikan berbagai jenis makanan dan minuman yang diharamkan dalam Al-Qur\'an dan Hadis.',
    indikatorSoal:
      'Disajikan tiga daftar jenis makanan dan minuman, peserta didik dapat memilih semua jenis konsumsi yang berstatus haram.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Akhlak',
    tujuanPembelajaran:
      'Peserta didik memahami keterkaitan kejujuran dalam jual beli dan cara memperoleh harta dengan kehalalan makanan.',
    indikatorSoal:
      'Disajikan gambar transaksi jujur di koperasi sekolah, peserta didik dapat menentukan kebenaran (Benar/Salah) tiga pernyataan tentang harta halal dan haram.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Fikih',
    tujuanPembelajaran:
      'Peserta didik membedakan ketentuan hukum bangkai dan darah beserta pengecualiannya dalam fikih Islam.',
    indikatorSoal:
      'Disajikan konteks diskusi fikih tentang bangkai dan darah, peserta didik dapat menentukan kebenaran (Benar/Salah) tiga pernyataan hukum.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Fikih',
    tujuanPembelajaran:
      'Peserta didik memahami syarat sah dan adab ihsan dalam penyembelihan hewan menurut Islam.',
    indikatorSoal:
      'Disajikan konteks penjelasan panitia kurban sekolah, peserta didik dapat menentukan nilai kebenaran (Benar/Salah) tiga pernyataan adab penyembelihan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  25: {
    elemen: "Al-Qur'an dan Hadis",
    tujuanPembelajaran:
      'Peserta didik membedakan makanan yang sekadar halal zatnya dengan makanan yang halalan thayyiban (baik dan menyehatkan).',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang kondisi kelayakan makanan, peserta didik dapat menentukan nilai kebenaran (Benar/Salah) prinsip halalan thayyiban.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Fikih',
    tujuanPembelajaran:
      'Peserta didik mengevaluasi kehalalan bahan tambahan pangan modern serta fungsi sertifikasi halal resmi.',
    indikatorSoal:
      'Disajikan konteks bahan tambahan pangan kemasan modern, peserta didik dapat menilai kebenaran (Benar/Salah) tiga pernyataan tentang gelatin, sertifikat halal, dan alkohol.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Fikih',
    tujuanPembelajaran:
      'Peserta didik menganalisis contoh kasus hukum halal lidzatihi dan halal lighairihi dalam keseharian.',
    indikatorSoal:
      'Disajikan tiga studi kasus perolehan dan pengolahan makanan, peserta didik dapat menilai kebenaran (Benar/Salah) status kehalalannya.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Akhlak',
    tujuanPembelajaran:
      'Peserta didik menyadari bahaya khamr, narkotika, dan zat adiktif serta membiasakan diri menjauhinya.',
    indikatorSoal:
      'Disajikan konteks pencegahan penyalahgunaan zat berbahaya bagi pelajar, peserta didik dapat menentukan kebenaran (Benar/Salah) tiga pernyataan sikap.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Sejarah Peradaban Islam',
    tujuanPembelajaran:
      'Peserta didik meneladani sikap kehati-hatian sahabat Nabi dan ulama salaf dalam menjaga kesucian makanan dan harta.',
    indikatorSoal:
      'Disajikan kisah keteladanan sahabat Abu Bakar Ash-Shiddiq r.a., peserta didik dapat menentukan kebenaran (Benar/Salah) tiga pernyataan hikmah sejarah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Akidah',
    tujuanPembelajaran:
      'Peserta didik meyakini kaidah asal kehalalan dan ketaatan terhadap aturan Allah Swt. meskipun tidak diawasi manusia.',
    indikatorSoal:
      'Disajikan prinsip keimanan pada syariat halal dan haram, peserta didik dapat menilai kebenaran (Benar/Salah) tiga pernyataan sikap beriman.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan ketentuan ${q.topic} dalam kehidupan sehari-hari.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan narasi/stimulus tentang ${q.topic}, peserta didik dapat menentukan hukum atau sikap yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes("qur'an") || t.includes('hadis') || t.includes('ayat') || t.includes('syubhat')) {
    return "Al-Qur'an dan Hadis";
  }
  if (t.includes('hikmah') || t.includes('iman') || t.includes('akidah') || t.includes('dampak')) {
    return 'Akidah';
  }
  if (
    t.includes('halal') ||
    t.includes('haram') ||
    t.includes('sembelih') ||
    t.includes('bangkai') ||
    t.includes('kemasan') ||
    t.includes('label') ||
    t.includes('fikih')
  ) {
    return 'Fikih';
  }
  if (t.includes('rasulullah') || t.includes('sahabat') || t.includes('salaf') || t.includes('sejarah')) {
    return 'Sejarah Peradaban Islam';
  }
  return 'Akhlak';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  const elemenCountMap: Record<string, number> = {};
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan ketentuan dalam konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & mengevaluasi kasus hukum',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
