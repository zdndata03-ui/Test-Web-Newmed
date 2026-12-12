/**
 * Provisional Transport Information Links & Transit Hub Markers.
 * Trans Jatim stops (TJ01–TJ11) are curated from the Terminal Hamid Rusdi <-> Terminal Batu
 * corridor list with standardized halt info, connected directions, operational placeholders,
 * exact location metadata, and direct Google Maps links.
 */
(function (app) {
  const DEFAULT_OPERATIONAL_INFO = [
    'Jam operasional: To be verified.',
    'Interval kedatangan: To be verified.',
    'Tarif: To be verified.'
  ];

  function buildGoogleMapsUrl(lat, lng) {
    return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  }

  const TRAIN_SCHEDULE_URL =
    'https://www.traveloka.com/id-id/kereta-api?id=6413206825285487658&adloc=id-id&kw=6413206825285487658_tiket%20kereta%20api%20ekonomi&gmt=b&gn=g&gd=c&gdm=&gcid=672961738012&gdp=&gdt=&gap=&pc=5&cp=6413206825285487658_ID_TR_SM_AU_AL_Google_RSA_ID_GEN_6413206825285487658_TCK&aid=158845549368&wid=kwd-297632094862&fid=&gid=9119212&utm_id=vlQ1EFCM&ad_id=672961738012&target_id=kwd-297632094862&click_id=CjwKCAiA_vPYBhA4EiwAiexW8g7s3EYzyU9JpiXtcr-8kj4xGg4cgjU2O3X_5_VoNpDX8dnbhPNuSRoCgN4QAvD_BwE&group_id=158845549368&gad_source=1&gad_campaignid=20522537249&gbraid=0AAAAADi60UlOiJ25fLm6QTbnZOHy3LckR&gclid=CjwKCAiA_vPYBhA4EiwAiexW8g7s3EYzyU9JpiXtcr-8kj4xGg4cgjU2O3X_5_VoNpDX8dnbhPNuSRoCgN4QAvD_BwE';
  const BUS_SCHEDULE_URL = 'https://www.traveloka.com/id-id/bus-and-shuttle/route/malang.surabaya';
  const TRANSJATIM_SCHEDULE_URL = 'https://majadigi.jatimprov.go.id/layanan/transjatim-ajaib-20';

  const TRANSPORT_LINKS = [
    {
      id: 'train',
      label: 'Train Hours',
      url: TRAIN_SCHEDULE_URL,
      description: 'Jadwal & tiket kereta api Traveloka',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="6" y="3" width="12" height="13" rx="3"/>
        <path d="M6 10h12"/>
        <circle cx="9.5" cy="13.5" r="0.8" fill="currentColor"/>
        <circle cx="14.5" cy="13.5" r="0.8" fill="currentColor"/>
        <path d="M8 16l-2 5M16 16l2 5M7 19h10"/>
      </svg>`
    },
    {
      id: 'bus',
      label: 'Bus Hours',
      url: BUS_SCHEDULE_URL,
      description: 'Jadwal & rute bus Traveloka Malang–Surabaya',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="5" y="4" width="14" height="13" rx="2.5"/>
        <path d="M5 11h14"/>
        <circle cx="8.5" cy="14" r="0.8" fill="currentColor"/>
        <circle cx="15.5" cy="14" r="0.8" fill="currentColor"/>
        <path d="M7 17v3M17 17v3"/>
      </svg>`
    },
    {
      id: 'trans_jatim',
      label: 'Trans Jatim',
      url: TRANSJATIM_SCHEDULE_URL,
      description: 'Informasi layanan Trans Jatim Majadigi Jatim',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 19V7a2 2 0 0 1 2-2h6"/>
        <rect x="9" y="7" width="11" height="10" rx="2"/>
        <path d="M9 12h11"/>
        <circle cx="12" cy="19.5" r="1.2"/>
        <circle cx="17" cy="19.5" r="1.2"/>
      </svg>`
    }
  ];

  const PROVISIONAL_TRANSIT_MARKERS = [
    /* Railway & Bus Terminals */
    {
      id: 'T001',
      name: 'Stasiun Malang Kotabaru',
      category: 'train_station',
      isTransit: true,
      isProvisional: true,
      coordinateStatus: 'provisional-test',
      coordinates: [-7.9776, 112.6368],
      image: './assets/images/transit.svg',
      description:
        'Simpul utama kereta api Kota Malang yang juga melayani transit Trans Jatim (Pemberhentian Stasiun Malang Kotabaru Barat di Jl. Trunojoyo No. 10 & Timur di Jl. Belakang Stasiun).',
      address: 'Jl. Trunojoyo No. 10 / Jl. Belakang Stasiun, Klojen–Kiduldalem, Kota Malang.',
      district: 'Klojen / Kiduldalem',
      website: TRAIN_SCHEDULE_URL
    },
    {
      id: 'T002',
      name: 'Stasiun Malang Kotalama',
      category: 'train_station',
      isTransit: true,
      isProvisional: true,
      coordinateStatus: 'provisional-test',
      coordinates: [-7.9946, 112.6295],
      image: './assets/images/transit.svg',
      description:
        'Stasiun kereta api di kawasan selatan Kota Malang untuk layanan perjalanan regional dan antarkota.',
      district: 'Ciptomulyo, Sukun',
      website: TRAIN_SCHEDULE_URL
    },
    {
      id: 'T003',
      name: 'Terminal Arjosari',
      category: 'bus_station',
      isTransit: true,
      isProvisional: true,
      coordinateStatus: 'provisional-test',
      coordinates: [-7.9341, 112.6584],
      image: './assets/images/transit.svg',
      description:
        'Terminal bus antarkota utama di bagian utara Kota Malang.',
      district: 'Arjosari, Blimbing',
      website: BUS_SCHEDULE_URL
    },

    /* Curated Trans Jatim Stops (Terminal Hamid Rusdi <-> Terminal Batu) */
    {
      id: 'TJ01',
      name: 'Terminal Hamid Rusdi (Trans Jatim)',
      category: 'trans_jatim',
      theme: 'Koridor Trans Jatim',
      isTransit: true,
      isProvisional: false,
      coordinateStatus: 'osm-area',
      coordinates: [-8.0205, 112.6330],
      image: './assets/images/transit.svg',
      description:
        'Terminal di bagian selatan Kota Malang yang menjadi titik awal dan titik akhir layanan Trans Jatim pada koridor Terminal Hamid Rusdi–Terminal Batu serta menghubungkan perjalanan menuju kawasan Gadang dan Kedungkandang.',
      connectedDirections: [
        'Terminal Hamid Rusdi — titik awal arah Terminal Batu.',
        'Terminal Hamid Rusdi — titik akhir arah Terminal Hamid Rusdi.',
        'GOR Ken Arok — titik koneksi lanjutan menuju sisi timur Kota Malang.'
      ],
      operationalInfo: [...DEFAULT_OPERATIONAL_INFO],
      address: 'Jl. Hamid Rusdi, Kel. Gadang, Kec. Sukun, Kota Malang.',
      district: 'Kel. Gadang, Kec. Sukun',
      googleMapsUrl: buildGoogleMapsUrl(-8.0205, 112.6330)
    },
    {
      id: 'TJ02',
      name: 'Halte Trans Jatim GOR Ken Arok',
      category: 'trans_jatim',
      theme: 'Koridor Trans Jatim',
      isTransit: true,
      isProvisional: false,
      coordinateStatus: 'osm-area',
      coordinates: [-8.0065, 112.6585],
      image: './assets/images/transit.svg',
      description:
        'Halte yang melayani kawasan olahraga GOR Ken Arok dan wilayah Kedungkandang di tenggara Kota Malang. Titik ini menghubungkan perjalanan dari Terminal Hamid Rusdi menuju pusat kota, Kota Batu, dan sebaliknya.',
      connectedDirections: [
        'GOR Ken Arok 1 — arah Terminal Batu.',
        'GOR Ken Arok 2 — arah Terminal Hamid Rusdi.',
        'Terminal Hamid Rusdi & Ki Ageng Gribig — titik koneksi koridor selatan–timur.'
      ],
      operationalInfo: [...DEFAULT_OPERATIONAL_INFO],
      address: 'Kawasan GOR Ken Arok, Jl. Kalianyar, Kec. Kedungkandang, Kota Malang.',
      district: 'Kec. Kedungkandang',
      googleMapsUrl: buildGoogleMapsUrl(-8.0065, 112.6585)
    },
    {
      id: 'TJ03',
      name: 'Halte Trans Jatim Ki Ageng Gribig',
      category: 'trans_jatim',
      theme: 'Koridor Trans Jatim',
      isTransit: true,
      isProvisional: false,
      coordinateStatus: 'osm-street',
      coordinates: [-7.9895, 112.6565],
      image: './assets/images/transit.svg',
      description:
        'Halte yang melayani koridor Jl. Ki Ageng Gribig di wilayah Kedungkandang, menghubungkan kawasan permukiman timur Kota Malang menuju Terminal Madyopuro, Sawojajar, serta kawasan GOR Ken Arok.',
      connectedDirections: [
        'Ki Ageng Gribig — arah Terminal Batu.',
        'Ki Ageng Gribig — arah Terminal Hamid Rusdi.',
        'Terminal Madyopuro & GOR Ken Arok — titik koneksi terdekat.'
      ],
      operationalInfo: [...DEFAULT_OPERATIONAL_INFO],
      address: 'Jl. Ki Ageng Gribig, Kec. Kedungkandang, Kota Malang.',
      district: 'Kec. Kedungkandang',
      googleMapsUrl: buildGoogleMapsUrl(-7.9895, 112.6565)
    },
    {
      id: 'TJ04',
      name: 'Terminal Madyopuro (Trans Jatim)',
      category: 'trans_jatim',
      theme: 'Koridor Trans Jatim',
      isTransit: true,
      isProvisional: false,
      coordinateStatus: 'osm-area',
      coordinates: [-7.9778, 112.6718],
      image: './assets/images/transit.svg',
      description:
        'Terminal penghubung di sisi timur Kota Malang kawasan Madyopuro yang melayani akses transportasi publik menuju kawasan Sawojajar, pusat kota, Terminal Batu, maupun Terminal Hamid Rusdi.',
      connectedDirections: [
        'Terminal Madyopuro — arah Terminal Batu.',
        'Terminal Madyopuro — arah Terminal Hamid Rusdi.',
        'Sawojajar & Ki Ageng Gribig — titik koneksi koridor timur.'
      ],
      operationalInfo: [...DEFAULT_OPERATIONAL_INFO],
      address: 'Jl. Danau Jonge No. 1, Kel. Madyopuro, Kec. Kedungkandang, Kota Malang.',
      district: 'Kel. Madyopuro, Kec. Kedungkandang',
      googleMapsUrl: buildGoogleMapsUrl(-7.9778, 112.6718)
    },
    {
      id: 'TJ05',
      name: 'Halte Trans Jatim Sawojajar',
      category: 'trans_jatim',
      theme: 'Koridor Trans Jatim',
      isTransit: true,
      isProvisional: false,
      coordinateStatus: 'osm-street',
      coordinates: [-7.9800, 112.6625],
      image: './assets/images/transit.svg',
      description:
        'Halte yang melayani kawasan permukiman dan pusat aktivitas Sawojajar di sekitar Jl. Danau Toba. Titik ini menghubungkan penumpang menuju pusat Kota Malang, Terminal Madyopuro, serta Terminal Batu.',
      connectedDirections: [
        'Sawojajar 1 — arah Terminal Batu.',
        'Sawojajar 2 — arah Terminal Hamid Rusdi.',
        'Terminal Madyopuro & Pasar Bunulrejo — titik koneksi berdekatan.'
      ],
      operationalInfo: [...DEFAULT_OPERATIONAL_INFO],
      address: 'Jl. Danau Toba, Kel. Sawojajar, Kec. Kedungkandang, Kota Malang.',
      district: 'Sawojajar, Kedungkandang',
      googleMapsUrl: buildGoogleMapsUrl(-7.9800, 112.6625)
    },
    {
      id: 'TJ06',
      name: 'Halte Trans Jatim Pasar Bunulrejo',
      category: 'trans_jatim',
      theme: 'Koridor Trans Jatim',
      isTransit: true,
      isProvisional: false,
      coordinateStatus: 'osm-street',
      coordinates: [-7.9668, 112.6435],
      image: './assets/images/transit.svg',
      description:
        'Halte yang melayani kawasan pasar tradisional dan permukiman Bunulrejo, menghubungkan perjalanan dari pusat kota kawasan Stasiun Malang Kotabaru Timur menuju Sawojajar dan Terminal Hamid Rusdi.',
      connectedDirections: [
        'Pasar Bunulrejo — arah Terminal Hamid Rusdi.',
        'Stasiun Malang Kotabaru Timur — titik koneksi dari arah pusat kota.',
        'Sawojajar 2 — titik koneksi lanjutan menuju Terminal Hamid Rusdi.'
      ],
      operationalInfo: [...DEFAULT_OPERATIONAL_INFO],
      address: 'Jl. Hamid Rusdi No. 8, Kel. Bunulrejo, Kec. Blimbing, Kota Malang.',
      district: 'Kel. Bunulrejo, Kec. Blimbing',
      googleMapsUrl: buildGoogleMapsUrl(-7.9668, 112.6435)
    },
    {
      id: 'TJ07',
      name: 'Halte Trans Jatim Kajoetangan',
      category: 'trans_jatim',
      theme: 'Koridor Trans Jatim',
      isTransit: true,
      isProvisional: false,
      coordinateStatus: 'osm-area',
      coordinates: [-7.9876, 112.6288],
      image: './assets/images/transit.svg',
      description:
        'Halte di pusat Kota Malang kawasan Kayutangan Heritage (Kauman, Klojen) yang menjadi titik akses utama menuju area wisata sejarah, pusat kota, serta koridor menuju Terminal Batu maupun Terminal Hamid Rusdi.',
      connectedDirections: [
        'Kajoetangan — arah Terminal Batu.',
        'Kajoetangan — arah Terminal Hamid Rusdi.',
        'Stasiun Malang Kotabaru (Barat/Timur) & Kawi — titik koneksi pusat kota.'
      ],
      operationalInfo: [...DEFAULT_OPERATIONAL_INFO],
      address: 'Jl. Basuki Rahmat, Kel. Kauman, Kec. Klojen, Kota Malang.',
      district: 'Kauman, Klojen',
      googleMapsUrl: buildGoogleMapsUrl(-7.9876, 112.6288)
    },
    {
      id: 'TJ08',
      name: 'Halte Trans Jatim Kawi (MOG)',
      category: 'trans_jatim',
      theme: 'Koridor Trans Jatim',
      isTransit: true,
      isProvisional: false,
      coordinateStatus: 'osm-street',
      coordinates: [-7.9778, 112.6194],
      image: './assets/images/transit.svg',
      description:
        'Halte yang melayani koridor Jl. Kawi di sekitar Mall Olympic Garden (MOG) dan kawasan Kauman, memudahkan akses transportasi publik ke pusat aktivitas kota, kawasan Ijen, dan koridor Trans Jatim.',
      connectedDirections: [
        'Kawi 1 — arah Terminal Batu (dekat Mall Olympic Garden).',
        'Kawi 2 — arah Terminal Hamid Rusdi (Jl. Kawi No. 35A).',
        'Kajoetangan & Ijen — titik koneksi di kawasan Klojen.'
      ],
      operationalInfo: [...DEFAULT_OPERATIONAL_INFO],
      address: 'Jl. Kawi (dekat Mall Olympic Garden / No. 35A), Kel. Kauman, Kec. Klojen, Kota Malang.',
      district: 'Kauman / Bareng, Klojen',
      googleMapsUrl: buildGoogleMapsUrl(-7.9778, 112.6194)
    },
    {
      id: 'TJ09',
      name: 'Halte Trans Jatim Veteran',
      category: 'trans_jatim',
      theme: 'Koridor Trans Jatim',
      isTransit: true,
      isProvisional: false,
      coordinateStatus: 'osm-street',
      coordinates: [-7.9570, 112.6206],
      image: './assets/images/transit.svg',
      description:
        'Halte yang melayani kawasan Jl. Veteran dan Penanggungan serta menjadi akses menuju koridor pendidikan dan taman kota, menghubungkan perjalanan antara kawasan Jl. Ijen dan koridor Jl. MT Haryono.',
      connectedDirections: [
        'Veteran 1 — arah Terminal Batu.',
        'Veteran 2 — arah Terminal Hamid Rusdi.',
        'Ijen & Ketawanggede — titik koneksi ke koridor Klojen dan Lowokwaru.'
      ],
      operationalInfo: [...DEFAULT_OPERATIONAL_INFO],
      address: 'Jl. Veteran, Kel. Penanggungan, Kec. Klojen, Kota Malang.',
      district: 'Penanggungan',
      googleMapsUrl: buildGoogleMapsUrl(-7.9570, 112.6206)
    },
    {
      id: 'TJ10',
      name: 'Halte Trans Jatim Dinoyo',
      category: 'trans_jatim',
      theme: 'Koridor Trans Jatim',
      isTransit: true,
      isProvisional: false,
      coordinateStatus: 'osm-street',
      coordinates: [-7.9405, 112.6068],
      image: './assets/images/transit.svg',
      description:
        'Halte yang melayani kawasan Dinoyo dan koridor Jl. MT Haryono di Kecamatan Lowokwaru, menghubungkan area kampus dan permukiman menuju pusat kota maupun kawasan Tlogomas dan Kota Batu.',
      connectedDirections: [
        'Dinoyo 1 — arah Terminal Batu.',
        'Dinoyo 2 — arah Terminal Hamid Rusdi.',
        'Ketawanggede & Tlogomas — titik koneksi sepanjang koridor Lowokwaru.'
      ],
      operationalInfo: [...DEFAULT_OPERATIONAL_INFO],
      address: 'Jl. MT Haryono, Kel. Dinoyo, Kec. Lowokwaru, Kota Malang.',
      district: 'Dinoyo, Lowokwaru',
      googleMapsUrl: buildGoogleMapsUrl(-7.9405, 112.6068)
    },
    {
      id: 'TJ11',
      name: 'Halte Trans Jatim Tlogomas',
      category: 'trans_jatim',
      theme: 'Koridor Trans Jatim',
      isTransit: true,
      isProvisional: false,
      coordinateStatus: 'osm-street',
      coordinates: [-7.9315, 112.6005],
      image: './assets/images/transit.svg',
      description:
        'Halte yang melayani kawasan Tlogomas dan menjadi salah satu titik akses transportasi publik di bagian barat laut Kota Malang. Titik ini menghubungkan perjalanan menuju kawasan Terminal Landungsari, Kota Batu, dan wilayah lain sesuai layanan koridor yang tersedia.',
      connectedDirections: [
        'Tlogomas 1 — arah Terminal Batu.',
        'Raya Tlogomas 2 — arah Terminal Hamid Rusdi.',
        'Terminal Landungsari — titik koneksi di perbatasan Malang–Dau.'
      ],
      operationalInfo: [...DEFAULT_OPERATIONAL_INFO],
      address: 'Jl. Raya Tlogomas, Kel. Tlogomas, Kec. Lowokwaru, Kota Malang.',
      district: 'Tlogomas, Lowokwaru',
      googleMapsUrl: buildGoogleMapsUrl(-7.9315, 112.6005)
    }
  ];

  app.TRANSPORT_LINKS = TRANSPORT_LINKS;
  app.PROVISIONAL_TRANSIT_MARKERS = PROVISIONAL_TRANSIT_MARKERS;
})((window.MalangApp = window.MalangApp || {}));
