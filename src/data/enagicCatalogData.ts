export type EnagicCategory =
  | 'All'
  | 'Water Ionizers'
  | 'Spa System'
  | 'Radiation Shield'
  | 'Filters & Supplies';

export interface EnagicMachineProduct {
  id: string;
  name: string;
  subtitle: string;
  subtitleId: string;
  category: Exclude<EnagicCategory, 'All' | 'Filters & Supplies'>;
  priceIdr: number;
  priceFormatted: string;
  priceNote: string;
  priceNoteId: string;
  plates?: string;
  image: string;
  summary: string;
  summaryId: string;
  specs: string[];
  specsId: string[];
  isOfficialPhoto?: boolean;
}

export interface EnagicSupplyItem {
  id: string;
  name: string;
  group: 'Replacement Filters & Cartridges' | 'Cleaning & Maintenance' | 'Hoses & Accessories' | 'Additives & Testing Kits';
  groupId: string;
  priceFormatted: string;
  note?: string;
  noteId?: string;
}

export const ENAGIC_MAIN_PRODUCTS: EnagicMachineProduct[] = [
  {
    id: 'leveluk-k8',
    name: 'LeveLuk Kangen 8 (K8)',
    subtitle: 'Flagship 8-Plate Water Ionizer',
    subtitleId: 'Mesin Ionisasi Air Unggulan 8 Pelat',
    category: 'Water Ionizers',
    priceIdr: 64491000,
    priceFormatted: 'Rp 64.491.000',
    priceNote: 'Official price incl. tax & registration fee',
    priceNoteId: 'Harga resmi termasuk PPN & biaya registrasi',
    plates: '8 Platinum-Dipped Titanium Plates',
    image: '/assets/aistudio/image_c0099260.png',
    summary:
      'Enagic’s most powerful antioxidant water ionizer featuring 8 platinum-dipped titanium electrode plates for enhanced electrolysis surface area and multi-language full-color touchscreen control.',
    summaryId:
      'Mesin ionisasi air antioksidan paling bertenaga dari Enagic dengan 8 pelat elektroda titanium berlapis platinum untuk area elektrolisis maksimal dan layar sentuh penuh warna multi-bahasa.',
    specs: [
      '8 solid platinum-dipped titanium plates',
      'Full-color touchscreen panel with voice guidance',
      'Multi-voltage power supply (worldwide compatibility)',
      'Produces 5 functional water types (pH 2.5 – 11.5)',
      'Automatic cleaning cycle & smart filter monitoring',
    ],
    specsId: [
      '8 pelat titanium padat berlapis platinum',
      'Panel layar sentuh penuh warna dengan panduan suara',
      'Catu daya multi-voltase (kompatibel global)',
      'Menghasilkan 5 jenis air fungsional (pH 2,5 – 11,5)',
      'Siklus pembersihan otomatis & pemantau filter pintar',
    ],
    isOfficialPhoto: true,
  },
  {
    id: 'leveluk-super-501',
    name: 'LeveLuk Super 501',
    subtitle: 'Commercial Heavy-Duty 12-Plate System',
    subtitleId: 'Sistem Komersial Kapasitas Tinggi 12 Pelat',
    category: 'Water Ionizers',
    priceIdr: 69375000,
    priceFormatted: 'Rp 69.375.000',
    priceNote: 'Official price incl. tax & registration fee',
    priceNoteId: 'Harga resmi termasuk PPN & biaya registrasi',
    plates: '12 Plates (7 + 5 Twin Hose)',
    image: '/assets/aistudio/image_91300fd8.png',
    summary:
      'Engineered for heavy home use, clinics, restaurants, and offices. Combines a 12-plate dual chamber (7 + 5 plates), twin hose system, and built-in electrolysis enhancer tank.',
    summaryId:
      'Dirancang untuk kebutuhan volume besar di klinik, restoran, kantor, dan keluarga besar. Dilengkapi ruang ganda 12 pelat (7 + 5 pelat), sistem selang kembar, dan tangki enhancer terintegrasi.',
    specs: [
      '12 platinum-dipped titanium plates (7 + 5 configuration)',
      'Twin-hose system for continuous high-volume production',
      'Built-in electrolysis enhancer liquid tank',
      'Ideal for commercial, F&B, and institutional facilities',
      'Produces 5 functional water types including Strong Kangen & Acidic',
    ],
    specsId: [
      '12 pelat titanium berlapis platinum (konfigurasi 7 + 5)',
      'Sistem selang kembar untuk produksi volume tinggi berkelanjutan',
      'Tangki cairan electrolysis enhancer terintegrasi',
      'Ideal untuk fasilitas komersial, F&B, dan institusi',
      'Menghasilkan 5 jenis air fungsional termasuk Strong Kangen & Acidic',
    ],
    isOfficialPhoto: true,
  },
  {
    id: 'leveluk-sd501dx',
    name: 'LeveLuk SD501DX',
    subtitle: 'The Ultimate Home & Office Model',
    subtitleId: 'Model Standar Rumah Tangga & Kantor Terpopuler',
    category: 'Water Ionizers',
    priceIdr: 61161000,
    priceFormatted: 'Rp 61.161.000',
    priceNote: 'Official price incl. tax & registration fee',
    priceNoteId: 'Harga resmi termasuk PPN & biaya registrasi',
    plates: '7 Platinum-Dipped Titanium Plates',
    image: '/assets/aistudio/image_744cb790.png',
    summary:
      'Enagic’s industry-benchmark 7-plate ionizer designed for daily residential and executive office use, combining dependable Japanese electrolysis engineering with an easy-to-read LCD panel.',
    summaryId:
      'Mesin standar industri 7 pelat dari Enagic untuk penggunaan harian rumah tangga maupun kantor eksekutif, memadukan keandalan elektrolisis Jepang dengan panel LCD yang mudah dioperasikan.',
    specs: [
      '7 platinum-dipped titanium electrode plates',
      'Clear backlit LCD display with tactile control buttons',
      'Produces 5 functional water types for daily use',
      'Compact architectural design for home & office kitchens',
      'Automatic internal cleaning notification',
    ],
    specsId: [
      '7 pelat elektroda titanium berlapis platinum',
      'Layar LCD backlit jernih dengan tombol kontrol taktil',
      'Menghasilkan 5 jenis air fungsional untuk kebutuhan harian',
      'Desain ringkas untuk dapur rumah tangga & kantor',
      'Notifikasi pembersihan internal otomatis',
    ],
    isOfficialPhoto: true,
  },
  {
    id: 'leveluk-jriv',
    name: 'Leveluk JRIV',
    subtitle: 'Compact Entry-Level 4-Plate Ionizer',
    subtitleId: 'Mesin Ionisasi Kompak 4 Pelat',
    category: 'Water Ionizers',
    priceIdr: 33411000,
    priceFormatted: 'Rp 33.411.000',
    priceNote: 'Official price incl. tax & registration fee',
    priceNoteId: 'Harga resmi termasuk PPN & biaya registrasi',
    plates: '4 Platinum-Dipped Titanium Plates',
    image: '/assets/aistudio/image_77a6120a.png',
    summary:
      'Energy-efficient, space-saving 4-plate model tailored for smaller households or personal workspaces while still delivering all 5 authentic Enagic water types.',
    summaryId:
      'Model hemat energi dan ringkas dengan 4 pelat yang ideal untuk rumah tangga kecil maupun ruang kerja pribadi, namun tetap menghasilkan 5 jenis air fungsional Enagic.',
    specs: [
      '4 solid platinum-dipped titanium plates',
      'Lower electrical power consumption',
      'Compact footprint ideal for minimalist kitchens',
      'Produces 5 functional water types',
      'Easy maintenance & genuine filter replacement',
    ],
    specsId: [
      '4 pelat titanium padat berlapis platinum',
      'Konsumsi daya listrik lebih rendah',
      'Ukuran ringkas ideal untuk dapur minimalis',
      'Menghasilkan 5 jenis air fungsional',
      'Perawatan mudah & tersedia filter pengganti resmi',
    ],
    isOfficialPhoto: true,
  },
  {
    id: 'anespa-dx',
    name: 'Anespa DX',
    subtitle: 'Home Mineral Water Spa System',
    subtitleId: 'Sistem Spa Air Mineral Kamar Mandi',
    category: 'Spa System',
    priceIdr: 35631000,
    priceFormatted: 'Rp 35.631.000',
    priceNote: 'Official price incl. tax & registration fee',
    priceNoteId: 'Harga resmi termasuk PPN & biaya registrasi',
    image: '/assets/aistudio/image_c0b05aaf.png',
    summary:
      'Continuous hot-spring mineral water filtration system for bathrooms and showers. Uses a dual-cartridge system to remove chlorine and residual impurities while infusing soothing mineral ions.',
    summaryId:
      'Sistem filtrasi air mineral pemandian air panas (onsen) untuk kamar mandi dan shower. Menggunakan sistem kartrid ganda untuk menyaring klorin serta zat sisa sekaligus menjaga mineral alami.',
    specs: [
      'Dual-cartridge filtration (External + Ceramic cartridge)',
      'Effectively reduces chlorine & residual tap water impurities',
      'Onsen-inspired mineral ion water conditioning',
      'Non-electric shower-line installation',
      'Gentle on skin and hair for daily bathing',
    ],
    specsId: [
      'Filtrasi kartrid ganda (Kartrid Eksternal + Keramik)',
      'Mengurangi klorin & zat sisa air keran secara efektif',
      'Pengkondisian ion mineral terinspirasi pemandian onsen Jepang',
      'Instalasi langsung ke jalur shower tanpa listrik',
      'Lembut untuk kulit dan rambut untuk mandi harian',
    ],
    isOfficialPhoto: true,
  },
  {
    id: 'emguarde-portable',
    name: 'emGuarde Go',
    subtitle: 'Portable Radiation Shield for Travel & Mobility',
    subtitleId: 'Radiation Shield Portabel untuk Mobilitas & Perjalanan',
    category: 'Radiation Shield',
    priceIdr: 33966000,
    priceFormatted: 'Rp 33.966.000',
    priceNote: 'Official price incl. tax & registration fee',
    priceNoteId: 'Harga resmi termasuk PPN & biaya registrasi',
    image: '/assets/aistudio/image_de6cda60.png',
    summary:
      'Mobile edition of Enagic’s electromagnetic wave harmonization device built for vehicles, business travel, meeting rooms, and dynamic work environments.',
    summaryId:
      'Edisi portabel perangkat harmonisasi gelombang elektromagnetik dari Enagic yang dirancang praktis untuk kendaraan, perjalanan bisnis, ruang rapat, dan lingkungan kerja dinamis.',
    specs: [
      'Portable compact housing for daily mobility',
      'Designed to harmonize ambient high-frequency EM noise',
      'Non-blocking signal compatibility with mobile devices',
      'Suitable for vehicles, offices, hotels & meeting rooms',
      'Backed by official Enagic Indonesia distribution',
    ],
    specsId: [
      'Bodi ringkas portabel untuk mobilitas harian',
      'Dirancang mengharmonisasi gangguan frekuensi tinggi EM di sekitar',
      'Tetap menjaga konektivitas normal perangkat seluler',
      'Ideal untuk kendaraan, kantor, hotel & ruang rapat',
      'Didukung distribusi resmi Enagic Indonesia',
    ],
    isOfficialPhoto: true,
  },
];

export const ENAGIC_SUPPLIES: EnagicSupplyItem[] = [
  // Replacement Filters & Cartridges
  { id: 'filter-k8', name: 'Filter K-8', group: 'Replacement Filters & Cartridges', groupId: 'Filter & Kartrid Pengganti', priceFormatted: 'Rp 1.630.000' },
  { id: 'filter-fc1', name: 'FC 1 Filter', group: 'Replacement Filters & Cartridges', groupId: 'Filter & Kartrid Pengganti', priceFormatted: 'Rp 1.855.000' },
  { id: 'filter-hg', name: 'Cartridge Filter — High Grade (New / Old)', group: 'Replacement Filters & Cartridges', groupId: 'Filter & Kartrid Pengganti', priceFormatted: 'Rp 1.500.000' },
  { id: 'filter-anespa-ext', name: 'Anespa External Cartridge', group: 'Replacement Filters & Cartridges', groupId: 'Filter & Kartrid Pengganti', priceFormatted: 'Rp 1.500.000' },
  { id: 'filter-anespa-cer', name: 'Anespa Ceramic Cartridge', group: 'Replacement Filters & Cartridges', groupId: 'Filter & Kartrid Pengganti', priceFormatted: 'Rp 3.000.000' },

  // Cleaning & Maintenance
  { id: 'clean-deep-std', name: 'Deep Cleaning (Standard)', group: 'Cleaning & Maintenance', groupId: 'Pembersihan & Perawatan', priceFormatted: 'Rp 500.000' },
  { id: 'clean-deep-s501', name: 'Deep Cleaning Super 501', group: 'Cleaning & Maintenance', groupId: 'Pembersihan & Perawatan', priceFormatted: 'Rp 700.000' },
  { id: 'clean-powder-24', name: 'Cleaning Powder (24 packs)', group: 'Cleaning & Maintenance', groupId: 'Pembersihan & Perawatan', priceFormatted: 'Rp 400.000' },
  { id: 'clean-powder-unit', name: 'Cleaning Powder Unit (New / Old)', group: 'Cleaning & Maintenance', groupId: 'Pembersihan & Perawatan', priceFormatted: 'Rp 120.000 – Rp 170.000' },
  { id: 'clean-ecleaner', name: 'E-Cleaner Unit Set (New / Old)', group: 'Cleaning & Maintenance', groupId: 'Pembersihan & Perawatan', priceFormatted: 'Rp 510.000 – Rp 550.000' },
  { id: 'clean-cap-k8', name: 'Cleaning Cap K-8', group: 'Cleaning & Maintenance', groupId: 'Pembersihan & Perawatan', priceFormatted: 'Rp 100.000' },
  { id: 'clean-tank-k8', name: 'Cleaning Tank Assy K-8', group: 'Cleaning & Maintenance', groupId: 'Pembersihan & Perawatan', priceFormatted: 'Rp 180.000' },

  // Hoses & Accessories
  { id: 'acc-flex-sd501', name: 'Flexible Pipe (SD501 & JRII — 30 cm)', group: 'Hoses & Accessories', groupId: 'Selang & Aksesori', priceFormatted: 'Rp 600.000 – Rp 900.000' },
  { id: 'acc-flex-plat', name: 'Flexible Pipe for Platinum', group: 'Hoses & Accessories', groupId: 'Selang & Aksesori', priceFormatted: 'Rp 850.000' },
  { id: 'acc-flex-r', name: 'Flexible Pipe for LeveLuk R', group: 'Hoses & Accessories', groupId: 'Selang & Aksesori', priceFormatted: 'Rp 630.000' },
  { id: 'acc-hose-white', name: 'White Water Supply Hose (90 cm)', group: 'Hoses & Accessories', groupId: 'Selang & Aksesori', priceFormatted: 'Rp 50.000 – Rp 70.000' },
  { id: 'acc-hose-gray', name: 'Acid Water Gray Hose (90 cm)', group: 'Hoses & Accessories', groupId: 'Selang & Aksesori', priceFormatted: 'Rp 50.000 – Rp 70.000' },
  { id: 'acc-diverter', name: 'Diverter (White / New)', group: 'Hoses & Accessories', groupId: 'Selang & Aksesori', priceFormatted: 'Rp 430.000 – Rp 460.000' },
  { id: 'acc-elbow', name: 'Elbow Assy', group: 'Hoses & Accessories', groupId: 'Selang & Aksesori', priceFormatted: 'Rp 50.000' },

  // Additives & Testing Kits
  { id: 'add-enhancer-1', name: 'Electrolysis Enhancer (1 Bottle — SD501, DXII)', group: 'Additives & Testing Kits', groupId: 'Cairan & Alat Uji', priceFormatted: 'Rp 50.000' },
  { id: 'add-enhancer-24', name: 'Electrolysis Enhancer (24 Bottles)', group: 'Additives & Testing Kits', groupId: 'Cairan & Alat Uji', priceFormatted: 'Rp 1.080.000' },
  { id: 'add-ph-tester', name: 'pH Level Tester (10 ml)', group: 'Additives & Testing Kits', groupId: 'Cairan & Alat Uji', priceFormatted: 'Rp 40.000' },
];
