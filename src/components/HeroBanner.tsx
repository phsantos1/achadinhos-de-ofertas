import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '../types/store';
import { ProductArtwork } from './ProductArtwork';
import { calcDiscountPercent, splitPriceParts } from '../data/products';

interface HeroBannerProps {
  featuredProducts: Product[];
  onOpenProduct: (id: string) => void;
  onAddToCart: (id: string) => void;
}

export function HeroBanner({
  featuredProducts,
  onOpenProduct,
  onAddToCart,
}: HeroBannerProps) {
  const [index, setIndex] = useState(0);
  const slides = featuredProducts.slice(0, 3);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[index] ?? slides[0];
  if (!current) return null;

  const discount = calcDiscountPercent(current.oldPrice, current.price);
  const priceParts = splitPriceParts(current.price);

  const prevSlide = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const nextSlide = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <section
      aria-label="Ofertas em destaque"
      className="relative bg-white border border-[#e5e5e5] rounded-lg overflow-hidden"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 items-stretch min-h-[260px] sm:min-h-[300px]">
        {/* Left copy column */}
        <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2 text-[12px] sm:text-[13px] text-[#666666]">
            <span>Oferta em destaque</span>
            <span aria-hidden="true">·</span>
            <span>{current.brand}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#008744] font-medium tabular-nums">
              {discount}% OFF
            </span>
          </div>

          <h1 className="text-[24px] sm:text-[34px] font-bold leading-[1.18] tracking-tight text-[#1a1a1a] text-balance max-w-xl">
            {current.shortName}
          </h1>

          <p className="text-[14px] text-[#555555] max-w-md leading-relaxed">
            {current.subtitle}. Envio com código de rastreio para todo o Brasil.
          </p>

          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-1 tabular-nums">
            <span className="text-[13px] text-[#767676] line-through">
              R$ {splitPriceParts(current.oldPrice).whole},{splitPriceParts(current.oldPrice).cents}
            </span>
            <span className="text-[28px] sm:text-[34px] font-semibold text-[#1a1a1a] leading-none">
              R$ {priceParts.whole}
              <sup className="text-[15px] font-semibold ml-0.5">{priceParts.cents}</sup>
            </span>
            <span className="text-[13px] font-medium text-[#008744]">
              no Pix ou {current.installments}x sem juros
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenProduct(current.id)}
              className="px-6 py-2.5 rounded-md bg-[#1e56c5] hover:bg-[#17449f] text-white text-[14px] font-medium transition-colors whitespace-nowrap shrink-0"
            >
              Ver produto
            </button>
            <button
              type="button"
              onClick={() => onAddToCart(current.id)}
              className="px-5 py-2.5 rounded-md bg-[#e8f0fe] hover:bg-[#d6e4fc] text-[#1e56c5] text-[14px] font-medium transition-colors whitespace-nowrap shrink-0"
            >
              Adicionar ao carrinho
            </button>
          </div>
        </div>

        {/* Right clean studio showcase */}
        <div
          className={`md:col-span-5 flex items-center justify-center p-6 sm:p-8 border-t md:border-t-0 md:border-l border-[#efefef] ${
            current.primaryImage ? 'bg-white' : 'bg-[#f7f7f7]'
          }`}
        >
          <button
            type="button"
            onClick={() => onOpenProduct(current.id)}
            aria-label={`Ver detalhes de ${current.name}`}
            className="w-52 h-52 sm:w-64 sm:h-64 flex items-center justify-center transition-transform duration-200 hover:scale-[1.03]"
          >
            <ProductArtwork
              shape={current.shape}
              angleIndex={0}
              imageUrl={current.primaryImage}
              alt={current.name}
              idPrefix="hero"
            />
          </button>
        </div>
      </div>

      {/* Subtle carousel arrows */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Oferta anterior"
        className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/95 border border-[#e0e0e0] shadow-sm items-center justify-center text-[#1e56c5] hover:bg-white transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Próxima oferta"
        className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/95 border border-[#e0e0e0] shadow-sm items-center justify-center text-[#1e56c5] hover:bg-white transition-colors"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Bottom pagination dots */}
      <div className="flex items-center justify-center gap-2 py-2.5 bg-white border-t border-[#f0f0f0]">
        {slides.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setIndex(idx)}
            aria-label={`Ir para oferta ${idx + 1}: ${s.shortName}`}
            className={`h-1.5 rounded-full transition-all ${
              idx === index ? 'w-5 bg-[#1e56c5]' : 'w-1.5 bg-[#d4d4d4] hover:bg-[#9ca3af]'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
