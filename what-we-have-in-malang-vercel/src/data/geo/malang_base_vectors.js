/**
 * Local Kota Malang Vector Base Reference (Brantas River, Major Arterials, Green Spaces).
 * Ensures the GTA V-inspired Kota Malang map always renders crisply on file:// or offline,
 * while seamlessly complementing online map tiles when available.
 */
(function (app) {
  app.MALANG_BASE_VECTORS = {
    river: [
      // Sungai Brantas corridor flowing north-to-south through Kota Malang
      [
        [-7.915, 112.607],
        [-7.928, 112.610],
        [-7.941, 112.615],
        [-7.953, 112.620],
        [-7.963, 112.627],
        [-7.971, 112.633],
        [-7.979, 112.636],
        [-7.985, 112.637],
        [-7.994, 112.634],
        [-8.006, 112.631],
        [-8.022, 112.628],
        [-8.041, 112.625]
      ]
    ],
    primaryRoads: [
      // Corridor North-South Utama: Jl. Ahmad Yani -> Letjen S. Parman -> Sutoyo -> Jaksa Agung Suprapto -> Basuki Rahmat -> Merdeka -> Kol. Sugiono
      [
        [-7.916, 112.656],
        [-7.934, 112.658],
        [-7.947, 112.648],
        [-7.958, 112.639],
        [-7.967, 112.634],
        [-7.974, 112.632],
        [-7.981, 112.630],
        [-7.986, 112.631],
        [-7.995, 112.630],
        [-8.012, 112.632],
        [-8.034, 112.633]
      ],
      // Corridor Soekarno-Hatta -> Mayjen Panjaitan -> Bandung -> Ijen -> Kawi -> Langsep -> S. Supriadi
      [
        [-7.931, 112.620],
        [-7.941, 112.621],
        [-7.951, 112.618],
        [-7.961, 112.621],
        [-7.968, 112.623],
        [-7.974, 112.624],
        [-7.980, 112.623],
        [-7.987, 112.619],
        [-7.998, 112.618],
        [-8.016, 112.616]
      ],
      // Corridor West-East: Tlogomas -> MT Haryono -> Soekarno-Hatta -> Ciliwung -> Sulfat -> Sawojajar
      [
        [-7.926, 112.596],
        [-7.939, 112.607],
        [-7.945, 112.615],
        [-7.947, 112.625],
        [-7.951, 112.639],
        [-7.956, 112.649],
        [-7.966, 112.657],
        [-7.975, 112.660]
      ],
      // Corridor Central West-East: Dieng -> Kawi -> Semeru -> Kahuripan -> Tugu -> Panglima Sudirman -> Hamid Rusdi
      [
        [-7.976, 112.606],
        [-7.977, 112.618],
        [-7.977, 112.628],
        [-7.977, 112.634],
        [-7.978, 112.641],
        [-7.982, 112.649],
        [-7.990, 112.658],
        [-8.006, 112.662]
      ]
    ],
    secondaryRoads: [
      // Jl. Jakarta & Oro-oro Dowo grid
      [
        [-7.965, 112.613],
        [-7.966, 112.620],
        [-7.968, 112.627],
        [-7.967, 112.634]
      ],
      // Jl. Sumbersari -> Gajayana -> Dinoyo
      [
        [-7.964, 112.613],
        [-7.956, 112.613],
        [-7.947, 112.612],
        [-7.938, 112.609]
      ],
      // Jl. Cakalang -> Polowijen -> Blimbing
      [
        [-7.929, 112.641],
        [-7.934, 112.648],
        [-7.935, 112.658]
      ],
      // Jl. Karya Timur -> Purwantoro
      [
        [-7.948, 112.643],
        [-7.954, 112.640],
        [-7.958, 112.639]
      ],
      // Jl. Embong Brantas -> Jodipan -> Polehan -> Kedungkandang
      [
        [-7.981, 112.631],
        [-7.982, 112.638],
        [-7.984, 112.647],
        [-7.988, 112.658]
      ],
      // Southern Sukun connector
      [
        [-7.994, 112.604],
        [-7.996, 112.618],
        [-7.995, 112.630]
      ],
      // Tol Pandaan-Malang eastern edge
      [
        [-7.916, 112.671],
        [-7.945, 112.678],
        [-7.977, 112.681],
        [-8.012, 112.676]
      ]
    ],
    parks: [
      {
        name: 'Hutan Kota Malabar',
        coords: [
          [-7.9675, 112.6258],
          [-7.9675, 112.6281],
          [-7.9698, 112.6281],
          [-7.9698, 112.6258]
        ]
      },
      {
        name: 'Alun-Alun Tugu',
        coords: [
          [-7.9768, 112.6331],
          [-7.9768, 112.6347],
          [-7.9784, 112.6347],
          [-7.9784, 112.6331]
        ]
      },
      {
        name: 'Alun-Alun Merdeka',
        coords: [
          [-7.9818, 112.6298],
          [-7.9818, 112.6316],
          [-7.9834, 112.6316],
          [-7.9834, 112.6298]
        ]
      },
      {
        name: 'Lapangan Rampal',
        coords: [
          [-7.9722, 112.6410],
          [-7.9722, 112.6455],
          [-7.9756, 112.6455],
          [-7.9756, 112.6410]
        ]
      }
    ],
    roadLabels: [
      { name: 'Jl. Ahmad Yani', coords: [-7.937, 112.655], kind: 'arterial' },
      { name: 'Jl. Letjen S. Parman', coords: [-7.951, 112.644], kind: 'arterial' },
      { name: 'Jl. Letjen Sutoyo', coords: [-7.960, 112.637], kind: 'arterial' },
      { name: 'Jl. Basuki Rahmat', coords: [-7.979, 112.631], kind: 'arterial' },
      { name: 'Jl. Kol. Sugiono', coords: [-8.006, 112.632], kind: 'arterial' },
      { name: 'Jl. Soekarno-Hatta', coords: [-7.946, 112.620], kind: 'arterial' },
      { name: 'Jl. MT Haryono', coords: [-7.943, 112.611], kind: 'arterial' },
      { name: 'Jl. Raya Tlogomas', coords: [-7.931, 112.600], kind: 'arterial' },
      { name: 'Jl. Besar Ijen', coords: [-7.971, 112.623], kind: 'arterial' },
      { name: 'Jl. Kawi', coords: [-7.977, 112.621], kind: 'arterial' },
      { name: 'Jl. Veteran', coords: [-7.959, 112.619], kind: 'arterial' },
      { name: 'Jl. S. Supriadi', coords: [-8.004, 112.618], kind: 'arterial' },
      { name: 'Jl. Danau Toba', coords: [-7.978, 112.662], kind: 'arterial' },
      { name: 'Jl. Ki Ageng Gribig', coords: [-7.989, 112.657], kind: 'arterial' },
      { name: 'Jl. Hamid Rusdi', coords: [-8.017, 112.638], kind: 'arterial' },
      { name: 'Jl. Panji Suroso', coords: [-7.939, 112.650], kind: 'secondary' },
      { name: 'Tol Pandaan–Malang', coords: [-7.962, 112.680], kind: 'toll' },
      { name: 'Sungai Brantas', coords: [-7.986, 112.638], kind: 'river' }
    ],
    areaLabels: [
      { name: 'Tlogomas', coords: [-7.929, 112.604] },
      { name: 'Dinoyo', coords: [-7.940, 112.606] },
      { name: 'Mojolangu', coords: [-7.935, 112.627] },
      { name: 'Sumbersari', coords: [-7.958, 112.612] },
      { name: 'Ketawanggede', coords: [-7.951, 112.615] },
      { name: 'Polowijen', coords: [-7.926, 112.642] },
      { name: 'Arjosari', coords: [-7.928, 112.660] },
      { name: 'Purwantoro', coords: [-7.953, 112.645] },
      { name: 'Pandanwangi / Araya', coords: [-7.940, 112.664] },
      { name: 'Oro-oro Dowo', coords: [-7.967, 112.628] },
      { name: 'Rampal Celaket', coords: [-7.966, 112.637] },
      { name: 'Gading Kasri', coords: [-7.973, 112.615] },
      { name: 'Bareng', coords: [-7.981, 112.618] },
      { name: 'Kayutangan', coords: [-7.982, 112.630] },
      { name: 'Kiduldalem', coords: [-7.983, 112.637] },
      { name: 'Bunulrejo', coords: [-7.968, 112.646] },
      { name: 'Sawojajar', coords: [-7.973, 112.660] },
      { name: 'Madyopuro', coords: [-7.979, 112.673] },
      { name: 'Kotalama', coords: [-7.994, 112.636] },
      { name: 'Bandulan', coords: [-7.988, 112.606] },
      { name: 'Gadang', coords: [-8.021, 112.633] }
    ],
    outOfCityDirections: [
      { label: '↑ Surabaya / Singosari', coords: [-7.912, 112.656], dir: 'n' },
      { label: '↗ Tol Pandaan–Malang', coords: [-7.917, 112.674], dir: 'ne' },
      { label: '↖ Kota Batu / Pujon', coords: [-7.925, 112.592], dir: 'nw' },
      { label: '← Dau / Wagir', coords: [-7.968, 112.588], dir: 'w' },
      { label: '→ Tumpang / Bromo / Bandara', coords: [-7.963, 112.687], dir: 'e' },
      { label: '↓ Kepanjen / Blitar', coords: [-8.040, 112.633], dir: 's' },
      { label: '↘ Dampit / Pantai Selatan', coords: [-8.024, 112.672], dir: 'se' }
    ]
  };
})((window.MalangApp = window.MalangApp || {}));
