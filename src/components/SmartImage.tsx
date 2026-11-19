import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SmartImage({ src, alt, className = '', fallbackTitle }: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-teal-50 via-emerald-50 to-amber-50 text-teal-800 p-6 text-center ${className}`}
      >
        <BookOpen className="w-8 h-8 text-teal-600 mb-2" strokeWidth={1.6} />
        <span className="text-xs font-medium text-teal-900/80 max-w-[200px]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
