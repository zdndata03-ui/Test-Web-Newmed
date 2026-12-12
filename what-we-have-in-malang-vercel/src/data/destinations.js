/**
 * Destination Data for "What We Have in Malang".
 * Tourism entries (D101–D109) reflect user-provided destination details.
 * Culinary & Stay entries remain provisional placeholders for prototype testing.
 */

window.MalangApp = window.MalangApp || {};
window.MalangApp.PROVISIONAL_DESTINATIONS = [
  /* ========================================================================
     User Reference Location
     ======================================================================== */
  {
    id: 'U001',
    name: 'Your Location — Institut Asia Malang',
    category: 'user_location',
    theme: 'Your Location',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.937973, 112.626623],
    image: './assets/images/tourism.svg',
    address: 'Institut Teknologi dan Bisnis Asia Malang, Kel. Mojolangu, Kec. Lowokwaru, Kota Malang.',
    district: 'Kel. Mojolangu, Kec. Lowokwaru',
    searchAliases: ['my location', 'your location', 'lokasi saya', 'lokasi kita']
  },

  /* ========================================================================
     A. Wisata Sejarah dan Arkeologi
     ======================================================================== */
  {
    id: 'D101',
    name: 'Museum Mpu Purwa',
    category: 'tourism',
    theme: 'Wisata Sejarah dan Arkeologi',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.94032, 112.62086],
    image: './assets/images/tourism.svg',
    description:
      'Museum arkeologi modern ber-AC yang berlokasi "tersembunyi" di tengah area perumahan, dilengkapi informasi kode batang (QR code) digital untuk menjelaskan lebih jelas setiap artefak kuno yang ditemukan.',
    historicalValue:
      'Awalnya merupakan Balai Penyelamatan Benda Purbakala sebelum diresmikan sebagai museum pada 2004. Menyimpan sekitar 130+ artefak asli peninggalan 5 kerajaan besar Jawa Timur (Kanjuruhan, Mataram Kuno, Kadiri, Singhasari, hingga Majapahit).',
    address:
      'Jl. Soekarno Hatta, Perumahan Griya Shanta Blok B No. 210, Kel. Mojolangu, Kec. Lowokwaru, Kota Malang',
    district: 'Kel. Mojolangu, Kec. Lowokwaru',
    hours:
      'Senin, Rabu, Kamis: 08.00 – 16.00 WIB\nSelasa: 08.30 – 16.00 WIB\nJumat: 08.30 – 15.00 WIB\nSabtu & Minggu: Tutup',
    tariff: 'Gratis (Rp0) — cukup memindai QR code buku tamu di meja informasi.',
    pointsOfInterest: [
      'Arca Ganesha Tikus',
      'Arca Brahma Catur Muka',
      'Prasasti Dinoyo & Muncang',
      'Diorama Ekspedisi Pamalayu'
    ],
    supportingImages: ['./assets/images/detail-placeholder.svg'],
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Museum+Mpu+Purwa+Kota+Malang'
  },
  {
    id: 'D102',
    name: 'Kampoeng Sedjarah Tawangsari',
    category: 'tourism',
    theme: 'Wisata Sejarah dan Arkeologi',
    isProvisional: false,
    coordinateStatus: 'osm-area',
    coordinates: [-7.96006, 112.61379],
    image: './assets/images/tourism.svg',
    description:
      'Kampung tematik sejarah yang digagas secara swadaya oleh komunitas pegiat sejarah (Reenactor Ngalam) dan warga lokal dengan memanfaatkan rumah-rumah penduduk sebagai galeri edukasi.',
    historicalValue:
      'Mengangkat kembali toponimi kuno Dusun Ketawangsari (tercatat di peta Belanda tahun 1924) serta menjadi saksi bisu perjuangan Revolusi Fisik mempertahankan kemerdekaan di Kota Malang.',
    address:
      'Jl. Sumbersari Gg. 3 – Gg. 4, Kel. Sumbersari, Kec. Lowokwaru, Kota Malang (catatan: sering tertukar dengan Klojen pada beberapa referensi, secara administratif masuk Kel. Sumbersari, Kec. Lowokwaru)',
    district: 'Kel. Sumbersari, Kec. Lowokwaru',
    hours:
      'Selasa – Minggu: 15.00 – 18.00 WIB\nSenin: Tutup (atau sesuai janji temu/reservasi komunitas)',
    tariff:
      'Gratis (Rp0) / Donasi sukarela; kunjungan rombongan/edukasi berkoordinasi langsung dengan pengelola/komunitas.',
    pointsOfInterest: [
      'Rumah bekas Markas Gerilya Rakyat Kota (GRK) Malang',
      'Galeri mini benda-benda era perang kemerdekaan',
      'Mural bertema perjuangan',
      'Kegiatan historical reenactment'
    ],
    supportingImages: ['./assets/images/detail-placeholder.svg'],
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kampoeng+Sedjarah+Tawangsari+Kota+Malang'
  },

  /* ========================================================================
     B. Wisata Budaya & Tradisi Lokal
     ======================================================================== */
  {
    id: 'D103',
    name: 'Kampung Budaya Polowijen',
    category: 'tourism',
    theme: 'Wisata Budaya & Tradisi Lokal',
    isProvisional: false,
    coordinateStatus: 'osm-street',
    coordinates: [-7.92864, 112.64131],
    image: './assets/images/tourism.svg',
    description:
      'Kampung wisata berbasis pelestarian budaya takbenda di mana 15 rumah warga dan gazebo bambu disulap menjadi sanggar tari, galeri kriya, perpustakaan terbuka, dan ruang pertunjukan seni.',
    historicalValue:
      'Merupakan tanah kelahiran kesenian Topeng Malangan yang dirintis oleh Mbah Reni (Ki Tjondro Suwono) serta kawasan petilasan yang berkaitan erat dengan legenda Ken Dedes pada masa Kerajaan Singhasari.',
    address: 'Jl. Cakalang RT 03/RW 02, Kel. Polowijen, Kec. Blimbing, Kota Malang',
    district: 'Kel. Polowijen, Kec. Blimbing',
    hours: 'Minggu – Jumat: 10.00 – 17.00 WIB\nSabtu: 09.00 – 21.00 WIB',
    tariff:
      'Gratis (Rp0) masuk kawasan umum; paket wisata edukasi (membatik, melukis topeng, menari, napak tilas situs) mulai Rp5.000 – Rp25.000+.',
    pointsOfInterest: [
      'Situs Sumur Windu',
      'Makam Mbah Reni',
      'Sanggar Tari Topeng',
      'Workshop Batik motif Polowijen'
    ],
    supportingImages: ['./assets/images/detail-placeholder.svg'],
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kampung+Budaya+Polowijen+Kota+Malang'
  },

  /* ========================================================================
     C. Wisata Kampung Tematik
     ======================================================================== */
  {
    id: 'D104',
    name: 'Kampung Biru Arema',
    category: 'tourism',
    theme: 'Wisata Kampung Tematik',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.98153, 112.63710],
    image: './assets/images/tourism.svg',
    description:
      'Satu-satunya kampung tematik di Indonesia yang dicat serba biru (menghabiskan ±15 ton cat untuk sekitar 500 rumah) sebagai bentuk kebanggaan terhadap klub sepak bola lokal, Arema FC.',
    address:
      'Jl. Embong Brantas, Kel. Kiduldalem, Kec. Klojen, Kota Malang (tepat di seberang Kampung Warna-Warni Jodipan)',
    district: 'Kel. Kiduldalem, Kec. Klojen',
    hours:
      'Setiap hari: 07.00 – 17.00 WIB (akses permukiman terbuka lebih lama, loket tiket/spot wisata aktif pagi hingga sore)',
    tariff:
      'Rp5.000/orang (biasanya termasuk souvenir gantungan kunci atau donasi pengelolaan kampung)',
    pointsOfInterest: [
      'Monumen Patung Singo Edan',
      'Instalasi seni dinding origami karya seniman Prancis',
      'Mural 3D bertema sepak bola',
      'Pemandangan bantaran Sungai Brantas'
    ],
    supportingImages: ['./assets/images/detail-placeholder.svg'],
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kampung+Biru+Arema+Kota+Malang'
  },
  {
    id: 'D105',
    name: 'Wisata Kampung Putih Malang',
    category: 'tourism',
    theme: 'Wisata Kampung Tematik',
    isProvisional: false,
    coordinateStatus: 'osm-area',
    coordinates: [-7.97460, 112.63310],
    image: './assets/images/tourism.svg',
    description:
      'Berbeda dari kampung tematik lain yang penuh warna mencolok, kampung ini mengedepankan konsep monokrom putih-hijau yang bersih, rapi, dan tenang di tengah pusat kota.',
    address:
      'Jl. Jaksa Agung Suprapto (area bantaran sungai sebelah selatan RSUD Dr. Saiful Anwar), Kel. Klojen, Kec. Klojen, Kota Malang',
    district: 'Kel. Klojen, Kec. Klojen',
    hours:
      'Setiap hari: 24 jam (kawasan permukiman terbuka; waktu terbaik berkunjung pukul 07.00 – 17.00 WIB)',
    tariff:
      'Gratis (Rp0) / Donasi sukarela (biaya parkir kendaraan standar Rp2.000 – Rp5.000)',
    pointsOfInterest: [
      'Lorong-lorong rumah serba putih dengan tanaman rambat hijau',
      'Spot foto mural monokrom',
      'Jalur jalan kaki tepi sungai'
    ],
    supportingImages: ['./assets/images/detail-placeholder.svg'],
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kampung+Putih+Klojen+Kota+Malang'
  },

  /* ========================================================================
     D. Wisata Alam Perkotaan & Edukasi Lingkungan
     ======================================================================== */
  {
    id: 'D106',
    name: 'Glintung Go Green',
    category: 'tourism',
    theme: 'Wisata Alam Perkotaan & Edukasi Lingkungan',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.94863, 112.64300],
    image: './assets/images/tourism.svg',
    description:
      'Kampung pelopor inovasi lingkungan urban yang mengubah gang sempit menjadi kebun vertikal, hidroponik, serta memiliki "bengkel tong sampah" dan layanan perawatan tanaman warga.',
    address:
      'Jl. Karya Timur Dalam II Kav. 6 (RW 23), Kel. Purwantoro, Kec. Blimbing, Kota Malang',
    district: 'Kel. Purwantoro, Kec. Blimbing',
    hours:
      'Senin – Sabtu: 08.00 – 19.00 WIB\nMinggu: Tutup (khusus kantor/Rumah Prestasi 3G; gang kampung tetap dapat dilewati)',
    tariff:
      'Gratis (Rp0) untuk jalan-jalan individu; tersedia paket workshop / studi banding rombongan berbayar (reservasi ke Rumah Prestasi 3G)',
    pointsOfInterest: [
      'Rumah Prestasi 3G',
      'Lorong tanaman hidroponik & TOGA (Tanaman Obat Keluarga)',
      'Sumur resapan/biopori konservasi air',
      'Bank sampah mandiri'
    ],
    supportingImages: ['./assets/images/detail-placeholder.svg'],
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Glintung+Go+Green+Kota+Malang'
  },
  {
    id: 'D107',
    name: 'Hutan Kota Malabar',
    category: 'tourism',
    theme: 'Wisata Alam Perkotaan & Edukasi Lingkungan',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.96868, 112.62686],
    image: './assets/images/tourism.svg',
    description:
      'Satu-satunya hutan kota alami di pusat Kota Malang dengan luas ±1,7 hektare yang berfungsi sebagai pengatur iklim mikro (microclimate) dan hutan pendidikan.',
    address:
      'Jl. Malabar (seberang Pasar Oro-oro Dowo), Kel. Oro-oro Dowo, Kec. Klojen, Kota Malang',
    district: 'Kel. Oro-oro Dowo, Kec. Klojen',
    hours: 'Setiap hari: 24 jam',
    tariff: 'Gratis (Rp0)',
    pointsOfInterest: [
      'Jalur jogging di bawah kanopi pohon raksasa berusia puluhan tahun',
      'Amfiteater terbuka',
      'Papan identifikasi spesies flora',
      'Area bersantai'
    ],
    supportingImages: ['./assets/images/detail-placeholder.svg'],
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hutan+Kota+Malabar+Kota+Malang'
  },
  {
    id: 'D108',
    name: 'Taman Kunang Kunang',
    category: 'tourism',
    theme: 'Wisata Alam Perkotaan & Edukasi Lingkungan',
    isProvisional: false,
    coordinateStatus: 'osm-street',
    coordinates: [-7.96573, 112.61993],
    image: './assets/images/tourism.svg',
    description:
      'Taman kota tematik malam hari yang memanfaatkan jalur hijau di median jalan raya dengan instalasi puluhan lampu artistik menyerupai cahaya kunang-kunang.',
    address:
      'Jl. Jakarta (median jalan), Kel. Penanggungan / Oro-oro Dowo, Kec. Klojen, Kota Malang',
    district: 'Kel. Penanggungan / Oro-oro Dowo, Kec. Klojen',
    hours:
      'Setiap hari: 24 jam (lampu hias kunang-kunang mulai menyala sekitar pukul 18.00 WIB hingga malam)',
    tariff: 'Gratis (Rp0) (biaya parkir kendaraan standar Rp2.000 – Rp5.000)',
    pointsOfInterest: [
      '96 titik lampu LED berbentuk kunang-kunang dalam 5 plaza tematik',
      'Bangku taman di bawah rindang pepohonan',
      'Suasana jalur pedestrian malam hari'
    ],
    supportingImages: ['./assets/images/detail-placeholder.svg'],
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Taman+Kunang+Kunang+Kota+Malang'
  },

  /* ========================================================================
     E. Wisata Air & Rekreasi Keluarga
     ======================================================================== */
  {
    id: 'D109',
    name: 'Permata Jingga Swimming Pool & Cafe',
    category: 'tourism',
    theme: 'Wisata Air & Rekreasi Keluarga',
    isProvisional: false,
    coordinateStatus: 'osm-area',
    coordinates: [-7.93100, 112.61992],
    image: './assets/images/tourism.svg',
    description:
      'Fasilitas clubhouse dan kolam renang standar semi-olimpiade di dalam kawasan perumahan yang dibuka untuk masyarakat umum. Keunggulannya ada pada kualitas air jernih tanpa bau kaporit menyengat, suasana rindang jauh dari kebisingan jalan raya, serta terintegrasi langsung dengan kafe tepi kolam dan fasilitas bilas air panas.',
    address:
      'Permata Jingga Blok West Area, Jl. Raya Permata Jingga I, Kel. Tunggulwulung, Kec. Lowokwaru, Kota Malang',
    district: 'Kel. Tunggulwulung, Kec. Lowokwaru',
    hours: 'Setiap hari: 06.00 – 17.00 WIB',
    tariff:
      'Senin – Jumat (Weekday): Rp35.000/orang\nSabtu – Minggu / Libur (Weekend): Rp50.000/orang',
    pointsOfInterest: [
      'Kolam renang dewasa',
      'Kolam renang dangkal khusus anak dan balita',
      'Area kafe semi-outdoor dengan pemandangan kolam',
      'Ruang bilas air panas'
    ],
    supportingImages: ['./assets/images/detail-placeholder.svg'],
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Permata+Jingga+Swimming+Pool+Kota+Malang'
  },

  /* ========================================================================
     Stay / Accommodation (User-Provided Photo Assets)
     ======================================================================== */
  {
    id: 'S001',
    name: 'Bobopod Alun-Alun Malang',
    category: 'stay',
    theme: 'Stay / Accommodation',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.9838, 112.6288],
    image: './assets/images/stay/bobopod-alun-alun-1.jpg',
    description:
      'Akomodasi kapsul modern (pod hotel) berlokasi strategis tepat di kawasan Alun-Alun Merdeka Kota Malang, memudahkan akses jalan kaki ke Kayutangan Heritage dan pusat kota.',
    supportingImages: [
      './assets/images/stay/bobopod-alun-alun-1.jpg',
      './assets/images/stay/bobopod-alun-alun-2.jpg'
    ],
    address: 'Jl. Merdeka Selatan No. 5, Kel. Kauman, Kec. Klojen, Kota Malang.',
    district: 'Kauman, Klojen',
    hours: '24 Jam (Check-in / Operasional)',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bobopod+Alun-Alun+Malang'
  },
  {
    id: 'S002',
    name: 'Hotel Pelangi Malang',
    category: 'stay',
    theme: 'Stay / Accommodation',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.9840, 112.6326],
    image: './assets/images/stay/hotel-pelangi-1.jpg',
    description:
      'Hotel bernuansa kolonial bersejarah di sisi selatan Alun-Alun Merdeka Kota Malang yang dilengkapi halaman luas serta kolam renang di area tengah hotel.',
    supportingImages: [
      './assets/images/stay/hotel-pelangi-1.jpg',
      './assets/images/stay/hotel-pelangi-2.jpg'
    ],
    address: 'Jl. Merdeka Selatan No. 3, Kel. Kauman, Kec. Klojen, Kota Malang.',
    district: 'Kauman, Klojen',
    hours: '24 Jam',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Pelangi+Malang'
  },
  {
    id: 'S003',
    name: 'Homestay Semeru Malang',
    category: 'stay',
    theme: 'Stay / Accommodation',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.9752, 112.6242],
    image: './assets/images/stay/homestay-semeru-1.jpg',
    description:
      'Penginapan bergaya homestay dan kamar asrama (bunk bed) yang homey di kawasan Jl. Semeru, dekat dengan Taman Slamet, Jl. Besar Ijen, dan area Stadion Gajayana.',
    supportingImages: [
      './assets/images/stay/homestay-semeru-1.jpg',
      './assets/images/stay/homestay-semeru-2.jpg'
    ],
    address: 'Jl. Semeru No. 64A, Kel. Oro-oro Dowo, Kec. Klojen, Kota Malang.',
    district: 'Oro-oro Dowo, Klojen',
    hours: '24 Jam',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Homestay+Semeru+Malang'
  },
  {
    id: 'S004',
    name: 'Kertanegara Premium Guest House',
    category: 'stay',
    theme: 'Stay / Accommodation',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.9738, 112.6176],
    image: './assets/images/stay/kertanegara-guest-house-1.jpg',
    description:
      'Guest house bernuansa hangat dan tenang di kawasan Gading Kasri / Jl. Semeru dengan area parkir luas serta akses dekat menuju kawasan kuliner Jl. Ijen dan Jl. Kawi.',
    supportingImages: [
      './assets/images/stay/kertanegara-guest-house-1.jpg',
      './assets/images/stay/kertanegara-guest-house-2.jpg'
    ],
    address: 'Jl. Semeru No. 59, Kel. Gading Kasri, Kec. Klojen, Kota Malang.',
    district: 'Gading Kasri, Klojen',
    hours: '24 Jam',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kertanegara+Premium+Guest+House+Malang'
  },
  {
    id: 'S005',
    name: 'Riche Heritage Hotel',
    category: 'stay',
    theme: 'Stay / Accommodation',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.9818, 112.6316],
    image: './assets/images/stay/riche-heritage-hotel-1.jpg',
    description:
      'Hotel bersejarah bergaya arsitektur art deco klasik di koridor Kayutangan Heritage (Jl. Basuki Rahmat), tepat di pusat kota dan bersebelahan dengan Alun-Alun Merdeka.',
    supportingImages: [
      './assets/images/stay/riche-heritage-hotel-1.jpg',
      './assets/images/stay/riche-heritage-hotel-2.jpg'
    ],
    address: 'Jl. Basuki Rahmat No. 1, Kel. Kauman, Kec. Klojen, Kota Malang.',
    district: 'Kauman, Klojen',
    hours: '24 Jam',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Riche+Heritage+Hotel+Malang'
  },

  /* ========================================================================
     Provisional Culinary & Stay Placeholders (Prototype Samples)
     ======================================================================== */
  {
    id: 'D001',
    name: 'Hotel Tugu Malang (Sample)',
    category: 'stay',
    isProvisional: true,
    coordinateStatus: 'provisional-test',
    coordinates: [-7.9773, 112.6331],
    image: './assets/images/stay.svg',
    description:
      'Provisional heritage stay placeholder near the central Tugu area. Used to test the two-tap marker preview and expandable bottom-sheet layout.',
    supportingText: [
      'Placeholder supporting section 01: Heritage architecture, courtyard dining notes, and visitor arrival guidance will be populated once verified research is complete.',
      'Placeholder supporting section 02: Additional room types, accessibility details, and historic collection highlights belong here.'
    ],
    supportingImages: [
      './assets/images/detail-placeholder.svg',
      './assets/images/stay.svg'
    ],
    district: 'Klojen (Provisional)',
    hours: '24 Hours (Placeholder)',
    website: 'https://www.tuguhotels.com/'
  },
  {
    id: 'D003',
    name: 'Culinary Sample 01 — Toko Oen Corner',
    category: 'culinary',
    isProvisional: true,
    coordinateStatus: 'provisional-test',
    coordinates: [-7.9803, 112.6309],
    image: './assets/images/culinary.svg',
    description:
      'Provisional culinary entry for testing category filtering and search selection transitions.',
    supportingText: [
      'Placeholder supporting section 01: Classic Malang culinary spot summary, signature menu items, and seating notes.',
      'Placeholder supporting section 02: Price range and peak visiting hours.'
    ],
    supportingImages: [
      './assets/images/detail-placeholder.svg',
      './assets/images/culinary.svg'
    ],
    district: 'Klojen (Provisional)',
    hours: '08:00 - 21:00 (Placeholder)',
    website: 'https://malangkota.go.id/'
  },
  {
    id: 'D005',
    name: 'Culinary Sample 02 — Ijen Street Eats',
    category: 'culinary',
    isProvisional: true,
    coordinateStatus: 'provisional-test',
    coordinates: [-7.9708, 112.6238],
    image: './assets/images/culinary.svg',
    description:
      'Provisional culinary sample along the western boulevard zone for testing viewport panning.',
    supportingText: [
      'Placeholder supporting section 01: Street food & cafe cluster notes along the boulevard.'
    ],
    supportingImages: ['./assets/images/detail-placeholder.svg'],
    district: 'Klojen (Provisional)',
    hours: '16:00 - 23:00 (Placeholder)'
  },
  {
    id: 'D008',
    name: 'Culinary Sample 03 — Suhat Night Market',
    category: 'culinary',
    isProvisional: true,
    coordinateStatus: 'provisional-test',
    coordinates: [-7.9435, 112.6202],
    image: './assets/images/culinary.svg',
    description:
      'Provisional culinary marker in Lowokwaru for search and zoom testing.',
    supportingImages: ['./assets/images/detail-placeholder.svg'],
    district: 'Lowokwaru (Provisional)',
    hours: '17:00 - 23:30 (Placeholder)'
  },
  {
    id: 'D011',
    name: 'Minimal Optional-Fields Sample',
    category: 'culinary',
    isProvisional: true,
    coordinateStatus: 'provisional-test',
    coordinates: [-7.9622, 112.6371]
    /* Intentionally omits optional fields to verify fallback safety */
  }
];
