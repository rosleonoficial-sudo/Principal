import React from 'react';
import { Smartphone, Dumbbell, Car, Home, Star, Plus, TrendingUp, Calendar, ArrowUp, Megaphone } from 'lucide-react';

interface GroupSelectionSectionProps {
  onOpenEletronicos?: (e?: React.MouseEvent) => void;
  onOpenFitness?: (e?: React.MouseEvent) => void;
  onOpenAutomotivo?: (e?: React.MouseEvent) => void;
}

const scrollToTarget = (targetId: string) => {
  const el = document.getElementById(targetId);
  if (!el) return;

  let fixedHeaderBottom = 0;
  const headerCandidates = document.querySelectorAll('header, [data-fixed-header], .fixed.top-0, .sticky.top-0');
  headerCandidates.forEach((node) => {
    const style = window.getComputedStyle(node);
    if (style.position === 'fixed' || style.position === 'sticky') {
      const nodeRect = node.getBoundingClientRect();
      if (nodeRect.top <= 10 && nodeRect.bottom > fixedHeaderBottom) {
        fixedHeaderBottom = nodeRect.bottom;
      }
    }
  });

  const rect = el.getBoundingClientRect();
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
  const availableHeight = Math.max(0, viewportHeight - fixedHeaderBottom);

  const breathingMargin = 16;
  const centeredOffset = Math.max(
    fixedHeaderBottom + breathingMargin,
    fixedHeaderBottom + Math.round((availableHeight - rect.height) / 2)
  );
  const topOffset = Math.min(centeredOffset, fixedHeaderBottom + 120);
  const targetTop = Math.max(0, window.scrollY + rect.top - topOffset);

  window.scrollTo({
    top: targetTop,
    behavior: 'smooth',
  });
};

export const GroupSelectionSection: React.FC<GroupSelectionSectionProps> = ({
  onOpenEletronicos,
  onOpenFitness,
  onOpenAutomotivo,
}) => {
  const handleScrollToButtons = () => {
    scrollToTarget('action-buttons');
  };

  const handleScrollToOfertasGerais = () => {
    scrollToTarget('btn-ofertas-gerais');
  };

  const handleScrollToChannels = () => {
    scrollToTarget('channel-buttons');
  };

  const handleCardKeyDown = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      action();
    }
  };

  return (
    <section className="w-full max-w-lg mx-auto px-3 py-2 text-zinc-900 select-none">
      {/* 1. Header Title & 2. Subtitle */}
      <div 
        onClick={handleScrollToButtons}
        className="flex flex-col items-center text-center mb-3 cursor-pointer group"
      >
        <div className="flex items-center gap-1 mb-1 text-emerald-500">
          <Plus className="w-2.5 h-2.5 stroke-[3]" />
          <Star className="w-4 h-4 fill-emerald-500 text-emerald-500" />
          <Plus className="w-2.5 h-2.5 stroke-[3]" />
        </div>

        <h2 className="text-lg sm:text-xl font-black tracking-tight uppercase text-zinc-900 leading-tight group-hover:text-emerald-600 transition-colors">
          ESCOLHA O GRUPO IDEAL PARA VOCÊ
        </h2>

        <div className="w-8 h-1 bg-emerald-500 rounded-full my-1.5" />

        <p className="text-zinc-600 text-xs font-medium max-w-xs leading-snug">
          Escolha seu grupo e comece a receber as melhores ofertas.
        </p>
      </div>

      {/* 3 & 4. Compact Group Cards (same order as top CTA buttons) */}
      <div className="space-y-2">
        {/* Card 1: Grupo Ofertas Gerais (Internal scroll shortcut to top Ofertas Gerais button) */}
        <div 
          id="card-ofertas-gerais"
          role="button"
          tabIndex={0}
          onClick={handleScrollToOfertasGerais}
          onKeyDown={(e) => handleCardKeyDown(e, handleScrollToOfertasGerais)}
          className="bg-white rounded-xl border border-zinc-200/90 shadow-2xs hover:shadow-md hover:border-amber-300 p-2 sm:p-2.5 flex flex-row items-center gap-2.5 transition-all cursor-pointer active:scale-[0.98]"
        >
          {/* Left Visual Container */}
          <div className="w-[85px] sm:w-[95px] h-[58px] sm:h-[62px] bg-gradient-to-br from-amber-500/10 via-orange-500/15 to-amber-600/20 rounded-lg flex flex-col items-center justify-center relative overflow-hidden shrink-0 border border-amber-200/60 p-0.5 text-center">
            <div className="grid grid-cols-2 gap-x-1 gap-y-0 text-xs sm:text-sm select-none mb-0.5">
              <span>🛠️</span>
              <span>🏠</span>
              <span>👕</span>
              <span>🛒</span>
            </div>
            <span className="text-amber-800 bg-amber-100/95 px-1 py-0.2 rounded-full text-[7.5px] font-bold shadow-2xs leading-none truncate max-w-full">
              Ofertas Gerais
            </span>
          </div>

          {/* Right Text Info */}
          <div className="flex-1 min-w-0 text-left">
            <div className="flex items-center gap-1 mb-0.5">
              <div className="w-4 h-4 sm:w-5 sm:h-5 rounded bg-amber-100/80 text-amber-600 flex items-center justify-center shrink-0">
                <Home className="w-2.5 h-2.5 stroke-[2.5]" />
              </div>
              <h3 className="text-xs sm:text-sm font-black text-zinc-900 tracking-tight truncate">
                Grupo Ofertas Gerais
              </h3>
            </div>
            <p className="text-zinc-700 text-[10.5px] sm:text-[11.5px] leading-snug">
              Casa, ferramentas, <strong className="text-zinc-900 font-bold">roupas, perfumes</strong> e muito mais com <strong className="text-emerald-600 font-bold">descontos todos os dias.</strong>
            </p>
          </div>
        </div>

        {/* Card 2: Grupo Eletrônicos */}
        <div 
          id="card-eletronicos"
          role="button"
          tabIndex={0}
          onClick={onOpenEletronicos || handleScrollToButtons}
          onKeyDown={(e) => handleCardKeyDown(e, () => (onOpenEletronicos ? onOpenEletronicos() : handleScrollToButtons()))}
          className="bg-white rounded-xl border border-zinc-200/90 shadow-2xs hover:shadow-md hover:border-emerald-300 p-2 sm:p-2.5 flex flex-row items-center gap-2.5 transition-all cursor-pointer active:scale-[0.98]"
        >
          {/* Left Visual Container */}
          <div className="w-[85px] sm:w-[95px] h-[58px] sm:h-[62px] bg-gradient-to-br from-emerald-500/10 via-teal-500/15 to-emerald-600/20 rounded-lg flex flex-col items-center justify-center relative overflow-hidden shrink-0 border border-emerald-200/60 p-0.5 text-center">
            <div className="flex items-center justify-center gap-0.5 text-base sm:text-lg select-none mb-0.5">
              <span>📱</span>
              <span>🎧</span>
              <span>⌚</span>
            </div>
            <span className="text-emerald-700 bg-emerald-100/90 px-1.5 py-0.2 rounded-full text-[8px] font-bold shadow-2xs leading-none">
              Tech & Gadgets
            </span>
          </div>

          {/* Right Text Info */}
          <div className="flex-1 min-w-0 text-left">
            <div className="flex items-center gap-1 mb-0.5">
              <div className="w-4 h-4 sm:w-5 sm:h-5 rounded bg-emerald-100/80 text-emerald-600 flex items-center justify-center shrink-0">
                <Smartphone className="w-2.5 h-2.5 stroke-[2.5]" />
              </div>
              <h3 className="text-xs sm:text-sm font-black text-zinc-900 tracking-tight truncate">
                Grupo Eletrônicos
              </h3>
            </div>
            <p className="text-zinc-700 text-[10.5px] sm:text-[11.5px] leading-snug">
              Celulares, <strong className="text-zinc-900 font-bold">caixas de som</strong>, eletrônicos e acessórios com <strong className="text-emerald-600 font-bold">descontos imperdíveis.</strong>
            </p>
          </div>
        </div>

        {/* Card 3: Grupo Fitness */}
        <div 
          id="card-fitness"
          role="button"
          tabIndex={0}
          onClick={onOpenFitness || handleScrollToButtons}
          onKeyDown={(e) => handleCardKeyDown(e, () => (onOpenFitness ? onOpenFitness() : handleScrollToButtons()))}
          className="bg-white rounded-xl border border-zinc-200/90 shadow-2xs hover:shadow-md hover:border-rose-300 p-2 sm:p-2.5 flex flex-row items-center gap-2.5 transition-all cursor-pointer active:scale-[0.98]"
        >
          {/* Left Visual Container */}
          <div className="w-[85px] sm:w-[95px] h-[58px] sm:h-[62px] bg-gradient-to-br from-rose-500/10 via-orange-500/15 to-rose-600/20 rounded-lg flex flex-col items-center justify-center relative overflow-hidden shrink-0 border border-rose-200/60 p-0.5 text-center">
            <div className="flex items-center justify-center gap-0.5 text-base sm:text-lg select-none mb-0.5">
              <span>🏋️</span>
              <span>💪</span>
              <span>👟</span>
            </div>
            <span className="text-rose-700 bg-rose-100/90 px-1.5 py-0.2 rounded-full text-[8px] font-bold shadow-2xs leading-none">
              Saúde & Treino
            </span>
          </div>

          {/* Right Text Info */}
          <div className="flex-1 min-w-0 text-left">
            <div className="flex items-center gap-1 mb-0.5">
              <div className="w-4 h-4 sm:w-5 sm:h-5 rounded bg-rose-100/80 text-rose-600 flex items-center justify-center shrink-0">
                <Dumbbell className="w-2.5 h-2.5 stroke-[2.5]" />
              </div>
              <h3 className="text-xs sm:text-sm font-black text-zinc-900 tracking-tight truncate">
                Grupo Fitness
              </h3>
            </div>
            <p className="text-zinc-700 text-[10.5px] sm:text-[11.5px] leading-snug">
              Suplementos, <strong className="text-zinc-900 font-bold">whey, creatina</strong>, roupas e acessórios de treino com <strong className="text-emerald-600 font-bold">preços lá embaixo.</strong>
            </p>
          </div>
        </div>

        {/* Card 4: Grupo Automotivo */}
        <div 
          id="card-automotivo"
          role="button"
          tabIndex={0}
          onClick={onOpenAutomotivo || handleScrollToButtons}
          onKeyDown={(e) => handleCardKeyDown(e, () => (onOpenAutomotivo ? onOpenAutomotivo() : handleScrollToButtons()))}
          className="bg-white rounded-xl border border-zinc-200/90 shadow-2xs hover:shadow-md hover:border-blue-300 p-2 sm:p-2.5 flex flex-row items-center gap-2.5 transition-all cursor-pointer active:scale-[0.98]"
        >
          {/* Left Visual Container */}
          <div className="w-[85px] sm:w-[95px] h-[58px] sm:h-[62px] bg-gradient-to-br from-blue-500/10 via-indigo-500/15 to-slate-600/20 rounded-lg flex flex-col items-center justify-center relative overflow-hidden shrink-0 border border-blue-200/60 p-0.5 text-center">
            <div className="flex items-center justify-center gap-0.5 text-base sm:text-lg select-none mb-0.5">
              <span>🚗</span>
              <span>🔧</span>
              <span>✨</span>
            </div>
            <span className="text-blue-700 bg-blue-100/90 px-1.5 py-0.2 rounded-full text-[8px] font-bold shadow-2xs leading-none">
              Carro & Moto
            </span>
          </div>

          {/* Right Text Info */}
          <div className="flex-1 min-w-0 text-left">
            <div className="flex items-center gap-1 mb-0.5">
              <div className="w-4 h-4 sm:w-5 sm:h-5 rounded bg-blue-100/80 text-blue-600 flex items-center justify-center shrink-0">
                <Car className="w-2.5 h-2.5 stroke-[2.5]" />
              </div>
              <h3 className="text-xs sm:text-sm font-black text-zinc-900 tracking-tight truncate">
                Grupo Automotivo
              </h3>
            </div>
            <p className="text-zinc-700 text-[10.5px] sm:text-[11.5px] leading-snug">
              Estética automotiva, <strong className="text-zinc-900 font-bold">acessórios, peças</strong> e cuidados para carro e moto com <strong className="text-emerald-600 font-bold">ótimos descontos.</strong>
            </p>
          </div>
        </div>

        {/* Card 3: Canais (Internal scroll shortcut to top Canal do WhatsApp & Telegram buttons) */}
        <div
          id="card-canais"
          role="button"
          tabIndex={0}
          onClick={handleScrollToChannels}
          onKeyDown={(e) => handleCardKeyDown(e, handleScrollToChannels)}
          className="bg-white rounded-xl border border-zinc-200/90 shadow-2xs hover:shadow-md hover:border-zinc-300 p-2 sm:p-2.5 flex flex-row items-center gap-2.5 transition-all cursor-pointer active:scale-[0.98]"
        >
          {/* Left Visual Container */}
          <div className="w-[85px] sm:w-[95px] h-[58px] sm:h-[62px] bg-gradient-to-br from-emerald-500/10 via-sky-500/10 to-blue-500/15 rounded-lg flex flex-col items-center justify-center relative overflow-hidden shrink-0 border border-zinc-200/80 p-0.5 text-center">
            <div className="flex items-center justify-center gap-2 select-none mb-0.5">
              {/* WhatsApp Icon */}
              <svg
                className="w-4 h-4 sm:w-[18px] sm:h-[18px] fill-current text-[#25D366]"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.437 0 9.852-4.386 9.855-9.775.002-2.611-1.013-5.065-2.859-6.91-1.845-1.847-4.3-2.864-6.912-2.865-5.44 0-9.856 4.385-9.86 9.776-.001 1.916.499 3.79 1.447 5.4l-.94 3.43 3.519-.918zM17.487 14.39c-.3-.149-1.772-.874-2.042-.973-.27-.099-.467-.149-.662.149-.195.297-.756.973-.927 1.171-.171.197-.341.221-.641.073-.3-.149-1.265-.466-2.41-1.487-.891-.795-1.493-1.778-1.668-2.076-.175-.297-.019-.458.13-.606.134-.133.3-.347.45-.52.149-.174.199-.297.299-.496.099-.198.05-.372-.025-.521-.075-.149-.662-1.595-.908-2.189-.24-.578-.48-.5-.662-.51-.17-.008-.367-.01-.563-.01-.197 0-.518.074-.789.372-.27.297-1.03 1.011-1.03 2.463 0 1.453 1.056 2.858 1.203 3.056.149.198 2.078 3.175 5.037 4.453.704.304 1.253.486 1.68.621.71.224 1.354.193 1.864.118.57-.085 1.771-.724 2.022-1.423.25-.699.25-1.298.175-1.422-.075-.125-.27-.199-.57-.349z" />
              </svg>
              {/* Telegram Icon */}
              <svg
                className="w-4 h-4 sm:w-[18px] sm:h-[18px] fill-current text-[#229ED9]"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="m20.665 3.717-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l-.313 4.674c.459 0 .661-.21.918-.46l2.204-2.144 4.584 3.385c.845.466 1.454.226 1.665-.783l3.008-14.168c.309-1.238-.472-1.8-1.472-1.345z" />
              </svg>
            </div>
            <span className="text-zinc-700 bg-white/90 px-1.5 py-0.2 rounded-full text-[7.5px] font-bold shadow-2xs leading-none">
              Canais Oficiais
            </span>
          </div>

          {/* Right Text Info */}
          <div className="flex-1 min-w-0 text-left">
            <div className="flex items-center gap-1 mb-0.5">
              <div className="w-4 h-4 sm:w-5 sm:h-5 rounded bg-emerald-100/80 text-emerald-600 flex items-center justify-center shrink-0">
                <Megaphone className="w-2.5 h-2.5 stroke-[2.5]" />
              </div>
              <h3 className="text-xs sm:text-sm font-black text-zinc-900 tracking-tight truncate">
                Canais
              </h3>
            </div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="text-xs sm:text-[13px] font-bold text-[#1ea851]">
                WhatsApp
              </span>
              <span className="text-zinc-300 text-xs select-none">•</span>
              <span className="text-xs sm:text-[13px] font-bold text-[#229ED9]">
                Telegram
              </span>
            </div>
            <p className="text-zinc-600 text-[10.5px] sm:text-[11.5px] leading-snug mt-0.5">
              Enviamos ofertas gerais.
            </p>
          </div>
        </div>
      </div>

      {/* 5. Proof of Result Block (Compact 87,8%) */}
      <div className="mt-3 bg-emerald-50/80 border border-emerald-200/80 rounded-xl p-2.5 flex items-center justify-between gap-2.5 sm:gap-3 shadow-2xs">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-emerald-500/15 text-emerald-700 flex items-center justify-center shrink-0">
            <TrendingUp className="w-4 h-4 stroke-[2.5]" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-zinc-900 text-xs sm:text-sm font-bold leading-tight">
              de aproveitamento dos cupons pelo público
            </span>
            <span className="inline-flex items-center gap-1 text-zinc-500 text-[10px] font-medium mt-0.5">
              <Calendar className="w-2.5 h-2.5 text-zinc-400" />
              Atualizado nos últimos 15 dias
            </span>
          </div>
        </div>

        <div className="shrink-0">
          <span className="text-emerald-600 font-black text-lg sm:text-xl bg-white px-2.5 py-1 rounded-lg border border-emerald-200/80 shadow-2xs">
            87,8%
          </span>
        </div>
      </div>

      {/* Responsive Community Rosleon Image & Yellow CTA Button */}
      <div className="mt-3 w-full flex flex-col items-center justify-center">
        <div className="w-[85%] sm:w-[72.25%] max-w-[367px] mx-auto bg-white rounded-3xl border border-zinc-300 overflow-hidden shadow-2xl p-1 sm:p-1.5 transition-all duration-300">
          <img
            src="https://i.postimg.cc/Ghj7fJ78/Chat-GPT-Image-6-de-ago-de-2026-13-21-03.png"
            alt="Comunidade Rosleon Oficial"
            loading="lazy"
            decoding="async"
            className="w-full h-auto block rounded-2xl shadow-sm object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        <button
          onClick={handleScrollToButtons}
          className="mt-3.5 w-full sm:w-[85%] max-w-[432px] bg-yellow-400 hover:bg-yellow-300 active:scale-95 text-zinc-950 font-black py-3.5 px-6 rounded-full shadow-[0_0_25px_rgba(250,204,21,0.65)] hover:shadow-[0_0_35px_rgba(250,204,21,0.9)] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer outline-none relative overflow-hidden text-sm sm:text-base md:text-lg tracking-wider uppercase border-2 border-yellow-300 animate-pulse"
        >
          <div className="absolute inset-x-0 top-0 h-1/2 bg-white/40 rounded-t-full pointer-events-none" />
          <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6 text-zinc-950 stroke-[3] z-10 animate-bounce" />
          <span className="z-10 font-black tracking-tight drop-shadow-2xs">ENTRAR AGORA</span>
          <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6 text-zinc-950 stroke-[3] z-10 animate-bounce" />
        </button>
      </div>
    </section>
  );
};

