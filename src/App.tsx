import { useEffect, useState } from 'react';
import {
  MessageCircle,
  ArrowUpRight,
  ChevronDown,
  SlidersHorizontal,
  Maximize2,
  Instagram,
} from 'lucide-react';
import { DEFAULT_BIO_CONFIG } from './data/defaultBio';
import { BioConfig, ResultCategory, ResultItem } from './types/bio';
import { ResilientImage } from './components/ResilientImage';
import { LightboxModal } from './components/LightboxModal';
import { CustomizeSheet } from './components/CustomizeSheet';

const STORAGE_KEY = 'dra_kryschinna_bio_config_v3';

function buildWhatsAppUrl(phone: string, message: string): string {
  const cleanPhone = phone.replace(/\D/g, '') || '5564999969708';
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export default function App() {
  const [config, setConfig] = useState<BioConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.credentials === 'Cirurgiã Dentista · Especialista em Harmonização Facial') {
          parsed.credentials = DEFAULT_BIO_CONFIG.credentials;
        }
        return { ...DEFAULT_BIO_CONFIG, ...parsed };
      }
    } catch {
      // fallback to defaults
    }
    return DEFAULT_BIO_CONFIG;
  });

  const [expandedProcId, setExpandedProcId] = useState<string | null>(
    DEFAULT_BIO_CONFIG.procedures[0]?.id ?? null
  );
  const [resultFilter, setResultFilter] = useState<'todos' | ResultCategory>('todos');
  const [lightboxItem, setLightboxItem] = useState<ResultItem | null>(null);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // ignore storage quota errors
    }
  }, [config]);

  const handleResetConfig = () => {
    setConfig(DEFAULT_BIO_CONFIG);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const mainWhatsappUrl = buildWhatsAppUrl(config.whatsappNumber, config.whatsappMessage);

  const filteredResults =
    resultFilter === 'todos'
      ? config.results
      : config.results.filter((item) => item.category === resultFilter);

  return (
    <div className="min-h-screen w-full bg-[#F6F4EF] flex justify-center">
      <div className="w-full max-w-[430px] min-h-screen bg-white sm:border-x sm:border-[#E8E2D7] sm:shadow-[0_12px_48px_rgba(22,21,20,0.05)] flex flex-col">
        {/* Top Header com Logomarca Oficial */}
        <header className="px-6 py-4 border-b border-[#EFECE6] bg-white flex items-center justify-center">
          <ResilientImage
            src={config.logoUrl}
            alt="Logomarca Dra. Kryschinna Guimarães Campos"
            className="h-12 w-auto max-w-[260px] object-contain"
            fallbackLabel="Dra. Kryschinna Guimarães"
          />
        </header>

        <main className="flex-1 px-5 pt-6 pb-10 space-y-9">
          {/* 1. Foto Principal e Apresentação */}
          <section aria-label="Apresentação profissional">
            <div className="p-1.5 rounded-[20px] border border-[#B89352]/40 bg-[#FAF8F4]">
              <div className="rounded-[14px] overflow-hidden bg-[#F5F1EA]">
                <ResilientImage
                  src={config.portraitUrl}
                  alt={config.doctorName}
                  className="w-full aspect-[3/4] object-cover object-top block"
                  fallbackLabel="Foto da Dra. Kryschinna Guimarães"
                />
              </div>
            </div>

            <div className="mt-6 text-center px-1">
              <p className="text-xs font-medium tracking-[0.06em] text-[#8F6D32]">
                {config.specialtyLine}
              </p>
              <h1 className="font-editorial text-[32px] leading-[1.12] font-semibold text-[#161514] mt-2 text-balance">
                {config.doctorName}
              </h1>
              <p className="text-xs text-[#6B665E] mt-1.5">{config.credentials}</p>

              <div className="w-10 h-px bg-[#B89352]/60 mx-auto my-4" aria-hidden="true" />

              <p className="text-[15px] leading-[1.6] text-[#4A4742]">{config.bioIntro}</p>
            </div>

            {/* Botão Principal do WhatsApp (Verde) */}
            <div className="mt-6">
              <a
                href={mainWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[54px] px-5 rounded-xl bg-[#1B8A4B] text-white border border-[#146B39] hover:bg-[#15723D] active:scale-[0.99] transition-all flex items-center justify-between gap-3 shadow-xs focus-visible:outline-2 focus-visible:outline-[#1B8A4B] focus-visible:outline-offset-2"
              >
                <span className="flex items-center gap-3 whitespace-nowrap">
                  <MessageCircle className="w-5 h-5 text-white shrink-0" strokeWidth={1.9} />
                  <span className="text-sm font-semibold tracking-[0.01em]">
                    Agendar avaliação pelo WhatsApp
                  </span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-white/90 shrink-0" strokeWidth={1.9} />
              </a>
            </div>
          </section>

          {/* 2. Procedimentos */}
          <section aria-labelledby="procedures-heading">
            <div className="flex items-baseline justify-between mb-3">
              <h2
                id="procedures-heading"
                className="font-editorial text-[26px] leading-tight font-semibold text-[#161514]"
              >
                Procedimentos
              </h2>
              <span className="text-xs text-[#8F6D32]">Protocolos sob medida</span>
            </div>

            <div className="border-t border-[#E7E2D8]">
              {config.procedures.map((proc) => {
                const isOpen = expandedProcId === proc.id;
                const procWaUrl = buildWhatsAppUrl(
                  config.whatsappNumber,
                  `${config.whatsappMessage} Gostaria de saber mais sobre ${proc.title}.`
                );

                return (
                  <div key={proc.id} className="border-b border-[#E7E2D8]">
                    <button
                      type="button"
                      onClick={() => setExpandedProcId(isOpen ? null : proc.id)}
                      aria-expanded={isOpen}
                      className="w-full min-h-[56px] py-3.5 text-left flex items-start justify-between gap-3 group focus-visible:outline-2 focus-visible:outline-[#B89352]"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2.5">
                          <span className="text-xs font-medium text-[#8F6D32] tabular-nums shrink-0">
                            {proc.number}
                          </span>
                          <h3 className="text-[15px] font-semibold text-[#161514] group-hover:text-[#8F6D32] transition-colors">
                            {proc.title}
                          </h3>
                        </div>
                        <p className="text-[13px] text-[#4A4742] leading-relaxed mt-1 pl-7">
                          {proc.summary}
                        </p>
                      </div>

                      <span className="min-w-[32px] min-h-[32px] flex items-center justify-center text-[#8F6D32] shrink-0 mt-0.5">
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          strokeWidth={1.75}
                        />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="pl-7 pr-2 pb-4 space-y-2.5">
                        <p className="text-xs text-[#4A4742] leading-relaxed">{proc.details}</p>
                        <p className="text-xs text-[#6B665E]">{proc.duration}</p>
                        <a
                          href={procWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-medium text-[#15723D] hover:text-[#161514] transition-colors"
                        >
                          <span>Tirar dúvidas sobre este procedimento</span>
                          <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* 3. Resultados Reais (Preenchimento Labial e Botox) */}
          <section aria-labelledby="results-heading">
            <div className="mb-3.5">
              <h2
                id="results-heading"
                className="font-editorial text-[26px] leading-tight font-semibold text-[#161514]"
              >
                Resultados Reais
              </h2>
              <p className="text-[13px] text-[#6B665E] mt-1">
                Toque em qualquer foto para visualizar em tamanho ampliado.
              </p>
            </div>

            {/* Filtro de Resultados */}
            <div
              className="grid grid-cols-3 gap-1 p-1 bg-[#F5F1EA] rounded-xl mb-4"
              role="tablist"
              aria-label="Filtrar resultados por procedimento"
            >
              {[
                { key: 'todos', label: 'Todos' },
                { key: 'labial', label: 'Labial' },
                { key: 'botox', label: 'Botox' },
              ].map((tab) => {
                const active = resultFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setResultFilter(tab.key as 'todos' | ResultCategory)}
                    className={`min-h-[40px] px-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B89352] ${
                      active
                        ? 'bg-white text-[#161514] shadow-xs'
                        : 'text-[#6B665E] hover:text-[#161514]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {filteredResults.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[#E7E2D8] bg-white overflow-hidden flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="relative w-full block bg-[#FAF8F4] group focus-visible:outline-2 focus-visible:outline-[#B89352]"
                    aria-label={`Ampliar foto do resultado: ${item.title}`}
                  >
                    <ResilientImage
                      src={item.imageUrl}
                      alt={`Resultado de ${item.title}`}
                      className="w-full aspect-[4/5] object-cover block transition-transform duration-300 group-hover:scale-[1.02]"
                      fallbackLabel={item.title}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 border border-[#B89352]/40 text-[#161514] flex items-center justify-center shadow-xs"
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-[#8F6D32]" strokeWidth={1.75} />
                    </span>
                  </button>

                  <div className="px-3 py-2.5 border-t border-[#EFECE6] flex-1">
                    <h3 className="font-editorial text-[16px] leading-snug font-semibold text-[#161514]">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-[#4A4742] leading-snug mt-0.5 line-clamp-2">
                      {item.note}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 4. Chamada Final (Botão WhatsApp Verde) */}
          <section className="rounded-2xl border border-[#B89352]/35 bg-[#FAF8F4] p-5 text-center">
            <h2 className="font-editorial text-[24px] leading-snug font-semibold text-[#161514] text-balance">
              Sua avaliação personalizada começa por aqui
            </h2>
            <p className="text-[13px] text-[#4A4742] mt-1.5 leading-relaxed">
              Converse diretamente com a nossa equipe para verificar horários disponíveis.
            </p>
            <a
              href={mainWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 w-full min-h-[50px] px-4 rounded-xl bg-[#1B8A4B] text-white border border-[#146B39] hover:bg-[#15723D] transition-colors flex items-center justify-center gap-2 text-sm font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#1B8A4B]"
            >
              <MessageCircle className="w-4 h-4 text-white" strokeWidth={1.9} />
              <span>Chamar no WhatsApp</span>
            </a>
          </section>
        </main>

        {/* Footer com Logomarca Oficial no Final */}
        <footer className="px-6 py-7 border-t border-[#EFECE6] bg-[#FAF8F4]/50 text-center space-y-3">
          <div className="flex justify-center">
            <ResilientImage
              src={config.logoUrl}
              alt="Logomarca Dra. Kryschinna Guimarães Campos"
              className="h-12 w-auto max-w-[240px] object-contain"
              fallbackLabel="Dra. Kryschinna Guimarães"
            />
          </div>
          <p className="text-xs text-[#6B665E]">
            {config.specialtyLine} · {config.instagramHandle}
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setIsCustomizeOpen(true)}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 text-xs text-[#6B665E] hover:text-[#161514] transition-colors rounded-lg focus-visible:outline-2 focus-visible:outline-[#B89352]"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#9E7B3B]" strokeWidth={1.75} />
              <span>Personalizar fotos e informações</span>
            </button>
          </div>

          {/* Créditos Skale Marketing */}
          <div className="pt-2">
            <div className="bg-white rounded-3xl border border-[#E7E2D8] px-5 py-4 shadow-[0_2px_14px_rgba(22,21,20,0.04)] flex flex-col items-center gap-2.5">
              <div
                className="bg-[#161514] rounded-full px-4 py-1.5 inline-flex items-center justify-center"
                aria-label="Logomarca Skale Marketing"
              >
                <div className="w-[126px] h-[36px] overflow-hidden flex items-center justify-center">
                  <img
                    src="/assets/aistudio/logomarca_skale_ef9afbc7.png"
                    alt="Skale Marketing"
                    referrerPolicy="no-referrer"
                    className="w-[152px] max-w-none h-auto shrink-0"
                  />
                </div>
              </div>

              <p className="text-[12px] leading-relaxed text-[#4A4742]">
                Elaboração e gestão de tráfego pago por{' '}
                <span className="font-semibold text-[#161514]">Skale Marketing</span>
              </p>

              <a
                href="https://www.instagram.com/skale.business/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-full bg-[#FAF8F4] border border-[#E7E2D8] text-xs font-medium text-[#161514] hover:border-[#B89352] hover:bg-[#F5F1EA] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#B89352]"
              >
                <Instagram className="w-3.5 h-3.5 text-[#8F6D32]" strokeWidth={1.75} />
                <span>@skale.business</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#8F6D32]" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </footer>
      </div>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />

      {isCustomizeOpen && (
        <CustomizeSheet
          isOpen={isCustomizeOpen}
          config={config}
          onSave={setConfig}
          onReset={handleResetConfig}
          onClose={() => setIsCustomizeOpen(false)}
        />
      )}
    </div>
  );
}
