import { useEffect } from 'react';
import { X } from 'lucide-react';
import { ResultItem } from '../types/bio';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  item: ResultItem | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161514]/90 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Resultado: ${item.title}`}
    >
      <div
        className="w-full max-w-[410px] bg-white rounded-2xl overflow-hidden border border-[#B89352]/30 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#EFECE6]">
          <h3 className="font-editorial text-xl font-semibold text-[#161514] truncate pr-2">
            {item.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar visualização"
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-full text-[#4A4742] hover:text-[#161514] hover:bg-[#F5F1EA] transition-colors focus-visible:outline-2 focus-visible:outline-[#B89352]"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        <div className="bg-[#FAF8F4] flex items-center justify-center">
          <ResilientImage
            src={item.imageUrl}
            alt={item.title}
            className="w-full max-h-[70vh] object-contain"
            fallbackLabel={item.title}
          />
        </div>

        <div className="px-5 py-4 bg-white border-t border-[#EFECE6]">
          <p className="text-sm text-[#4A4742] leading-relaxed">{item.note}</p>
        </div>
      </div>
    </div>
  );
}
