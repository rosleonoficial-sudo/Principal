import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const OFFERS = [
  { id: 1, src: "/images/0001 (1).webp", title: "Oferta Publicada 1" },
  { id: 2, src: "/images/0001 (2).webp", title: "Oferta Publicada 2" },
  { id: 3, src: "/images/0001 (3).webp", title: "Oferta Publicada 3" },
  { id: 4, src: "/images/0001 (5).webp", title: "Oferta Publicada 4" },
  { id: 5, src: "/images/1.webp", title: "Oferta Publicada 5" },
  { id: 6, src: "/images/11.webp", title: "Oferta Publicada 6" },
  { id: 7, src: "/images/12.webp", title: "Oferta Publicada 7" },
  { id: 8, src: "/images/13.webp", title: "Oferta Publicada 8" },
  { id: 9, src: "/images/4.webp", title: "Oferta Publicada 9" },
  { id: 10, src: "/images/6.webp", title: "Oferta Publicada 10" },
  { id: 11, src: "/images/7.webp", title: "Oferta Publicada 11" },
  { id: 12, src: "/images/8.webp", title: "Oferta Publicada 12" },
  { id: 13, src: "/images/9.webp", title: "Oferta Publicada 13" },
];

export const PastOffersCarousel: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const getCardStep = (el: HTMLDivElement) => {
    const firstCard = el.firstElementChild as HTMLElement | null;
    const style = window.getComputedStyle(el);
    const gap = parseFloat(style.columnGap || style.gap || '12') || 12;
    return firstCard ? firstCard.offsetWidth + gap : el.clientWidth * 0.65;
  };

  const checkScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);

    const cardStep = getCardStep(scrollRef.current);
    const newIndex = Math.round(scrollLeft / (cardStep || 240));
    setActiveIndex(Math.min(Math.max(newIndex, 0), OFFERS.length - 1));
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll, { passive: true });
      checkScroll();
    }
    return () => {
      if (el) el.removeEventListener('scroll', checkScroll);
    };
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const scrollAmount = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  const handleScrollToButtons = () => {
    const el = document.getElementById('action-buttons');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section className="w-full max-w-3xl mx-auto px-4 py-3 sm:py-5 select-none">
      {/* Title & Description */}
      <div className="text-center mb-3 sm:mb-4">
        <h2 className="font-display font-black text-lg sm:text-xl md:text-2xl text-zinc-950 tracking-tight leading-tight mb-1">
          🔥 Ofertas que já passaram pelos grupos
        </h2>

        <p className="text-xs sm:text-sm text-zinc-600 font-medium max-w-xl mx-auto leading-normal">
          Preços reais já publicados — <strong className="text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">e algumas ofertas podem ficar ainda mais baratas!</strong>
        </p>
      </div>

      {/* Carousel Track */}
      <div className="relative group/carousel">
        {/* Left Arrow Button */}
        {canScrollLeft && (
          <button
            onClick={() => scroll('left')}
            aria-label="Anterior"
            className="flex absolute left-1 sm:-left-3.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/95 shadow-lg border border-zinc-300 items-center justify-center text-zinc-800 hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all cursor-pointer active:scale-90"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
          </button>
        )}

        {/* Right Arrow Button */}
        {canScrollRight && (
          <button
            onClick={() => scroll('right')}
            aria-label="Próximo"
            className="flex absolute right-1 sm:-right-3.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/95 shadow-lg border border-zinc-300 items-center justify-center text-zinc-800 hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all cursor-pointer active:scale-90"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
          </button>
        )}

        {/* Scroll Snap Track */}
        <div
          ref={scrollRef}
          className="flex gap-2.5 sm:gap-3.5 overflow-x-auto snap-x snap-mandatory scroll-smooth py-1 px-1 scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none]"
        >
          {OFFERS.map((offer, index) => (
            <div
              key={offer.id}
              onClick={handleScrollToButtons}
              className="w-[68%] min-[400px]:w-[65%] sm:w-[238px] md:w-[272px] shrink-0 snap-start bg-white rounded-2xl border border-zinc-200/80 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden cursor-pointer group flex flex-col"
            >
              <div className="w-full relative bg-zinc-50 overflow-hidden rounded-2xl">
                <img
                  src={offer.src}
                  alt={offer.title}
                  loading={index < 2 ? "eager" : "lazy"}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover rounded-2xl group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Discrete Drag Instruction Hint */}
      <div className="text-center mt-2">
        <span className="text-[11px] sm:text-xs font-medium text-zinc-400 tracking-wide select-none">
          ← Arraste para ver mais →
        </span>
      </div>

      {/* Dots Progress Indicator */}
      <div className="flex items-center justify-center gap-1.5 mt-2">
        {OFFERS.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              if (!scrollRef.current) return;
              const cardStep = getCardStep(scrollRef.current);
              scrollRef.current.scrollTo({
                left: i * cardStep,
                behavior: 'smooth'
              });
            }}
            aria-label={`Ir para oferta ${i + 1}`}
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              i === activeIndex
                ? 'w-5 h-1.5 bg-emerald-500'
                : 'w-1.5 h-1.5 bg-zinc-300 hover:bg-zinc-400'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default PastOffersCarousel;
