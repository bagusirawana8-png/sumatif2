import { Question } from '../types';
import imgLabelKemasan from '../assets/images/halal_label_kemasan_1795665922436.jpg';
import imgMakananThayyib from '../assets/images/halal_makanan_thayyib_1795665922797.jpg';
import imgPenyembelihanSyari from '../assets/images/halal_penyembelihan_syari_1795665922400.jpg';
import imgMinumanTerlarang from '../assets/images/haram_minuman_terlarang_1795665923846.jpg';
import imgMuamalahJujur from '../assets/images/halal_muamalah_jujur_1795665924291.jpg';

export const INITIAL_QUESTIONS: Question[] = [
  // =========================================================================
  // 1. PILIHAN GANDA (18 SOAL - MASING-MASING 4 OPSI JAWABAN)
  // =========================================================================
  {
    id: 1,
    type: 'pg',
    topic: 'Pengertian Halal dan Haram',
    elemen: 'Fikih',
    difficulty: 'Mudah',
    text: 'Dalam ajaran Islam, setiap makanan, minuman, dan perbuatan memiliki ketentuan hukum. Pengertian "halal" menurut istilah syariat Islam yang paling tepat adalah...',
    options: [
      { id: 'A', text: 'Segala sesuatu yang dilarang keras untuk dikonsumsi atau dilakukan' },
      { id: 'B', text: 'Segala sesuatu yang diperbolehkan oleh syariat Islam untuk dikonsumsi, digunakan, atau dilakukan' },
      { id: 'C', text: 'Sesuatu yang masih diragukan apakah boleh atau tidak untuk dimakan' },
      { id: 'D', text: 'Makanan yang hanya boleh dikonsumsi ketika sedang sakit atau dalam perjalanan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Secara istilah fikih, halal berasal dari kata "halla" yang berarti lepas atau tidak terikat, yakni segala sesuatu yang diperbolehkan dan dibenarkan oleh syariat Islam.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Makanan Halal dan Thayyib',
    elemen: "Al-Qur'an dan Hadis",
    difficulty: 'Mudah',
    image: imgMakananThayyib,
    imageCaption: 'Ilustrasi hidangan bergizi seimbang yang memenuhi prinsip halalan thayyiban.',
    text: 'Perhatikan gambar di atas!\nDalam QS. Al-Baqarah ayat 168, Allah Swt. memerintahkan manusia untuk mengonsumsi makanan yang "halalan thayyiban". Maksud dari kata "thayyib" seperti yang tampak pada hidangan bergizi di atas adalah...',
    options: [
      { id: 'A', text: 'Makanan yang mahal harganya dan berasal dari restoran mewah' },
      { id: 'B', text: 'Makanan yang baik, suci, bersih, sehat, bergizi, dan tidak membahayakan tubuh' },
      { id: 'C', text: 'Makanan yang dimasak dengan sangat pedas dan mengandung banyak pewarna' },
      { id: 'D', text: 'Makanan yang diperoleh tanpa harus bekerja terlebih dahulu' },
    ],
    correctAnswer: 'B',
    explanation:
      'Halalan thayyiban berarti halal menurut aturan syariat Islam dan thayyib (baik, bersih, higienis, bergizi, serta menyehatkan bagi jasmani dan rohani).',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Sumber Hukum Halal dan Haram',
    elemen: 'Fikih',
    difficulty: 'Sedang',
    text: 'Penetapan suatu benda atau perbuatan berstatus halal atau haram tidak boleh dilakukan secara sembarangan menurut keinginan manusia. Sumber hukum utama yang menjadi dasar penetapan halal dan haram dalam Islam adalah...',
    options: [
      { id: 'A', text: 'Kebiasaan masyarakat dan tren media sosial masa kini' },
      { id: 'B', text: 'Al-Qur\'an, Hadis Nabi Muhammad saw., serta ijtihad para ulama yang berpedoman pada keduanya' },
      { id: 'C', text: 'Keinginan penjual makanan agar dagangannya cepat laku' },
      { id: 'D', text: 'Iklan produk yang menampilkan artis terkenal' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kewenangan menetapkan halal dan haram adalah hak Allah Swt. dan Rasul-Nya yang termaktub dalam Al-Qur\'an dan Hadis, kemudian dijelaskan oleh para ulama melalui ijtihad terhadap persoalan baru.',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Makanan Haram dalam QS. Al-Ma\'idah Ayat 3',
    elemen: "Al-Qur'an dan Hadis",
    difficulty: 'Sedang',
    text: 'Allah Swt. berfirman dalam QS. Al-Ma\'idah ayat 3: "Hurrimat \'alaikumul maitatu wad-damu wa lahmul khinziri..." Potongan ayat tersebut menjelaskan bahwa umat Islam diharamkan untuk mengonsumsi...',
    options: [
      { id: 'A', text: 'Bangkai, darah yang mengalir, dan daging babi' },
      { id: 'B', text: 'Ikan laut, belalang, dan daging sapi yang disembelih' },
      { id: 'C', text: 'Sayuran hijau, buah-buahan, dan madu lebah' },
      { id: 'D', text: 'Susu sapi segar, kurma, dan roti gandum' },
    ],
    correctAnswer: 'A',
    explanation:
      'QS. Al-Ma\'idah ayat 3 secara tegas mengharamkan bangkai (al-maitah), darah (ad-dam), daging babi (lahmul khinzir), serta hewan yang disembelih atas nama selain Allah.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Mengenali Label Halal pada Kemasan',
    elemen: 'Fikih',
    difficulty: 'Mudah',
    image: imgLabelKemasan,
    imageCaption: 'Ilustrasi berbagai produk makanan dan minuman kemasan dengan logo halal resmi.',
    text: 'Perhatikan gambar di atas!\nKetika membeli makanan atau minuman kemasan di minimarket atau kantin, langkah paling bijak yang harus dilakukan seorang siswa Muslim sebelum membelinya adalah...',
    options: [
      { id: 'A', text: 'Membeli produk yang bungkusnya paling berwarna-warni tanpa membaca labelnya' },
      { id: 'B', text: 'Memastikan keberadaan label halal resmi, memeriksa komposisi bahan, dan mengecek tanggal kedaluwarsa' },
      { id: 'C', text: 'Memilih makanan yang paling murah meskipun kemasannya sudah rusak dan terbuka' },
      { id: 'D', text: 'Langsung memakannya karena semua makanan yang dijual di toko pasti halal' },
    ],
    correctAnswer: 'B',
    explanation:
      'Sebagai konsumen Muslim yang cerdas, kita harus memeriksa sertifikat/logo halal resmi, daftar bahan (ingredients), serta tanggal kedaluwarsa agar makanan benar-benar halal dan thayyib.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Bangkai yang Dihalalkan dalam Hadis',
    elemen: "Al-Qur'an dan Hadis",
    difficulty: 'Sedang',
    text: 'Pada dasarnya semua bangkai hewan hukumnya haram dimakan. Namun berdasarkan hadis riwayat Ibnu Majah dan Ahmad, Rasulullah saw. menjelaskan terdapat dua jenis bangkai yang dihalalkan bagi umat Islam, yaitu...',
    options: [
      { id: 'A', text: 'Bangkai ayam dan kambing yang mati tertabrak kendaraan' },
      { id: 'B', text: 'Bangkai ikan dan belalang' },
      { id: 'C', text: 'Bangkai kelinci dan burung merpati yang mati kelaparan' },
      { id: 'D', text: 'Bangkai sapi dan kerbau yang mati karena penyakit' },
    ],
    correctAnswer: 'B',
    explanation:
      'Dalam hadis riwayat Ahmad dan Ibnu Majah, Rasulullah saw. bersabda: "Dihalalkan bagi kami dua bangkai dan dua darah. Adapun dua bangkai tersebut adalah ikan dan belalang, sedangkan dua darah adalah hati dan limpa."',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Larangan Minuman Keras (Khamr)',
    elemen: "Al-Qur'an dan Hadis",
    difficulty: 'Mudah',
    text: 'Dalam QS. Al-Ma\'idah ayat 90, Allah Swt. menyebut khamr (minuman keras/beralkohol yang memabukkan) sebagai "rijsun min \'amalisy syaithan". Arti dari ungkapan tersebut dan sikap kita terhadap khamr adalah...',
    options: [
      { id: 'A', text: 'Minuman menyehatkan sehingga boleh diminum sedikit saat cuaca dingin' },
      { id: 'B', text: 'Perbuatan keji dan termasuk perbuatan setan sehingga wajib dijauhi sepenuhnya' },
      { id: 'C', text: 'Minuman biasa yang hanya dilarang saat memasuki bulan Ramadan' },
      { id: 'D', text: 'Diperbolehkan untuk dicicipi asalkan tidak sampai mabuk berat' },
    ],
    correctAnswer: 'B',
    explanation:
      'QS. Al-Ma\'idah ayat 90 menyatakan bahwa khamr, berjudi, berkorban untuk berhala, dan mengundi nasib dengan panah adalah perbuatan keji (rijsun) termasuk perbuatan setan, maka jauhilah agar beruntung.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Halal Zatnya vs Halal Cara Memperolehnya',
    elemen: 'Fikih',
    difficulty: 'Sukar',
    text: 'Pak Hasan membeli buah mangga segar menggunakan uang hasil menipu pembelinya dengan mengurangi timbangan di pasar. Ditinjau dari hukum Islam, status kehalalan buah mangga yang dimakan Pak Hasan adalah...',
    options: [
      { id: 'A', text: 'Tetap halal sepenuhnya karena buah mangga tumbuh dari pohon yang bersih' },
      { id: 'B', text: 'Haram dimakan karena meskipun zat mangganya halal (halal lidzatihi), cara memperolehnya batil dan haram (haram lighairihi)' },
      { id: 'C', text: 'Menjadi makruh dan hanya perlu dicuci dengan air mengalir sebelum dimakan' },
      { id: 'D', text: 'Halal dimakan asalkan sebagian mangga tersebut disedekahkan kepada tetangga' },
    ],
    correctAnswer: 'B',
    explanation:
      'Sesuatu menjadi halal sempurna apabila halal zatnya (lidzatihi) dan halal cara memperolehnya (lighairihi). Makanan yang zatnya halal tetapi dibeli dengan uang hasil kecurangan/mencuri hukumnya menjadi haram.',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Membedakan Minuman Halal dan Haram',
    elemen: 'Fikih',
    difficulty: 'Mudah',
    image: imgMinumanTerlarang,
    imageCaption: 'Ilustrasi perbandingan minuman haram yang memabukkan dan minuman halal yang menyehatkan.',
    text: 'Perhatikan gambar perbandingan di atas!\nBerdasarkan tuntunan Islam, alasan utama minuman pada sisi kiri dilarang keras (haram) untuk dikonsumsi oleh manusia adalah...',
    options: [
      { id: 'A', text: 'Harganya selalu lebih mahal dibandingkan air mineral' },
      { id: 'B', text: 'Warnanya bening dan dikemas dalam botol kaca bertutup rapat' },
      { id: 'C', text: 'Mengandung alkohol/zat memabukkan yang merusak akal pikiran, kesehatan tubuh, dan memicu perilaku buruk' },
      { id: 'D', text: 'Rasanya kurang manis jika dibandingkan dengan jus buah segar' },
    ],
    correctAnswer: 'C',
    explanation:
      'Setiap minuman yang memabukkan (muskir) adalah khamr dan hukumnya haram, baik diminum sedikit maupun banyak, karena merusak kesadaran akal, kesehatan, dan membahayakan diri serta orang lain.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Hikmah Aturan Halal dan Haram',
    elemen: 'Akidah',
    difficulty: 'Sedang',
    text: 'Allah Swt. Yang Maha Pengasih dan Maha Mengetahui tidak pernah menetapkan aturan halal dan haram secara sia-sia. Hikmah utama ditetapkannya batas halal dan haram bagi kehidupan seorang Muslim adalah...',
    options: [
      { id: 'A', text: 'Membatasi kebebasan manusia agar merasa kesulitan dalam mencari makan' },
      { id: 'B', text: 'Menjaga kesehatan jasmani, kesucian jiwa, keselamatan akal, serta mengantarkan pada keberkahan hidup dan terkabulnya doa' },
      { id: 'C', text: 'Membuat manusia tidak perlu memilih makanan saat berbelanja' },
      { id: 'D', text: 'Mengurangi jenis makanan yang tersedia di alam semesta' },
    ],
    correctAnswer: 'B',
    explanation:
      'Syariat halal dan haram bertujuan menjaga lima hal pokok (maqashid syariah), di antaranya menjaga agama, jiwa, akal, keturunan, dan harta agar hidup manusia sehat, tenang, dan penuh berkah.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Hewan yang Haram Dikonsumsi Menurut Hadis',
    elemen: "Al-Qur'an dan Hadis",
    difficulty: 'Sedang',
    text: 'Dalam hadis riwayat Muslim dari Ibnu Abbas r.a., Rasulullah saw. melarang umat Islam memakan setiap binatang buas yang bertaring dan setiap burung yang bercakar tajam (pemangsa). Contoh kelompok hewan yang haram dimakan berdasarkan hadis tersebut adalah...',
    options: [
      { id: 'A', text: 'Sapi, kambing, dan burung merpati' },
      { id: 'B', text: 'Harimau, serigala, dan burung elang' },
      { id: 'C', text: 'Ayam kampung, bebek, dan kelinci' },
      { id: 'D', text: 'Rusa, unta, dan ikan nila' },
    ],
    correctAnswer: 'B',
    explanation:
      'Harimau dan serigala termasuk binatang buas bertaring (dzi nabin minassiba\'), sedangkan burung elang adalah burung bercakar tajam pemangsa (dzi mikhlabin minath-thair), sehingga haram dikonsumsi.',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Mengenal Perkara Syubhat',
    elemen: "Al-Qur'an dan Hadis",
    difficulty: 'Sukar',
    text: 'Rasulullah saw. bersabda dalam hadis riwayat Bukhari dan Muslim dari Nu\'man bin Basyir bahwa yang halal itu jelas dan yang haram itu jelas, sedangkan di antara keduanya terdapat perkara "syubhat" yang tidak diketahui oleh banyak orang. Sikap terbaik seorang Muslim ketika menjumpai makanan yang berstatus syubhat adalah...',
    options: [
      { id: 'A', text: 'Langsung memakannya dengan cepat mumpung belum ada yang melarang' },
      { id: 'B', text: 'Menghindari dan meninggalkannya demi menjaga kesucian diri dan kehormatan agama' },
      { id: 'C', text: 'Membagikannya kepada teman-teman yang lain agar ikut mencicipi' },
      { id: 'D', text: 'Menganggap seluruh perkara syubhat otomatis berubah menjadi halal' },
    ],
    correctAnswer: 'B',
    explanation:
      'Rasulullah saw. bersabda: "Barang siapa menjaga diri dari perkara syubhat, maka ia telah membersihkan agama dan kehormatannya." Menghindari syubhat adalah bentuk sikap hati-hati (wara\').',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Menghindari Harta Haram',
    elemen: 'Akhlak',
    difficulty: 'Sedang',
    text: 'Di kelas VI, Farid ditunjuk sebagai bendahara kelas. Suatu hari ia tergoda menggunakan uang kas kelas untuk membeli jajan tanpa izin teman-temannya. Perbuatan mengambil harta yang bukan haknya tersebut termasuk perbuatan haram karena...',
    options: [
      { id: 'A', text: 'Merupakan bentuk pengkhianatan amanah dan memakan harta orang lain secara batil' },
      { id: 'B', text: 'Diperbolehkan asalkan jumlah uang yang diambil tidak terlalu besar' },
      { id: 'C', text: 'Termasuk hak istimewa bagi siswa yang menjabat sebagai bendahara' },
      { id: 'D', text: 'Hanya menjadi salah apabila diketahui oleh wali kelas saja' },
    ],
    correctAnswer: 'A',
    explanation:
      'Allah Swt. melarang memakan harta sesama dengan jalan yang batil (QS. Al-Baqarah: 188), termasuk mencuri, mengorupsi uang kas, menipu, dan menyalahgunakan amanah.',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Ketentuan Penyembelihan Hewan Secara Syar\'i',
    elemen: 'Fikih',
    difficulty: 'Sedang',
    image: imgPenyembelihanSyari,
    imageCaption: 'Ilustrasi persiapan penyembelihan ayam sesuai adab dan syarat syariat Islam.',
    text: 'Perhatikan gambar di atas!\nAyam merupakan hewan yang halal zatnya. Namun daging ayam baru halal dimakan apabila disembelih secara syar\'i. Berikut ini yang merupakan rukun dan adab utama penyembelihan hewan dalam Islam adalah...',
    options: [
      { id: 'A', text: 'Menggunakan pisau yang tumpul agar hewan tidak kaget' },
      { id: 'B', text: 'Dilakukan oleh penyembelih Muslim, membaca Basmalah, menggunakan alat tajam, serta memutus saluran napas, makanan, dan urat leher' },
      { id: 'C', text: 'Memukul kepala hewan terlebih dahulu hingga pingsan lalu dibiarkan mati sendiri' },
      { id: 'D', text: 'Menyembelih hewan tanpa membaca doa dengan niat mempersembahkannya kepada roh leluhur' },
    ],
    correctAnswer: 'B',
    explanation:
      'Syarat penyembelihan syar\'i: penyembelih beragama Islam/balig/berakal, menyebut nama Allah (Basmalah), memakai alat tajam agar tidak menyiksa hewan, dan memutus jalan napas (hulqum), jalan makan (mari\'), serta dua urat leher (wadajain).',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Sejarah Pengharaman Khamr Secara Bertahap',
    elemen: 'Sejarah Peradaban Islam',
    difficulty: 'Sukar',
    text: 'Sebelum Islam datang, kebiasaan minum khamr sudah mendarah daging di kalangan masyarakat Arab Jahiliyah. Oleh karena itu, Allah Swt. menurunkan ayat larangan khamr secara bertahap hingga akhirnya diharamkan secara mutlak dalam QS. Al-Ma\'idah ayat 90. Ketika ayat tersebut dibacakan di Madinah, sikap para sahabat Nabi saw. adalah...',
    options: [
      { id: 'A', text: 'Menunda pelaksanaannya sampai persediaan anggur di rumah mereka habis' },
      { id: 'B', text: 'Segera patuh dan menumpahkan seluruh tempayan khamr yang ada hingga mengalir di jalanan Madinah sambil berkata "Kami berhenti, ya Rabb"' },
      { id: 'C', text: 'Menjual sisa khamr tersebut kepada pedagang dari luar kota Madinah' },
      { id: 'D', text: 'Menyembunyikan khamr di gudang agar tidak terlihat oleh Rasulullah saw.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kisah ketaatan sahabat di Madinah (seperti Anas bin Malik r.a. dan Abu Thalhah) menjadi teladan agung: begitu turun ayat pengharaman khamr secara tegas, mereka langsung memecahkan gentong dan menumpahkan seluruh khamr tanpa ragu.',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Hewan Menjijikkan (Khaba\'its) dan Hewan Dua Alam',
    elemen: 'Fikih',
    difficulty: 'Sedang',
    text: 'Dalam QS. Al-A\'raf ayat 157 disebutkan bahwa Allah Swt. menghalalkan segala yang baik (thayyibat) dan mengharamkan segala yang buruk atau menjijikkan (khaba\'its). Contoh hewan yang diharamkan karena sifatnya kotor, menjijikkan, atau termasuk hewan yang dilarang dibunuh/dimakan adalah...',
    options: [
      { id: 'A', text: 'Kambing, domba, dan burung puyuh' },
      { id: 'B', text: 'Tikus, kecoa, ulat kotoran, dan katak (hewan dua alam)' },
      { id: 'C', text: 'Ikan bandeng, udang, dan cumi-cumi' },
      { id: 'D', text: 'Sapi perah, kerbau, dan ayam kampung' },
    ],
    correctAnswer: 'B',
    explanation:
      'Hewan kotor/menjijikkan (khaba\'its) seperti tikus, kecoa, cacing tanah/ulat kotoran, serta hewan dua alam seperti katak (yang juga dilarang dibunuh dalam hadis) tidak diperbolehkan untuk dikonsumsi.',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Memeriksa Kejujuran dan Kehalalan Jajanan',
    elemen: 'Akhlak',
    difficulty: 'Mudah',
    text: 'Ketika berkunjung ke kota lain, Siti ingin membeli kue tradisional yang belum pernah ia lihat sebelumnya. Penjual mengatakan kue tersebut menggunakan sedikit campuran rhum (minuman beralkohol) agar aromanya lebih wangi. Sikap Siti yang benar sebagai pelajar Muslim adalah...',
    options: [
      { id: 'A', text: 'Tetap membelinya karena campuran alkoholnya hanya sedikit dan sudah dipanggang' },
      { id: 'B', text: 'Mengurungkan niat membeli dengan sopan lalu memilih jajanan lain yang jelas kehalalannya' },
      { id: 'C', text: 'Membelinya lalu mencucinya dengan air sebelum dimakan' },
      { id: 'D', text: 'Memakannya diam-diam karena sedang berada di kota orang lain' },
    ],
    correctAnswer: 'B',
    explanation:
      'Rhum adalah jenis khamr/alkohol minuman keras. Sesuatu yang haram jika dicampurkan ke dalam makanan tetap membuat makanan tersebut haram dikonsumsi meskipun hanya sedikit.',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Dampak Makanan Haram terhadap Ibadah',
    elemen: 'Akidah',
    difficulty: 'Sukar',
    text: 'Dalam sebuah hadis riwayat Muslim, Rasulullah saw. menceritakan seseorang yang menempuh perjalanan jauh, rambutnya kusut dan berdebu, lalu menengadahkan tangan ke langit berdoa: "Ya Rabb, ya Rabb!" padahal makanannya haram, minumannya haram, pakaiannya haram, dan ia tumbuh dari sesuatu yang haram. Pesan utama dari hadis tersebut adalah...',
    options: [
      { id: 'A', text: 'Orang yang sedang bepergian jauh tidak perlu berdoa kepada Allah Swt.' },
      { id: 'B', text: 'Mengonsumsi makanan dan harta yang haram menjadi penghalang dikabulkannya doa oleh Allah Swt.' },
      { id: 'C', text: 'Pakaian yang berdebu menyebabkan doa tidak didengar oleh malaikat' },
      { id: 'D', text: 'Makanan haram tidak berpengaruh apa pun terhadap kualitas ibadah seseorang' },
    ],
    correctAnswer: 'B',
    explanation:
      'Hadis sahih riwayat Muslim tersebut menegaskan bahwa menjaga kehalalan makanan, minuman, pakaian, dan rezeki adalah syarat penting agar ibadah diterima dan doa dikabulkan Allah Swt.',
  },

  // =========================================================================
  // 2. PILIHAN GANDA KOMPLEKS (3 SOAL - MASING-MASING 3 OPSI, >1 BENAR)
  // =========================================================================
  {
    id: 19,
    type: 'pgk',
    topic: 'Kriteria Makanan Halal dan Thayyib',
    elemen: 'Fikih',
    difficulty: 'Sedang',
    text: 'Ibu menyiapkan menu makan siang untuk keluarga di rumah agar sesuai dengan prinsip halalan thayyiban. Pilihlah semua kriteria yang wajib dipenuhi agar hidangan tersebut bernilai halal dan baik!',
    options: [
      { id: 'A', text: 'Bahan makanan berasal dari sumber yang halal zatnya dan disembelih sesuai syariat Islam (jika berupa hewan ternak)' },
      { id: 'B', text: 'Dibeli dari uang hasil meminjam tanpa berniat mengembalikannya kepada pemiliknya' },
      { id: 'C', text: 'Diolah secara higienis, bebas dari najis, tidak kedaluwarsa, dan menyehatkan tubuh' },
    ],
    correctAnswer: ['A', 'C'],
    explanation:
      'Makanan halalan thayyiban harus memenuhi syarat halal zatnya, halal cara memperolehnya, bersih dari najis, serta sehat/bergizi (opsi A dan C). Memperoleh dengan cara batil/tidak jujur (opsi B) menjadikannya haram.',
  },
  {
    id: 20,
    type: 'pgk',
    topic: 'Sikap Hati-hati Menghindari Haram dan Syubhat',
    elemen: 'Akhlak',
    difficulty: 'Sukar',
    text: 'Di era modern, banyak produk makanan olahan impor yang beredar dengan bahan campuran beragam. Pilihlah semua sikap bijak yang mencerminkan kehati-hatian (wara\') seorang Muslim dalam memilih konsumsi!',
    options: [
      { id: 'A', text: 'Meneliti daftar komposisi bahan dan logo sertifikasi halal sebelum membeli produk kemasan' },
      { id: 'B', text: 'Meninggalkan makanan atau minuman yang meragukan kehalalannya (syubhat) dan memilih alternatif yang jelas halalnya' },
      { id: 'C', text: 'Tetap mengonsumsi makanan yang mengandung lemak babi asalkan namanya ditulis dengan istilah asing' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Kehati-hatian (wara\') ditunjukkan dengan meneliti komposisi serta sertifikat halal (opsi A) dan menjauhi perkara syubhat (opsi B). Mengonsumsi kandungan haram meski memakai istilah asing tetap dilarang (opsi C).',
  },
  {
    id: 21,
    type: 'pgk',
    topic: 'Daftar Konsumsi yang Diharamkan dalam Islam',
    elemen: "Al-Qur'an dan Hadis",
    difficulty: 'Sedang',
    text: 'Berdasarkan ketentuan Al-Qur\'an dan Hadis Rasulullah saw., pilihlah semua jenis makanan atau minuman berikut yang hukumnya HARAM dikonsumsi oleh umat Islam!',
    options: [
      { id: 'A', text: 'Daging sapi segar yang disembelih dengan membaca Basmalah oleh penyembelih Muslim' },
      { id: 'B', text: 'Darah beku (marus/dideh) dan daging bangkai ayam yang mati karena sakit sebelum disembelih' },
      { id: 'C', text: 'Minuman beralkohol (khamr) serta makanan yang dicampur daging babi' },
    ],
    correctAnswer: ['B', 'C'],
    explanation:
      'Darah yang mengalir/dibekukan, bangkai hewan darat, khamr, dan daging babi diharamkan secara tegas dalam QS. Al-Ma\'idah ayat 3 dan ayat 90 (opsi B dan C). Daging sapi sembelihan syar\'i halal (opsi A).',
  },

  // =========================================================================
  // 3. PGK KATEGORI BENAR/SALAH (9 SOAL - MASING-MASING 3 PERNYATAAN)
  // =========================================================================
  {
    id: 22,
    type: 'pgk_kategori',
    topic: 'Kehalalan Harta dalam Transaksi Jual Beli',
    elemen: 'Akhlak',
    difficulty: 'Sedang',
    image: imgMuamalahJujur,
    imageCaption: 'Ilustrasi jual beli jujur di koperasi sekolah menggunakan timbangan yang tepat dan produk berlabel halal.',
    text: 'Perhatikan gambar transaksi jual beli di koperasi sekolah di atas!\nHukum halal dan haram juga berlaku dalam cara memperoleh makanan dan harta. Tentukan nilai kebenaran (Benar atau Salah) dari masing-masing pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Menimbang barang dagangan secara jujur tanpa mengurangi takaran membuat keuntungan pedagang menjadi rezeki yang halal dan berkah.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Mengambil jajanan di kantin tanpa membayar saat penjaganya lengah tidak membuat makanan itu haram selama rasanya enak.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Membeli jajanan halal menggunakan uang saku pemberian orang tua yang diperoleh dari bekerja halal merupakan transaksi yang sah dan baik.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1) Benar, kejujuran dalam timbangan mendatangkan rezeki halal dan berkah.\n2) Salah, mengambil makanan tanpa membayar adalah mencuri dan hukumnya haram.\n3) Benar, sumber uang halal dan produk halal menghasilkan konsumsi yang halalan thayyiban.',
  },
  {
    id: 23,
    type: 'pgk_kategori',
    topic: 'Ketentuan Bangkai dan Darah dalam Fikih',
    elemen: 'Fikih',
    difficulty: 'Sedang',
    text: 'Siswa kelas VI sedang berdiskusi kelompok mengenai pengecualian hukum bangkai dan darah dalam fikih Islam. Tentukan kebenaran (Benar atau Salah) dari masing-masing pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Semua jenis ikan laut yang mati di jala nelayan halal dimakan tanpa harus disembelih terlebih dahulu.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Kambing yang mati tenggelam di sungai tetap halal dimakan dagingnya asalkan langsung dimasak hingga matang.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Hati dan limpa ayam atau sapi yang disembelih secara syar\'i dikecualikan dari larangan darah dan boleh dimakan.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1) Benar, bangkai ikan dan seluruh hewan laut halal dimakan menurut hadis Nabi saw.\n2) Salah, hewan darat yang mati tenggelam (al-mutaraddiyah/ghariq) sebelum disembelih termasuk bangkai yang haram.\n3) Benar, dalam hadis Nabi saw. disebutkan dua darah yang dihalalkan yaitu hati dan limpa.',
  },
  {
    id: 24,
    type: 'pgk_kategori',
    topic: 'Syarat dan Adab Penyembelihan Hewan',
    elemen: 'Fikih',
    difficulty: 'Mudah',
    text: 'Menjelang hari raya Iduladha, panitia kurban sekolah menjelaskan tata cara penyembelihan hewan sesuai syariat Islam. Tentukan kebenaran (Benar atau Salah) dari pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Menggunakan pisau yang sangat tajam bertujuan mempercepat kematian hewan dan mencegah penyiksaan saat disembelih.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Mengasah pisau tepat di hadapan hewan yang akan disembelih merupakan adab yang dianjurkan agar hewan merasa tenang.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Membaca Basmalah sebelum memotong leher hewan merupakan syarat penting agar daging sembelihan halal dikonsumsi.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1) Benar, Rasulullah saw. memerintahkan berbuat ihsan dengan menajamkan pisau.\n2) Salah, Rasulullah saw. melarang mengasah pisau di depan hewan yang hendak disembelih karena membuatnya takut.\n3) Benar, menyebut nama Allah Swt. (QS. Al-An\'am: 121) wajib diperhatikan dalam penyembelihan.',
  },
  {
    id: 25,
    type: 'pgk_kategori',
    topic: 'Mengenal Konsep Halalan Thayyiban',
    elemen: "Al-Qur'an dan Hadis",
    difficulty: 'Mudah',
    text: 'Dalam kehidupan sehari-hari, seorang pelajar Muslim perlu memahami perbedaan antara makanan halal saja dan makanan yang halalan thayyiban. Tentukan kebenaran (Benar atau Salah) pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Makanan yang halal zatnya seperti nasi dan sayur, apabila sudah basi dan berjamur sebaiknya tidak dimakan karena tidak lagi thayyib (baik/sehat).',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Mengonsumsi makanan jajanan yang mengandung pewarna tekstil berbahaya tetap termasuk halalan thayyiban.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Allah Swt. memerintahkan orang-orang beriman memakan rezeki yang baik lagi halal serta bersyukur atas nikmat-Nya.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1) Benar, makanan basi/berjamur membahayakan kesehatan sehingga tidak memenuhi unsur thayyib.\n2) Salah, pewarna tekstil berbahaya merusak tubuh sehingga bertentangan dengan prinsip thayyib.\n3) Benar, sesuai pesan QS. Al-Baqarah ayat 168 dan ayat 172.',
  },
  {
    id: 26,
    type: 'pgk_kategori',
    topic: 'Kehati-hatian Terhadap Produk Kemasan Modern',
    elemen: 'Fikih',
    difficulty: 'Sukar',
    text: 'Di era globalisasi, bahan pangan olahan sering menggunakan zat tambahan seperti gelatin, pengemulsi, atau perisa. Tentukan nilai kebenaran (Benar atau Salah) dari pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Gelatin yang berasal dari tulang atau kulit babi haram dikonsumsi meskipun hanya digunakan dalam jumlah sangat kecil pada permen.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Produk yang sudah mendapatkan sertifikat halal resmi dari lembaga berwenang (BPJPH/MUI) telah melalui pemeriksaan bahan dan proses produksi.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Jika sebuah minuman kemasan impor mencantumkan kandungan alkohol (ethanol khamr) di komposisinya, minuman itu boleh diminum asal rasanya manis.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1) Benar, turunan babi dalam bentuk apa pun (termasuk gelatin babi) tetap haram hukumnya.\n2) Benar, sertifikasi halal memeriksa kehalalan bahan baku, alat, hingga proses produksi.\n3) Salah, kandungan khamr/alkohol memabukkan membuat minuman tersebut haram meskipun rasanya manis.',
  },
  {
    id: 27,
    type: 'pgk_kategori',
    topic: 'Analisis Kasus Halal Lidzatihi dan Lighairihi',
    elemen: 'Fikih',
    difficulty: 'Sukar',
    text: 'Perhatikan kasus-kasus konsumsi makanan berikut lalu tentukan nilai kebenaran (Benar atau Salah) dari analisis hukum Islamnya:',
    statements: [
      {
        id: 's1',
        text: 'Buah jeruk yang dipetik dari kebun tetangga tanpa izin pemiliknya hukumnya menjadi haram dimakan karena cara memperolehnya tidak sah.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Daging ayam yang dimasak dengan bumbu kecap yang mengandung arak masak (angciu/mirin) tetap halal karena araknya sudah menguap.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Ikan bakar hasil memancing di laut secara sah lalu diolah dengan bumbu halal hukumnya halal lidzatihi sekaligus halal lighairihi.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1) Benar, buah jeruk halal zatnya, tetapi memetik tanpa izin (ghashab/mencuri) menjadikannya haram lighairihi.\n2) Salah, angciu/mirin termasuk khamr yang haram dan najis, sehingga mencampurkannya membuat masakan haram.\n3) Benar, baik zat ikannya maupun cara memperolehnya sah dan halal.',
  },
  {
    id: 28,
    type: 'pgk_kategori',
    topic: 'Menjauhi Khamr, Narkoba, dan Zat Adiktif Berbahaya',
    elemen: 'Akhlak',
    difficulty: 'Mudah',
    text: 'Selain minuman keras, generasi muda saat ini juga menghadapi ancaman penyalahgunaan narkotika dan zat adiktif berbahaya. Tentukan kebenaran (Benar atau Salah) pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Narkotika dan obat-obatan terlarang yang merusak akal serta kesehatan termasuk barang haram yang wajib dijauhi sebagaimana khamr.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Mencoba-coba minuman keras sekali saja karena ajakan teman sepermainan merupakan bentuk kesetiakawanan yang dibenarkan.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Menolak dengan tegas ajakan mengonsumsi zat memabukkan adalah wujud menjaga amanah tubuh dan akal pemberian Allah Swt.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1) Benar, berdasarkan hadis Nabi saw. "Kullu muskirin khamrun wa kullu khamrin haramun" (setiap yang memabukkan/merusak akal adalah khamr dan haram).\n2) Salah, solidaritas dalam perbuatan dosa dan merusak diri dilarang dalam Islam.\n3) Benar, menjaga kesehatan akal dan tubuh adalah kewajiban setiap Muslim.',
  },
  {
    id: 29,
    type: 'pgk_kategori',
    topic: 'Keteladanan Kehati-hatian Generasi Salaf',
    elemen: 'Sejarah Peradaban Islam',
    difficulty: 'Sedang',
    text: 'Dalam sejarah Islam, para sahabat dan ulama salaf sangat berhati-hati menjaga agar tidak ada sebutir pun makanan haram atau syubhat masuk ke tubuh mereka. Tentukan kebenaran (Benar atau Salah) dari pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Sahabat Abu Bakar Ash-Shiddiq r.a. pernah memuntahkan kembali makanan yang terlanjur dimakannya setelah mengetahui makanan itu berasal dari upah perdukunan pada masa jahiliyah.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Para ulama terdahulu mengajarkan bahwa asal-usul harta yang haram tidak memengaruhi keberkahan hidup keluarga.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Meneladani kehati-hatian sahabat berarti kita membiasakan bertanya atau memastikan kehalalan makanan sebelum menyantapnya.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1) Benar, kisah masyhur riwayat Bukhari menceritakan Abu Bakar Ash-Shiddiq r.a. memuntahkan makanan tersebut karena takut tumbuh daging dari sesuatu yang haram.\n2) Salah, harta haram justru menghilangkan keberkahan dan menjauhkan rahmat Allah.\n3) Benar, sikap selektif terhadap makanan merupakan teladan nyata kesalehan para sahabat.',
  },
  {
    id: 30,
    type: 'pgk_kategori',
    topic: 'Keimanan dan Kepatuhan pada Aturan Halal Haram',
    elemen: 'Akidah',
    difficulty: 'Sukar',
    text: 'Seorang siswa Muslim meyakini bahwa aturan halal dan haram berasal dari Allah Swt. Yang Maha Bijaksana. Tentukan kebenaran (Benar atau Salah) dari masing-masing sikap beriman berikut:',
    statements: [
      {
        id: 's1',
        text: 'Pada hukum asalnya, segala sesuatu yang Allah ciptakan di bumi berupa makanan dan minuman hukumnya boleh (halal), kecuali yang ada dalil pengharamannya.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Manusia berhak mengubah status makanan haram menjadi halal hanya karena makanan tersebut sedang populer dan digemari banyak orang.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Ketaatan meninggalkan makanan dan perbuatan haram karena takut kepada Allah Swt. meskipun tidak ada orang yang melihat merupakan bukti keimanan yang kuat.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1) Benar, kaidah fikih menyatakan "Al-ashlu fil asy-yaa\' al-ibahah" (hukum asal segala sesuatu adalah boleh sampai ada dalil yang mengharamkannya).\n2) Salah, menghalalkan yang diharamkan Allah tidak dibenarkan dalam syariat Islam.\n3) Benar, merasa diawasi Allah Swt. (muraqabah) saat sendiri maupun bersama orang lain adalah tanda keimanan sejati.',
  },
];
