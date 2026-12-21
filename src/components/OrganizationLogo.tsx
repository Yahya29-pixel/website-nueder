import React from 'react';

const DEFAULT_LOGO_ASSETS: Record<
  string,
  { src: string; wideSquareCrop?: boolean; paddedSquare?: boolean; softBg?: boolean }
> = {
  ui: { src: '/assets/aistudio/image_04ac4135.png' },
  'kpk-ri': { src: '/assets/aistudio/image_5f0ab457.png' },
  untar: { src: '/assets/aistudio/image_7fd24514.png' },
  untan: { src: '/assets/aistudio/image_24cfe4c1.png' },
  untad: { src: '/assets/aistudio/image_89410dc7.png' },
  'krakatau-steel': { src: '/assets/aistudio/image_9595df44.png', wideSquareCrop: true },
  'lion-air-batam': { src: '/assets/aistudio/image_84894d19.png' },
  sucofindo: { src: '/assets/aistudio/image_b64d1cc9.png' },
  'surveyor-indonesia': { src: '/assets/aistudio/image_2c3f9006.png', paddedSquare: true },
  bki: { src: '/assets/aistudio/image_2536e812.png' },
  'pt-bki': { src: '/assets/aistudio/image_2536e812.png' },
  'rs-siti-hawa': { src: '/assets/aistudio/image_5329150d.png', softBg: true },
  'yayasan-baitul-maal': { src: '/assets/aistudio/image_945bc2dc.png' },
  'shandong-huali': { src: '/assets/aistudio/image_26b6ec96.png' },
  delfar: { src: '/assets/aistudio/image_5245e9d4.png' },
  fuji: { src: '/assets/aistudio/image_bcd19c2e.png' },
  enagic: { src: '/assets/aistudio/image_191553f0.png' },
};

interface OrganizationLogoProps {
  id: string;
  name: string;
  uploadedSrc?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const OrganizationLogo: React.FC<OrganizationLogoProps> = ({
  id,
  name,
  uploadedSrc,
  size = 'md',
}) => {
  const defaultAsset = DEFAULT_LOGO_ASSETS[id];
  const resolvedSrc = uploadedSrc || defaultAsset?.src;

  if (resolvedSrc) {
    const isWideSquareCrop = !uploadedSrc && defaultAsset?.wideSquareCrop;
    const isPaddedSquare = !uploadedSrc && defaultAsset?.paddedSquare;
    const hasSoftBg = !uploadedSrc && defaultAsset?.softBg;

    if (isWideSquareCrop) {
      return (
        <div
          className={`flex items-center justify-center overflow-hidden ${
            size === 'sm' ? 'h-10 w-[160px]' : 'h-14 w-[195px] max-w-full'
          }`}
        >
          <img
            src={resolvedSrc}
            alt={`${name} official logo`}
            referrerPolicy="no-referrer"
            className={
              size === 'sm'
                ? 'w-[160px] h-auto max-w-none object-contain'
                : 'w-[195px] h-auto max-w-none object-contain'
            }
          />
        </div>
      );
    }

    if (isPaddedSquare) {
      return (
        <div
          className={`flex items-center justify-center overflow-hidden ${
            size === 'sm' ? 'h-11 w-[135px]' : 'h-16 w-[165px] max-w-full'
          }`}
        >
          <img
            src={resolvedSrc}
            alt={`${name} official logo`}
            referrerPolicy="no-referrer"
            className={
              size === 'sm'
                ? 'h-16 w-auto max-w-none object-contain'
                : 'h-24 w-auto max-w-none object-contain'
            }
          />
        </div>
      );
    }

    return (
      <img
        src={resolvedSrc}
        alt={`${name} official logo`}
        referrerPolicy="no-referrer"
        className={`${
          size === 'sm'
            ? 'max-h-10 max-w-[160px] w-auto object-contain'
            : size === 'lg'
            ? 'max-h-20 max-w-[220px] w-auto object-contain'
            : 'max-h-14 max-w-[185px] w-auto object-contain'
        } ${hasSoftBg ? 'rounded-full mix-blend-multiply' : ''}`}
      />
    );
  }

  const iconSize = size === 'sm' ? 28 : 34;

  const renderEmblem = () => {
    switch (id) {
      case 'kpk-ri':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="36" height="36" rx="6" fill="#B91C1C" />
            <path d="M20 8L30 14V22C30 27.5 25.5 31.8 20 33C14.5 31.8 10 27.5 10 22V14L20 8Z" fill="#FFFFFF" />
            <path d="M20 12L26 16V21.5C26 25 23.4 27.9 20 29C16.6 27.9 14 25 14 21.5V16L20 12Z" fill="#111827" />
            <circle cx="20" cy="20" r="3" fill="#FBBF24" />
          </svg>
        );
      case 'ui':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="36" height="36" rx="6" fill="#FACC15" />
            <path d="M20 7C25 11 28 16 28 21.5C28 27 24.5 31 20 33C15.5 31 12 27 12 21.5C12 16 15 11 20 7Z" fill="#071E43" />
            <path d="M20 12C22.8 15 24 18 24 21.5C24 24.8 22.3 27.2 20 28.5C17.7 27.2 16 24.8 16 21.5C16 18 17.2 15 20 12Z" fill="#FACC15" />
            <circle cx="20" cy="21" r="2.2" fill="#071E43" />
          </svg>
        );
      case 'untar':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="36" height="36" rx="6" fill="#7F1D1D" />
            <path d="M12 11H28V22C28 27 24.5 30.5 20 32C15.5 30.5 12 27 12 22V11Z" stroke="#FBBF24" strokeWidth="2" />
            <path d="M20 14V26M16 18H24" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        );
      case 'untan':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="36" height="36" rx="6" fill="#1D4ED8" />
            <circle cx="20" cy="20" r="11" stroke="#FBBF24" strokeWidth="2" />
            <path d="M20 12L25 22H15L20 12Z" fill="#FFFFFF" />
            <rect x="15" y="24" width="10" height="3" rx="1" fill="#FBBF24" />
          </svg>
        );
      case 'untad':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="36" height="36" rx="6" fill="#065F46" />
            <polygon points="20,8 31,15 27,29 13,29 9,15" stroke="#FDE047" strokeWidth="2" fill="none" />
            <circle cx="20" cy="20" r="4.5" fill="#FFFFFF" />
          </svg>
        );
      case 'krakatau-steel':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="36" height="36" rx="6" fill="#0C4A6E" />
            <path d="M12 10H17V30H12V10Z" fill="#FFFFFF" />
            <path d="M18 20L27 10H31L22 20L31 30H27L18 20Z" fill="#38BDF8" />
          </svg>
        );
      case 'lion-air-batam':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="36" height="36" rx="6" fill="#DC2626" />
            <path d="M9 24C14 17 21 13 31 12C27 16 24 19 22 23H30L24 28H9V24Z" fill="#FFFFFF" />
            <circle cx="27" cy="17" r="2" fill="#FDE047" />
          </svg>
        );
      case 'sucofindo':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="36" height="36" rx="6" fill="#071E43" />
            <circle cx="20" cy="20" r="10.5" stroke="#13B8C5" strokeWidth="2" />
            <ellipse cx="20" cy="20" rx="5" ry="10.5" stroke="#FFFFFF" strokeWidth="1.4" />
            <line x1="9.5" y1="20" x2="30.5" y2="20" stroke="#FFFFFF" strokeWidth="1.4" />
          </svg>
        );
      case 'surveyor-indonesia':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="36" height="36" rx="6" fill="#0F766E" />
            <path d="M12 16C12 12.5 16 10 21 10C25 10 28 11.5 28 14.5C28 18 22 19 18 20.5C14 22 12 24 12 26.5C12 29 15.5 30 20.5 30C24.5 30 27.5 28.5 28.5 26" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
          </svg>
        );
      case 'bki':
      case 'pt-bki':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="36" height="36" rx="6" fill="#0756A5" />
            <path d="M20 9V28M14 15H26" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M11 22C11 27 15 30 20 30C25 30 29 27 29 22" stroke="#13B8C5" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="20" cy="9" r="2.2" fill="#FACC15" />
          </svg>
        );
      case 'enagic':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="36" height="36" rx="6" fill="#0284C7" />
            <path d="M20 8C20 8 28 17 28 23C28 27.4 24.4 31 20 31C15.6 31 12 27.4 12 23C12 17 20 8 20 8Z" fill="#FFFFFF" />
            <path d="M15 24C17 21.5 23 21.5 25 24" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case 'shandong-huali':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="36" height="36" rx="6" fill="#071E43" />
            <circle cx="20" cy="20" r="9" stroke="#13B8C5" strokeWidth="2.2" strokeDasharray="4 2" />
            <path d="M14 14V26M26 14V26M14 20H26" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        );
      case 'delfar':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="36" height="36" rx="6" fill="#0756A5" />
            <path d="M13 11H21C25.5 11 28 14.5 28 20C28 25.5 25.5 29 21 29H13V11Z" stroke="#FFFFFF" strokeWidth="2.5" />
            <path d="M18 15L22 19M18 25L22 21" stroke="#13B8C5" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case 'fuji':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="36" height="36" rx="6" fill="#B91C1C" />
            <path d="M8 29L20 11L32 29H8Z" fill="#FFFFFF" />
            <path d="M15.5 18L20 11L24.5 18L22 19.5L20 17.5L18 19.5L15.5 18Z" fill="#071E43" />
          </svg>
        );
      default:
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="36" height="36" rx="6" fill="#071E43" />
            <rect x="11" y="11" width="18" height="18" rx="2" stroke="#13B8C5" strokeWidth="2" />
          </svg>
        );
    }
  };

  if (id === 'klinik-elon-abdul-ghani') {
    return (
      <div
        aria-label={name}
        className="flex flex-col items-center justify-center leading-none select-none px-1"
      >
        <span
          className={`font-display font-black uppercase text-black tracking-[0.28em] pl-[0.28em] ${
            size === 'sm' ? 'text-[17px]' : 'text-[22px]'
          }`}
        >
          KLINIK
        </span>
        <span
          className={`mt-1 font-sans font-light text-black tracking-[0.14em] pl-[0.14em] whitespace-nowrap ${
            size === 'sm' ? 'text-[10.5px]' : 'text-[13px]'
          }`}
        >
          Elon Abdul Ghani
        </span>
      </div>
    );
  }

  if (id === 'rsud-alkadrie') {
    const d = size === 'sm' ? 46 : 58;
    return (
      <svg
        width={d}
        height={d}
        viewBox="0 0 120 120"
        fill="none"
        role="img"
        aria-label={name}
        className="shrink-0"
      >
        <defs>
          <path id="alkadrie-top-arc" d="M 18,62 A 42,42 0 1,1 102,62" />
          <path id="alkadrie-bot-arc" d="M 17,64 A 44,44 0 0,0 103,64" />
        </defs>
        <circle cx="60" cy="60" r="56" fill="#0B8F3B" />
        <circle cx="60" cy="60" r="39" fill="#FFFFFF" />
        <text
          fill="#FFFFFF"
          fontSize="7.4"
          fontWeight="800"
          fontFamily="sans-serif"
          letterSpacing="0.45"
        >
          <textPath href="#alkadrie-top-arc" startOffset="50%" textAnchor="middle">
            RSUD SULTAN SYARIF MOHAMAD ALKADRIE
          </textPath>
        </text>
        <text
          fill="#FFFFFF"
          fontSize="7.4"
          fontWeight="800"
          fontFamily="sans-serif"
          letterSpacing="0.7"
        >
          <textPath href="#alkadrie-bot-arc" startOffset="50%" textAnchor="middle">
            KOTA PONTIANAK
          </textPath>
        </text>
        <polygon points="22,82 25,85 22,88 19,85" fill="#FFFFFF" />
        <polygon points="98,82 101,85 98,88 95,85" fill="#FFFFFF" />
        {/* Yellow top-left intertwined arm */}
        <path
          d="M60 28 L66 34 V56 H40 L34 62 L28 56 L34 50 H48 V34 L54 28 H60 Z"
          fill="#F9C113"
        />
        <path
          d="M60 26 L69 35 V48 C69 55 64 60 57 60 H37 L28 51 L37 42 H49 V35 L58 26 H60 Z"
          fill="#F9C113"
          opacity="0.98"
        />
        {/* Green bottom-right intertwined arm */}
        <path
          d="M60 94 L51 85 V72 C51 65 56 60 63 60 H83 L92 69 L83 78 H71 V85 L62 94 H60 Z"
          fill="#0B8F3B"
        />
        {/* Center inner diamond highlights */}
        <polygon points="60,40 64,44 60,48 56,44" fill="#FFFFFF" />
        <polygon points="60,72 64,76 60,80 56,76" fill="#FFFFFF" />
        <polygon points="44,56 48,60 44,64 40,60" fill="#FFFFFF" />
        <polygon points="76,56 80,60 76,64 72,60" fill="#FFFFFF" />
        {/* Diagonal corner diamonds */}
        <polygon points="42,37 46,41 42,45 38,41" fill="#0B8F3B" />
        <polygon points="78,75 82,79 78,83 74,79" fill="#0B8F3B" />
        <polygon points="78,37 82,41 78,45 74,41" fill="#F9C113" />
        <polygon points="42,75 46,79 42,83 38,79" fill="#F9C113" />
      </svg>
    );
  }

  if (id === 'rsud-abdul-moeloek') {
    const d = size === 'sm' ? 46 : 58;
    return (
      <svg
        width={d}
        height={d}
        viewBox="0 0 120 120"
        fill="none"
        role="img"
        aria-label={name}
        className="shrink-0"
      >
        <defs>
          <path id="moeloek-top-arc" d="M 19,60 A 41,41 0 1,1 101,60" />
          <path id="moeloek-bot-arc" d="M 16,60 A 44,44 0 0,0 104,60" />
        </defs>
        <circle cx="60" cy="60" r="56" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="6" />
        <circle cx="60" cy="60" r="49" fill="none" stroke="#1E2564" strokeWidth="1.2" />
        <text
          fill="#1E2564"
          fontSize="7.4"
          fontWeight="800"
          fontFamily="sans-serif"
          letterSpacing="0.55"
        >
          <textPath href="#moeloek-top-arc" startOffset="50%" textAnchor="middle">
            RUMAH SAKIT UMUM DAERAH
          </textPath>
        </text>
        <text
          fill="#1E2564"
          fontSize="7.8"
          fontWeight="800"
          fontFamily="sans-serif"
          letterSpacing="0.5"
        >
          <textPath href="#moeloek-bot-arc" startOffset="50%" textAnchor="middle">
            DR. H. ABDUL MOELOEK
          </textPath>
        </text>
        {/* Left & right navy stars */}
        <circle cx="21" cy="63" r="4.2" fill="#1E2564" />
        <circle cx="99" cy="63" r="4.2" fill="#1E2564" />
        {/* Green medical cross */}
        <rect x="49" y="29" width="22" height="62" fill="#099E3D" />
        <rect x="29" y="49" width="62" height="22" fill="#099E3D" />
        {/* Stylized Lampung Siger crown */}
        <path
          d="M31 64 L36 53 L43 59 L50 51 L60 39 L70 51 L77 59 L84 53 L89 64 C79 60 70 61 60 66 C50 61 41 60 31 64 Z"
          fill="#C29C3F"
          stroke="#111827"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path
          d="M42 63 C48 56 54 57 60 62 C66 57 72 56 78 63 C71 66 66 65 60 67 C54 65 49 66 42 63 Z"
          fill="#99231C"
        />
        <text
          x="60"
          y="78.5"
          textAnchor="middle"
          fill="#1E2564"
          fontSize="6.6"
          fontWeight="800"
          fontFamily="sans-serif"
          letterSpacing="0.3"
        >
          PROV. LAMPUNG
        </text>
      </svg>
    );
  }

  return (
    <div className="inline-flex items-center gap-2.5 max-w-full">
      <span className="shrink-0">{renderEmblem()}</span>
      <span
        className={`font-display font-bold tracking-tight text-[#071E43] leading-tight text-left ${
          size === 'sm' ? 'text-xs whitespace-nowrap' : 'text-xs sm:text-sm'
        }`}
      >
        {name}
      </span>
    </div>
  );
};
