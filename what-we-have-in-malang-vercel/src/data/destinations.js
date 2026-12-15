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
    tourismType: 'heritage',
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
    tourismType: 'heritage',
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
    tourismType: 'heritage',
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
    tourismType: 'thematic',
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
    tourismType: 'thematic',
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
    tourismType: 'nature',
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
    tourismType: 'nature',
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
    tourismType: 'nature',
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
    tourismType: 'waterpark',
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
    priceTier: 'budget',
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
    priceTier: 'mid',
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
    priceTier: 'budget',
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
    priceTier: 'mid',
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
    priceTier: 'mid',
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
  {
    id: 'S006',
    name: 'The Shalimar Boutique Hotel Malang',
    category: 'stay',
    priceTier: 'premium',
    theme: 'Stay / Accommodation',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.9718, 112.6238],
    image: './assets/images/stay/the-shalimar-boutique-hotel-1.jpg',
    description:
      'Hotel butik bintang lima bergaya arsitektur kolonial Art Deco tahun 1930-an di kawasan tenang Jalan Cerme dekat Taman Malabar dan Jl. Besar Ijen, lengkap dengan fasilitas spa, kolam renang, dan nuansa klasik.',
    supportingImages: [
      './assets/images/stay/the-shalimar-boutique-hotel-1.jpg',
      './assets/images/stay/the-shalimar-boutique-hotel-2.jpg'
    ],
    address: 'Jl. Cerme No. 16, Kel. Oro-oro Dowo, Kec. Klojen, Kota Malang.',
    district: 'Oro-oro Dowo, Klojen',
    hours: '24 Jam',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Shalimar+Boutique+Hotel+Malang'
  },
  {
    id: 'S007',
    name: 'Grand Mercure Malang Mirama',
    category: 'stay',
    priceTier: 'premium',
    theme: 'Stay / Accommodation',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.9422, 112.6485],
    image: './assets/images/stay/grand-mercure-malang-mirama-1.jpg',
    description:
      'Hotel modern bertingkat tinggi di koridor utara Kota Malang dengan fasilitas grand ballroom berkapasitas besar, panorama pegunungan Malang, serta akses cepat ke kawasan Blimbing dan pintu tol Singosari.',
    supportingImages: [
      './assets/images/stay/grand-mercure-malang-mirama-1.jpg',
      './assets/images/stay/grand-mercure-malang-mirama-2.jpg'
    ],
    address: 'Jl. Raden Panji Suroso No. 7, Kel. Purwodadi, Kec. Blimbing, Kota Malang.',
    district: 'Purwodadi, Blimbing',
    hours: '24 Jam',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Grand+Mercure+Malang+Mirama'
  },
  {
    id: 'S008',
    name: 'Hotel Santika Premiere Malang',
    category: 'stay',
    priceTier: 'premium',
    theme: 'Stay / Accommodation',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.9578, 112.6378],
    image: './assets/images/stay/hotel-santika-premiere-malang-1.jpg',
    description:
      'Hotel berbintang empat bernuansa bata merah tropis dengan kolam renang terbuka di halaman tengah (courtyard) yang dikelilingi balkon kamar di kawasan strategis Jalan Letjen Sutoyo.',
    supportingImages: [
      './assets/images/stay/hotel-santika-premiere-malang-1.jpg',
      './assets/images/stay/hotel-santika-premiere-malang-2.jpg'
    ],
    address: 'Jl. Letjen Sutoyo No. 79, Kel. Lowokwaru, Kec. Lowokwaru, Kota Malang.',
    district: 'Lowokwaru',
    hours: '24 Jam',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Santika+Premiere+Malang'
  },
  {
    id: 'S009',
    name: 'Hotel Tugu Malang',
    category: 'stay',
    priceTier: 'premium',
    theme: 'Stay / Accommodation',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.9773, 112.6331],
    image: './assets/images/stay/hotel-tugu-malang-1.jpg',
    value:
      'Menawarkan pengalaman menginap yang menggabungkan akomodasi mewah dengan sejarah dan budaya Indonesia.',
    description:
      'Memiliki konsep living museum dengan koleksi barang antik, artefak sejarah, serta perpaduan budaya Jawa dan Tionghoa.',
    attractions:
      'Interior klasik, koleksi benda bersejarah, restoran tematik, taman tropis, dan pengalaman wisata budaya di dalam hotel.',
    supportingImages: [
      './assets/images/stay/hotel-tugu-malang-1.jpg',
      './assets/images/stay/hotel-tugu-malang-2.jpg'
    ],
    address: 'Jl. Tugu No. 3, Kel. Kauman, Kec. Klojen, Kota Malang.',
    district: 'Kauman, Klojen',
    budget:
      'Weekday: Rp1.400.000–2.000.000/malam\nWeekend: Rp1.600.000–2.500.000/malam',
    bookingUrl: 'https://tuguhotels.com/hotels/malang/booking/',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Tugu+Malang'
  },
  {
    id: 'S010',
    name: 'Onotaki Inn Syariah Boutique Hotel',
    category: 'stay',
    priceTier: 'mid',
    theme: 'Stay / Accommodation',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.9525, 112.6311],
    image: './assets/images/stay.svg',
    value:
      'Menawarkan pengalaman menginap dengan konsep tematik Jepang yang nyaman dan relatif terjangkau.',
    description:
      'Menggabungkan estetika Jepang dengan konsep penginapan syariah dalam skala boutique hotel.',
    attractions:
      'Desain interior bertema Jepang, kafe dengan hidangan Jepang seperti takoyaki dan gyoza, serta rooftop café untuk bersantai.',
    address: 'Jl. Bungur No. 25, Kel. Lowokwaru, Kec. Lowokwaru, Kota Malang.',
    district: 'Lowokwaru',
    budget:
      'Weekday: Rp300.000–420.000/malam\nWeekend: Rp350.000–500.000/malam',
    bookingUrl:
      'https://www.traveloka.com/id-id/hotel/indonesia/onotaki-inn-syariah-boutique-hotel-9000007991201',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Onotaki+Inn+Syariah+Boutique+Hotel+Malang'
  },

  /* ========================================================================
     Culinary (User-Provided Photo Assets)
     ======================================================================== */
  {
    id: 'C001',
    name: 'Bakso President Malang',
    category: 'culinary',
    priceTier: 'budget',
    theme: 'Kuliner Legendaris Malang',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.9623, 112.6368],
    image: './assets/images/culinary/bakso-president-malang-1.jpg',
    description:
      'Kedai bakso legendaris di Kota Malang sejak era 1970-an yang terkenal dengan sajian bakso bakar, bakso urat, dan lokasi ikoniknya persis di tepi rel kereta api aktif.',
    supportingImages: [
      './assets/images/culinary/bakso-president-malang-1.jpg',
      './assets/images/culinary/bakso-president-malang-2.jpg'
    ],
    address: 'Jl. Batanghari No. 5, Kel. Rampal Celaket, Kec. Klojen, Kota Malang.',
    district: 'Rampal Celaket, Klojen',
    hours: 'Setiap hari: 08.00 – 21.30 WIB',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bakso+President+Malang'
  },
  {
    id: 'C002',
    name: 'Cafe Bunker Gedong Ijen',
    category: 'culinary',
    priceTier: 'mid',
    theme: 'Kafe Heritage & Sejarah',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.9764, 112.6215],
    image: './assets/images/culinary/cafe-bunker-gedong-ijen-1.jpg',
    description:
      'Kafe berkonsep bangunan kolonial Belanda di kawasan Ijen yang memiliki bunker bawah tanah bersejarah dari era 1930-an serta area nongkrong indoor dan taman luar ruang.',
    supportingImages: [
      './assets/images/culinary/cafe-bunker-gedong-ijen-1.jpg',
      './assets/images/culinary/cafe-bunker-gedong-ijen-2.jpg'
    ],
    address: 'Jl. Terusan Ijen No. 2B, Kel. Bareng, Kec. Klojen, Kota Malang.',
    district: 'Bareng, Klojen',
    hours: 'Senin – Jumat: 10.00 – 23.00 WIB\nSabtu – Minggu: 07.00 – 23.00 WIB',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cafe+Bunker+Gedong+Ijen+Malang'
  },
  {
    id: 'C003',
    name: 'Comic Cafe',
    category: 'culinary',
    priceTier: 'mid',
    theme: 'Kafe Tematik & Board Game',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.9542, 112.6218],
    image: './assets/images/culinary/comic-cafe-1.jpg',
    description:
      'Kafe tematik di kawasan Soekarno-Hatta / Jatimulyo yang memadukan sajian makanan dan minuman dengan koleksi komik, action figure, serta permainan board game untuk pengunjung.',
    supportingImages: [
      './assets/images/culinary/comic-cafe-1.jpg',
      './assets/images/culinary/comic-cafe-2.jpg'
    ],
    address: 'Jl. Bunga Coklat No. 11, Kel. Jatimulyo, Kec. Lowokwaru, Kota Malang.',
    district: 'Jatimulyo, Lowokwaru',
    hours: 'Selasa – Minggu: 13.00 – 22.00 WIB (Senin tutup)',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Comic+Cafe+Malang'
  },
  {
    id: 'C004',
    name: 'Frutopia',
    category: 'culinary',
    priceTier: 'budget',
    theme: 'Minuman Buah Segar & Sehat',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.9490, 112.6235],
    image: './assets/images/culinary/frutopia-1.jpg',
    description:
      'Kedai minuman berbahan buah segar alami seperti jus, smoothies, dan fruit blend tanpa tambahan pemanis buatan dengan suasana tempat yang bersih dan modern.',
    supportingImages: [
      './assets/images/culinary/frutopia-1.jpg',
      './assets/images/culinary/frutopia-2.jpg'
    ],
    address: 'Jl. Junggo No. 10, Kec. Lowokwaru, Kota Malang.',
    district: 'Lowokwaru',
    hours: 'Setiap hari: 07.00 – 21.00 WIB',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Frutopia+Jl.+Junggo+Malang'
  },
  {
    id: 'C005',
    name: 'Kampung Wisata Sanan',
    category: 'culinary',
    priceTier: 'budget',
    theme: 'Sentra Kuliner & Oleh-Oleh Tempe',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.9606, 112.6435],
    image: './assets/images/culinary/kampung-wisata-sanan-1.jpg',
    description:
      'Sentra industri rumah tangga sekaligus pusat wisata kuliner oleh-oleh tempe dan keripik tempe aneka rasa khas Kota Malang yang telah berdiri secara turun-temurun.',
    supportingImages: [
      './assets/images/culinary/kampung-wisata-sanan-1.jpg',
      './assets/images/culinary/kampung-wisata-sanan-2.jpg'
    ],
    address: 'Jl. Sanan Gang III, Kel. Purwantoro, Kec. Blimbing, Kota Malang.',
    district: 'Purwantoro, Blimbing',
    hours: 'Kawasan 24 Jam (Sentra oleh-oleh umumnya 08.00 – 20.00 WIB)',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kampung+Wisata+Sanan+Malang'
  },
  {
    id: 'C006',
    name: 'Laoban Kopitiam Malang',
    category: 'culinary',
    priceTier: 'mid',
    theme: 'Kopitiam & Sarapan Pagi',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.9452, 112.6168],
    image: './assets/images/culinary/laoban-kopitiam-malang-1.jpg',
    description:
      'Kedai kopitiam populer dengan menu khas kaya toast, roti bakar srikaya, mie laksa, dimsum, serta kopi tarik hangat bernuansa klasik modern.',
    supportingImages: [
      './assets/images/culinary/laoban-kopitiam-malang-1.jpg',
      './assets/images/culinary/laoban-kopitiam-malang-2.jpg'
    ],
    address: 'Jl. Soekarno Hatta Indah No. 17, Kel. Mojolangu, Kec. Lowokwaru, Kota Malang.',
    district: 'Mojolangu, Lowokwaru',
    hours: 'Setiap hari: 07.00 – 21.00 WIB',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Laoban+Kopitiam+Malang'
  },
  {
    id: 'C007',
    name: 'Maguroya Sushi Dining',
    category: 'culinary',
    priceTier: 'premium',
    theme: 'Restoran Jepang & Sushi',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.9788, 112.6165],
    image: './assets/images/culinary/maguroya-sushi-dining-1.jpg',
    description:
      'Restoran Jepang di kawasan Jalan Kawi yang menyajikan beragam hidangan sushi, sashimi, donburi, dan menu khas Jepang bergaya interior kayu minimalis.',
    supportingImages: [
      './assets/images/culinary/maguroya-sushi-dining-1.jpg',
      './assets/images/culinary/maguroya-sushi-dining-2.jpg'
    ],
    address: 'Jl. Kawi Ruko No. 51, Kel. Bareng, Kec. Klojen, Kota Malang.',
    district: 'Bareng, Klojen',
    hours: 'Senin – Minggu: 12.00 – 15.00 & 18.00 – 21.00 WIB (Selasa tutup)',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Maguroya+Sushi+Dining+Malang'
  },
  {
    id: 'C008',
    name: 'Setumpuk',
    category: 'culinary',
    priceTier: 'budget',
    theme: 'Kuliner Stirfry & Rice Bowl',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.9746, 112.6268],
    image: './assets/images/culinary/setumpuk-1.jpg',
    description:
      'Tempat makan berkonsep oseng Nusantara dan stirfry prasmanan pilih topping sendiri di kawasan Jalan Bromo dengan sajian hangat dan bumbu khas rumahan.',
    supportingImages: [
      './assets/images/culinary/setumpuk-1.jpg',
      './assets/images/culinary/setumpuk-2.jpg'
    ],
    address: 'Jl. Bromo No. 33, Kel. Oro-oro Dowo, Kec. Klojen, Kota Malang.',
    district: 'Oro-oro Dowo, Klojen',
    hours: 'Setiap hari: 09.00 – 21.30 WIB',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Setumpuk+Jl.+Bromo+Malang'
  },
  {
    id: 'C009',
    name: 'Taman Indie Resto',
    category: 'culinary',
    priceTier: 'premium',
    theme: 'Restoran Jawa & Nuansa Alam',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.9397, 112.6642],
    image: './assets/images/culinary/taman-indie-resto-1.jpg',
    description:
      'Restoran keluarga bernuansa pendopo Jawa asri di tepi sungai kawasan Araya dengan menu masakan tradisional Nusantara dan suasana taman hijau yang sejuk.',
    supportingImages: [
      './assets/images/culinary/taman-indie-resto-1.jpg',
      './assets/images/culinary/taman-indie-resto-2.jpg'
    ],
    address: 'Jl. Araya Megah No. 9, Kel. Pandanwangi, Kec. Blimbing, Kota Malang.',
    district: 'Pandanwangi, Blimbing',
    hours: 'Selasa – Minggu: 11.00 – 21.00 WIB (Senin tutup)',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Taman+Indie+Resto+Malang'
  },
  {
    id: 'C010',
    name: 'Toko Oen Malang',
    category: 'culinary',
    priceTier: 'premium',
    theme: 'Kuliner Heritage & Es Krim Klasik',
    isProvisional: false,
    coordinateStatus: 'osm-poi',
    coordinates: [-7.9806, 112.6305],
    image: './assets/images/culinary/toko-oen-malang-1.jpg',
    description:
      'Restoran sekaligus toko es krim klasik peninggalan era kolonial sejak 1930 di koridor Kayutangan Heritage yang mempertahankan resep es krim rumahan dan menu Eropa-Nusantara.',
    supportingImages: [
      './assets/images/culinary/toko-oen-malang-1.jpg',
      './assets/images/culinary/toko-oen-malang-2.jpg'
    ],
    address: 'Jl. Jenderal Basuki Rahmat No. 5, Kel. Kauman, Kec. Klojen, Kota Malang.',
    district: 'Kauman, Klojen',
    hours: 'Setiap hari: 08.00 – 21.30 WIB',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Toko+Oen+Malang'
  }
];
