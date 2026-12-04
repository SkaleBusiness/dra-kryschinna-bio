import { useEffect, useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Espaço reservado para fotografia',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FAF8F4] via-[#F3EDE2] to-[#EBE2D0] text-[#8F6D32] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-11 h-11 rounded-full border border-[#B89352]/40 bg-white/70 flex items-center justify-center mb-3">
          <ImageIcon className="w-5 h-5 text-[#9E7B3B]" strokeWidth={1.5} />
        </div>
        <span className="font-editorial text-lg text-[#161514] leading-snug">
          {fallbackLabel}
        </span>
        <span className="text-xs text-[#6B665E] mt-1">
          Toque em Personalizar no rodapé para inserir a imagem
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
