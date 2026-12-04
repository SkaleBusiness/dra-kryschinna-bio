import { useState, ChangeEvent } from 'react';
import { X, Upload, Plus, Trash2, RotateCcw, Check } from 'lucide-react';
import { BioConfig, ResultItem } from '../types/bio';

interface CustomizeSheetProps {
  isOpen: boolean;
  config: BioConfig;
  onSave: (updated: BioConfig) => void;
  onReset: () => void;
  onClose: () => void;
}

function compressImageFile(file: File, maxDimension = 1080): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = reject;
      img.src = reader.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function CustomizeSheet({
  isOpen,
  config,
  onSave,
  onReset,
  onClose,
}: CustomizeSheetProps) {
  const [draft, setDraft] = useState<BioConfig>(config);
  const [activeTab, setActiveTab] = useState<'perfil' | 'resultados' | 'whatsapp'>('perfil');
  const [savedNotice, setSavedNotice] = useState(false);

  if (!isOpen) return null;

  const handlePortraitUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 1080);
      setDraft((prev) => ({ ...prev, portraitUrl: dataUrl }));
    } catch {
      // ignore invalid file
    }
  };

  const handleResultImageUpload = async (id: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 1080);
      setDraft((prev) => ({
        ...prev,
        results: prev.results.map((r) => (r.id === id ? { ...r, imageUrl: dataUrl } : r)),
      }));
    } catch {
      // ignore invalid file
    }
  };

  const updateResultField = (id: string, field: keyof ResultItem, value: string) => {
    setDraft((prev) => ({
      ...prev,
      results: prev.results.map((r) => (r.id === id ? { ...r, [field]: value } : r)),
    }));
  };

  const addResultSlot = () => {
    const nextNum = draft.results.length + 1;
    setDraft((prev) => ({
      ...prev,
      results: [
        ...prev.results,
        {
          id: `res-${Date.now()}`,
          title: `Resultado ${nextNum}`,
          note: 'Descrição breve do resultado com foco em naturalidade.',
          imageUrl: '',
          category: 'labial',
        },
      ],
    }));
  };

  const removeResultSlot = (id: string) => {
    if (draft.results.length <= 1) return;
    setDraft((prev) => ({
      ...prev,
      results: prev.results.filter((r) => r.id !== id),
    }));
  };

  const handleApply = () => {
    onSave(draft);
    setSavedNotice(true);
    setTimeout(() => {
      setSavedNotice(false);
      onClose();
    }, 550);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#161514]/55 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Personalizar página do link na bio"
    >
      <div
        className="w-full max-w-[430px] max-h-[88vh] bg-white rounded-t-3xl border-t border-[#DFC99B]/60 flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pt-3 pb-2 px-5 border-b border-[#EFECE6]">
          <div className="w-10 h-1 bg-[#D8D2C7] rounded-full mx-auto mb-3" />
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-editorial text-xl font-semibold text-[#161514]">
                Personalizar Página
              </h2>
              <p className="text-xs text-[#6B665E]">
                Troque fotos, resultados e mensagem do WhatsApp
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar editor"
              className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-full text-[#4A4742] hover:bg-[#F5F1EA] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1 p-1 bg-[#F5F1EA] rounded-xl mt-3">
            {(['perfil', 'resultados', 'whatsapp'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`min-h-[38px] text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                  activeTab === tab
                    ? 'bg-white text-[#161514] shadow-xs'
                    : 'text-[#6B665E] hover:text-[#161514]'
                }`}
              >
                {tab === 'perfil' && 'Foto & Bio'}
                {tab === 'resultados' && 'Resultados'}
                {tab === 'whatsapp' && 'WhatsApp'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {activeTab === 'perfil' && (
            <>
              <div>
                <span className="block text-xs font-medium text-[#4A4742] mb-2">
                  Foto Principal da Dra. Kryschinna
                </span>
                <div className="flex items-center gap-3 p-3 rounded-xl border border-[#E7E2D8] bg-[#FAF8F4]">
                  {draft.portraitUrl ? (
                    <img
                      src={draft.portraitUrl}
                      alt="Prévia do retrato"
                      className="w-16 h-20 object-cover object-top rounded-lg border border-[#B89352]/30 shrink-0"
                    />
                  ) : (
                    <div className="w-16 h-20 rounded-lg bg-[#EFECE6] shrink-0" />
                  )}
                  <label className="flex-1 cursor-pointer">
                    <span className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-white border border-[#B89352]/50 text-xs font-medium text-[#161514] hover:bg-[#F5F1EA] transition-colors w-full">
                      <Upload className="w-4 h-4 text-[#9E7B3B]" />
                      Escolher nova foto
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePortraitUpload}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#4A4742] mb-1.5">
                  Nome Profissional
                </label>
                <input
                  type="text"
                  value={draft.doctorName}
                  onChange={(e) => setDraft({ ...draft, doctorName: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#DFDBD2] text-sm text-[#161514] focus:outline-none focus:border-[#B89352]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#4A4742] mb-1.5">
                  Especialidades
                </label>
                <input
                  type="text"
                  value={draft.specialtyLine}
                  onChange={(e) => setDraft({ ...draft, specialtyLine: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#DFDBD2] text-sm text-[#161514] focus:outline-none focus:border-[#B89352]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#4A4742] mb-1.5">
                  Texto de Apresentação
                </label>
                <textarea
                  rows={3}
                  value={draft.bioIntro}
                  onChange={(e) => setDraft({ ...draft, bioIntro: e.target.value })}
                  className="w-full p-3.5 rounded-xl border border-[#DFDBD2] text-sm text-[#161514] focus:outline-none focus:border-[#B89352]"
                />
              </div>
            </>
          )}

          {activeTab === 'resultados' && (
            <div className="space-y-4">
              {draft.results.map((item, idx) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl border border-[#E7E2D8] bg-[#FAF8F4] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#8F6D32]">
                      Resultado 0{idx + 1}
                    </span>
                    {draft.results.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeResultSlot(item.id)}
                        className="min-w-[36px] min-h-[36px] flex items-center justify-center text-[#6B665E] hover:text-red-700"
                        aria-label="Remover resultado"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-20 h-15 object-cover rounded-lg border border-[#B89352]/30 shrink-0"
                      />
                    ) : (
                      <div className="w-20 h-15 rounded-lg bg-[#EFECE6] shrink-0" />
                    )}
                    <label className="flex-1 cursor-pointer">
                      <span className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 rounded-xl bg-white border border-[#B89352]/50 text-xs font-medium text-[#161514] hover:bg-[#F5F1EA] transition-colors w-full">
                        <Upload className="w-4 h-4 text-[#9E7B3B]" />
                        Inserir foto do resultado
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleResultImageUpload(item.id, e)}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => updateResultField(item.id, 'title', e.target.value)}
                    placeholder="Nome do procedimento"
                    className="w-full min-h-[42px] px-3 rounded-xl border border-[#DFDBD2] bg-white text-sm text-[#161514] focus:outline-none focus:border-[#B89352]"
                  />

                  <input
                    type="text"
                    value={item.note}
                    onChange={(e) => updateResultField(item.id, 'note', e.target.value)}
                    placeholder="Legenda breve"
                    className="w-full min-h-[42px] px-3 rounded-xl border border-[#DFDBD2] bg-white text-xs text-[#4A4742] focus:outline-none focus:border-[#B89352]"
                  />
                </div>
              ))}

              <button
                type="button"
                onClick={addResultSlot}
                className="w-full min-h-[44px] rounded-xl border border-dashed border-[#B89352] text-xs font-medium text-[#8F6D32] flex items-center justify-center gap-1.5 hover:bg-[#FAF8F4] transition-colors"
              >
                <Plus className="w-4 h-4" />
                Adicionar novo campo de resultado
              </button>
            </div>
          )}

          {activeTab === 'whatsapp' && (
            <>
              <div>
                <label className="block text-xs font-medium text-[#4A4742] mb-1.5">
                  Número do WhatsApp (com DDI e DDD, só números)
                </label>
                <input
                  type="tel"
                  value={draft.whatsappNumber}
                  onChange={(e) =>
                    setDraft({ ...draft, whatsappNumber: e.target.value.replace(/\D/g, '') })
                  }
                  placeholder="5564999969708"
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#DFDBD2] text-sm text-[#161514] focus:outline-none focus:border-[#B89352]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#4A4742] mb-1.5">
                  Mensagem automática no link do WhatsApp
                </label>
                <textarea
                  rows={3}
                  value={draft.whatsappMessage}
                  onChange={(e) => setDraft({ ...draft, whatsappMessage: e.target.value })}
                  className="w-full p-3.5 rounded-xl border border-[#DFDBD2] text-sm text-[#161514] focus:outline-none focus:border-[#B89352]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#4A4742] mb-1.5">
                  Instagram
                </label>
                <input
                  type="text"
                  value={draft.instagramHandle}
                  onChange={(e) => setDraft({ ...draft, instagramHandle: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#DFDBD2] text-sm text-[#161514] focus:outline-none focus:border-[#B89352]"
                />
              </div>
            </>
          )}
        </div>

        <div className="p-4 border-t border-[#EFECE6] bg-white flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              onReset();
              onClose();
            }}
            className="min-h-[46px] px-3.5 rounded-xl border border-[#DFDBD2] text-xs font-medium text-[#4A4742] hover:bg-[#FAF8F4] flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restaurar
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="flex-1 min-h-[46px] rounded-xl bg-[#161514] text-white text-sm font-medium hover:bg-[#2A2825] transition-colors flex items-center justify-center gap-2"
          >
            {savedNotice ? (
              <>
                <Check className="w-4 h-4 text-[#DFC99B]" />
                Alterações aplicadas
              </>
            ) : (
              'Salvar alterações'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
