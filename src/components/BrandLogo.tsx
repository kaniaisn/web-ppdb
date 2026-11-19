import { useState } from 'react';

interface BrandLogoProps {
  logoDataUrl?: string;
  institutionName: string;
  sizeClass?: string;
}

export function BrandLogo({
  logoDataUrl,
  institutionName,
  sizeClass = 'w-10 h-10',
}: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  if (logoDataUrl && !imgError) {
    return (
      <img
        src={logoDataUrl}
        alt={`Logo ${institutionName}`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${sizeClass} object-contain rounded-lg shrink-0 bg-white`}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} shrink-0 rounded-lg bg-teal-600 flex items-center justify-center text-white shadow-xs`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-7 h-7"
      >
        {/* Geometric Islamic Octagon / Honeycomb Frame */}
        <path
          d="M20 3L33.5 10.5V29.5L20 37L6.5 29.5V10.5L20 3Z"
          stroke="#FBBF24"
          strokeWidth="1.75"
          fill="#0F766E"
        />
        {/* Open Al-Qur'an */}
        <path
          d="M11 16.5C13.8 15.3 17.2 15.8 20 17.8C22.8 15.8 26.2 15.3 29 16.5V26.8C26.2 25.5 22.8 26 20 28C17.2 26 13.8 25.5 11 26.8V16.5Z"
          fill="#FFFFFF"
          fillOpacity="0.96"
        />
        <path d="M20 17.8V28" stroke="#0D9488" strokeWidth="1.4" strokeLinecap="round" />
        {/* Crescent / Star Light Above */}
        <circle cx="20" cy="11.5" r="2" fill="#FBBF24" />
      </svg>
    </div>
  );
}
