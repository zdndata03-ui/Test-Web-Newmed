/**
 * Data-driven category & icon registry.
 * Shared across Map Markers, Category Filters, Search Results, and Map Key Legend.
 * Add or update categories here without modifying UI components.
 */

(function (app) {
  const CATEGORY_CONFIG = [
  {
    id: 'user_location',
    name: 'Your Location',
    filterLabel: 'Your Location',
    inFilterBar: false,
    status: 'active',
    description: 'Titik lokasi pengguna saat ini sebagai acuan navigasi.',
    accentColor: '#A85F45',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="8.2" r="4.3"/>
      <path d="M5.2 20.2a6.8 6.8 0 0 1 13.6 0"/>
    </svg>`
  },
  {
    id: 'tourism',
    name: 'Tourist Destination',
    filterLabel: 'Tourism',
    inFilterBar: true,
    status: 'active',
    description: 'Landmarks, heritage districts, parks, and cultural spots.',
    accentColor: '#68765A',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="4.5" r="2"/>
      <path d="M9 21l2-6.5 2.5 2.5V21"/>
      <path d="M7.5 14l2-5.5 3 1.5 2.5 2.5"/>
      <path d="M17 9v12"/>
    </svg>`
  },
  {
    id: 'culinary',
    name: 'Culinary',
    filterLabel: 'Culinary',
    inFilterBar: true,
    status: 'active',
    description: 'Local dishes, historic cafes, and food streets.',
    accentColor: '#A85F45',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M4 3v7a3 3 0 0 0 6 0V3"/>
      <path d="M7 3v18"/>
      <path d="M16 3c-1.7 0-3 1.8-3 4s1.3 4 3 4v10"/>
      <path d="M19 3v18"/>
    </svg>`
  },
  {
    id: 'stay',
    name: 'Stay / Accommodation',
    filterLabel: 'Stay',
    inFilterBar: true,
    status: 'active',
    description: 'Heritage hotels, guesthouses, and lodgings.',
    accentColor: '#302F2B',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16"/>
      <path d="M2 21h20"/>
      <path d="M8 7h2M14 7h2M8 11h2M14 11h2M10 21v-5h4v5"/>
    </svg>`
  },
  {
    id: 'train_station',
    name: 'Train Station',
    filterLabel: 'Train Station',
    inFilterBar: false,
    status: 'active',
    description: 'Railway stations serving Kota Malang.',
    accentColor: '#302F2B',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="6" y="3" width="12" height="13" rx="3"/>
      <path d="M6 10h12"/>
      <circle cx="9.5" cy="13.5" r="0.8" fill="currentColor"/>
      <circle cx="14.5" cy="13.5" r="0.8" fill="currentColor"/>
      <path d="M8 16l-2 5M16 16l2 5M7 19h10"/>
    </svg>`
  },
  {
    id: 'bus_station',
    name: 'Bus Station',
    filterLabel: 'Bus Station',
    inFilterBar: false,
    status: 'active',
    description: 'Intercity and regional bus terminals.',
    accentColor: '#302F2B',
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
    name: 'Trans Jatim',
    filterLabel: 'Trans Jatim',
    inFilterBar: true,
    status: 'active',
    description: 'Trans Jatim regional corridor stops.',
    accentColor: '#68765A',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 19V7a2 2 0 0 1 2-2h6"/>
      <rect x="9" y="7" width="11" height="10" rx="2"/>
      <path d="M9 12h11"/>
      <circle cx="12" cy="19.5" r="1.2"/>
      <circle cx="17" cy="19.5" r="1.2"/>
    </svg>`
  },

  /* Reserved icon slots (4-6 spare spaces for upcoming marker types) */
  { id: 'reserved_01', name: 'Reserved Slot 01', status: 'reserved', inFilterBar: false },
  { id: 'reserved_02', name: 'Reserved Slot 02', status: 'reserved', inFilterBar: false },
  { id: 'reserved_03', name: 'Reserved Slot 03', status: 'reserved', inFilterBar: false },
  { id: 'reserved_04', name: 'Reserved Slot 04', status: 'reserved', inFilterBar: false },
  { id: 'reserved_05', name: 'Reserved Slot 05', status: 'reserved', inFilterBar: false }
];

  const TOURISM_SUBTYPE_CONFIG = {
    nature: {
      id: 'nature',
      name: 'Wisata Alam & Taman',
      shortLabel: 'Wisata Alam',
      description: 'Hutan kota, taman hijau, dan edukasi lingkungan.',
      color: '#536B46',
      bgColor: '#F7F3E9',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 3l-5 7h3l-3.5 6h11L14 10h3l-5-7z"/>
        <path d="M12 16v5"/>
      </svg>`
    },
    heritage: {
      id: 'heritage',
      name: 'Wisata Sejarah & Budaya',
      shortLabel: 'Sejarah & Budaya (Non-Alam)',
      description: 'Museum, kampung sejarah, dan pelestarian tradisi.',
      color: '#9E4E34',
      bgColor: '#F7F3E9',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 10l9-6 9 6"/>
        <path d="M4 10h16"/>
        <path d="M7 10v8M12 10v8M17 10v8"/>
        <path d="M3 20h18"/>
      </svg>`
    },
    thematic: {
      id: 'thematic',
      name: 'Kampung Tematik',
      shortLabel: 'Kampung Tematik (Non-Alam)',
      description: 'Kampung warna/tematik unik dan seni mural warga.',
      color: '#47667C',
      bgColor: '#F7F3E9',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 12l5-5 5 5"/>
        <path d="M5 10.5V20h6v-9.5"/>
        <path d="M12 13l4.5-4.5L21 13"/>
        <path d="M13 12V20h6v-8"/>
      </svg>`
    },
    waterpark: {
      id: 'waterpark',
      name: 'Waterpark / Wisata Air',
      shortLabel: 'Waterpark & Wisata Air',
      description: 'Kolam renang, taman bermain air, dan rekreasi keluarga.',
      color: '#2E7B82',
      bgColor: '#F7F3E9',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 3c2 2.5 3 4.2 3 5.8a3 3 0 1 1-6 0C9 7.2 10 5.5 12 3z"/>
        <path d="M3 15c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>
        <path d="M3 19.5c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>
      </svg>`
    },
    zoo: {
      id: 'zoo',
      name: 'Kebun Binatang / Zoo',
      shortLabel: 'Kebun Binatang / Zoo',
      description: 'Taman satwa, konservasi fauna, dan wisata edukasi hewan.',
      color: '#A66D28',
      bgColor: '#F7F3E9',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="7" cy="8.5" r="1.6"/>
        <circle cx="10.5" cy="5.8" r="1.6"/>
        <circle cx="14.5" cy="5.8" r="1.6"/>
        <circle cx="17.5" cy="8.8" r="1.6"/>
        <path d="M7.5 16.5c0-2.7 2-4.7 4.5-4.7s4.5 2 4.5 4.7c0 1.8-1.4 3-3 3-.8 0-1.1-.4-1.5-.4s-.7.4-1.5.4c-1.6 0-3-1.2-3-3z"/>
      </svg>`
    }
  };

  const PRICE_TIER_CONFIG = {
    budget: {
      id: 'budget',
      label: 'Ekonomis / Terjangkau ($)',
      shortLabel: '$ Terjangkau',
      stayBorder: '#68765A',
      stayBg: '#F7F3E9',
      stayIcon: '#536B46',
      culinaryBorder: '#B86D52',
      culinaryBg: '#F7F3E9',
      culinaryIcon: '#A85F45',
      isGold: false
    },
    mid: {
      id: 'mid',
      label: 'Menengah ($$)',
      shortLabel: '$$ Menengah',
      stayBorder: '#302F2B',
      stayBg: '#E9E0CC',
      stayIcon: '#302F2B',
      culinaryBorder: '#8C4128',
      culinaryBg: '#E9E0CC',
      culinaryIcon: '#8C4128',
      isGold: false
    },
    premium: {
      id: 'premium',
      label: 'Mahal / Premium ($$$)',
      shortLabel: '$$$ Mahal (Emas)',
      stayBorder: '#D4AF37',
      stayBg: '#2E2A23',
      stayIcon: '#F0C652',
      culinaryBorder: '#D4AF37',
      culinaryBg: '#2E2A23',
      culinaryIcon: '#F0C652',
      isGold: true
    }
  };

  const CATEGORY_MAP = Object.fromEntries(
    CATEGORY_CONFIG.map((cat) => [cat.id, cat])
  );

  function getCategoryById(id) {
    return CATEGORY_MAP[id] || CATEGORY_MAP.tourism;
  }

  function getMarkerAppearance(item) {
    const base = getCategoryById(item?.category);
    if (!item) {
      return {
        category: base,
        iconSvg: base.iconSvg,
        accentColor: base.accentColor,
        bgColor: '#F7F3E9',
        borderColor: base.accentColor,
        subLabel: base.filterLabel,
        isGold: false
      };
    }

    if (item.category === 'tourism' && item.tourismType && TOURISM_SUBTYPE_CONFIG[item.tourismType]) {
      const sub = TOURISM_SUBTYPE_CONFIG[item.tourismType];
      return {
        category: base,
        subtype: sub,
        iconSvg: sub.iconSvg,
        accentColor: sub.color,
        bgColor: sub.bgColor,
        borderColor: sub.color,
        subLabel: sub.name,
        isGold: false
      };
    }

    if ((item.category === 'stay' || item.category === 'culinary') && item.priceTier && PRICE_TIER_CONFIG[item.priceTier]) {
      const tier = PRICE_TIER_CONFIG[item.priceTier];
      const isStay = item.category === 'stay';
      return {
        category: base,
        priceTier: tier,
        iconSvg: base.iconSvg,
        accentColor: isStay ? tier.stayIcon : tier.culinaryIcon,
        bgColor: isStay ? tier.stayBg : tier.culinaryBg,
        borderColor: isStay ? tier.stayBorder : tier.culinaryBorder,
        subLabel: tier.label,
        isGold: tier.isGold
      };
    }

    return {
      category: base,
      iconSvg: base.iconSvg,
      accentColor: item.category === 'user_location' ? '#F7F3E9' : base.accentColor,
      bgColor: item.category === 'user_location' ? '#A85F45' : '#F7F3E9',
      borderColor: item.category === 'user_location' ? '#302F2B' : base.accentColor,
      subLabel: base.filterLabel,
      isGold: false
    };
  }

  function getConfirmedCategories() {
    return CATEGORY_CONFIG.filter((cat) => cat.status === 'active');
  }

  function getFilterCategories() {
    const order = ['culinary', 'tourism', 'stay', 'trans_jatim'];
    return CATEGORY_CONFIG
      .filter((cat) => cat.status === 'active' && cat.inFilterBar)
      .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  }

  function getReservedSlots() {
    return CATEGORY_CONFIG.filter((cat) => cat.status === 'reserved');
  }

  app.CATEGORY_CONFIG = CATEGORY_CONFIG;
  app.TOURISM_SUBTYPE_CONFIG = TOURISM_SUBTYPE_CONFIG;
  app.PRICE_TIER_CONFIG = PRICE_TIER_CONFIG;
  app.getCategoryById = getCategoryById;
  app.getMarkerAppearance = getMarkerAppearance;
  app.getConfirmedCategories = getConfirmedCategories;
  app.getFilterCategories = getFilterCategories;
  app.getReservedSlots = getReservedSlots;
})((window.MalangApp = window.MalangApp || {}));
