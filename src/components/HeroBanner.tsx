import { ArrowRight, ShieldCheck, Star, Zap } from 'lucide-react';
import type { Product } from '../types/store';
import {
  calcDiscountPercent,
  formatBRL,
  splitPriceParts,
} from '../data/products';
import { ProductArtwork } from './ProductArtwork';

interface HeroBannerProps {
  featuredProduct: Product;
  onSelectProduct: (id: string) => void;
  onBuyFeatured: (product: Product, sourceEl: HTMLElement | null) => void;
  onShowFlash: () => void;
  onJumpToReviews: () => void;
}

export function HeroBanner({
  featuredProduct,
  onSelectProduct,
  onBuyFeatured,
  onShowFlash,
  onJumpToReviews,
}: HeroBannerProps) {
  const discount = calcDiscountPercent(
    featuredProduct.oldPrice,
    featuredProduct.price,
  );
  const installmentValue = featuredProduct.price / featuredProduct.installments;
  const priceParts = splitPriceParts(featuredProduct.price);

  return (
    <section
      aria-label="Destaque principal"
      className="max-w-7xl mx-auto px-4 pt-5 pb-2"
    >
      <div className="rounded-3xl bg-[#0F172A] text-white overflow-hidden border border-slate-800 shadow-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 p-6 sm:p-8 lg:p-10 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-slate-200">
              <Zap className="w-3.5 h-3.5 text-[#F97316]" aria-hidden="true" />
              <span>Curadoria diária com estoque no Brasil</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-[1.08] text-white">
              Achados verificados com preço real e{' '}
              <span className="text-[#F97316]">envio rápido</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Originais lacrados em{' '}
              <strong className="text-white font-semibold">
                até 10x sem juros
              </strong>
              , cupom{' '}
              <strong className="text-[#F97316] font-bold">ACHADO10</strong>{' '}
              (+10% na sacola) e atendimento direto pelo{' '}
              <strong className="text-[#10B981] font-semibold">
                WhatsApp (11) 92674-5301
              </strong>
              .
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onShowFlash}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-sm transition-colors whitespace-nowrap shrink-0 shadow-md"
              >
                <span>Ver ofertas do dia</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onJumpToReviews}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <Star
                  className="w-4 h-4 text-[#F97316] fill-[#F97316]"
                  aria-hidden="true"
                />
                <span>Ver avaliações reais</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-slate-300 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  className="w-4 h-4 text-[#10B981]"
                  aria-hidden="true"
                />
                7 dias para troca garantida
              </span>
              <span className="text-slate-600 hidden sm:inline">·</span>
              <span>Originais lacrados</span>
              <span className="text-slate-600 hidden sm:inline">·</span>
              <span>Frete Grátis acima de R$ 149</span>
            </div>
          </div>

          {/* Right Highlight Card: Baseus EnerFill FM11 */}
          <div className="lg:col-span-5">
            <article className="rounded-2xl bg-white text-[#0F172A] p-4 sm:p-5 border border-[#E2E8F0] shadow-xl">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#F97316]">
                  Destaque do dia
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#10B981]/15 text-[#059669] text-[11px] font-extrabold tabular-nums">
                  -{discount}% OFF
                </span>
              </div>

              <button
                type="button"
                onClick={() => onSelectProduct(featuredProduct.id)}
                className="w-full text-left group block"
              >
                <div className="relative rounded-xl bg-[#F1F5F9] border border-[#E2E8F0] p-4 mb-3.5 aspect-[16/10] flex items-center justify-center overflow-hidden">
                  <ProductArtwork
                    shape={featuredProduct.shape}
                    imageUrl={featuredProduct.primaryImage}
                    alt={featuredProduct.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    idPrefix="hero"
                  />
                </div>

                <h2 className="text-sm sm:text-base font-bold text-[#0F172A] leading-snug group-hover:text-[#F97316] transition-colors line-clamp-2">
                  {featuredProduct.name}
                </h2>
                <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                  {featuredProduct.subtitle}
                </p>
              </button>

              <div className="mt-3.5 pt-3.5 border-t border-[#E2E8F0] flex items-end justify-between gap-3">
                <div>
                  <span className="block text-xs text-slate-400 line-through tabular-nums">
                    {formatBRL(featuredProduct.oldPrice)}
                  </span>
                  <div className="flex items-baseline gap-0.5 text-[#0F172A] tabular-nums leading-none mt-0.5">
                    <span className="text-xs font-bold mr-0.5">R$</span>
                    <span className="text-2xl font-extrabold tracking-tight">
                      {priceParts.whole}
                    </span>
                    <span className="text-xs font-bold">
                      ,{priceParts.cents}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#059669] mt-1 tabular-nums">
                    em até {featuredProduct.installments}x de{' '}
                    {formatBRL(installmentValue)} sem juros
                  </p>
                </div>

                <button
                  type="button"
                  onClick={(e) =>
                    onBuyFeatured(featuredProduct, e.currentTarget)
                  }
                  className="px-4 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
                >
                  + Sacola
                </button>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
