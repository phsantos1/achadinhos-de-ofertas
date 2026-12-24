import { Heart, Play, ShoppingBag, Star } from 'lucide-react';
import type { Product } from '../types/store';
import {
  calcDiscountPercent,
  formatBRL,
  splitPriceParts,
} from '../data/products';
import { ProductArtwork } from './ProductArtwork';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelect: (id: string) => void;
  onAddToCart: (product: Product, sourceEl: HTMLElement | null) => void;
}

export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onSelect,
  onAddToCart,
}: ProductCardProps) {
  const discount = calcDiscountPercent(product.oldPrice, product.price);
  const { whole, cents } = splitPriceParts(product.price);
  const installmentValue = product.price / product.installments;

  return (
    <article className="group bg-white rounded-2xl border border-[#E2E8F0] hover:border-slate-300 hover:shadow-lg transition-all duration-200 flex flex-col overflow-hidden">
      {/* Image stage */}
      <div className="relative bg-[#F8FAFC] border-b border-[#F1F5F9] aspect-square p-3 sm:p-4">
        <button
          type="button"
          onClick={() => onSelect(product.id)}
          className="w-full h-full flex items-center justify-center focus:outline-none"
          aria-label={`Ver detalhes de ${product.name}`}
        >
          <ProductArtwork
            shape={product.shape}
            imageUrl={product.primaryImage}
            alt={product.name}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
            idPrefix={`card-${product.id}`}
          />
        </button>

        {/* Top-left discount tag */}
        {discount > 0 && (
          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-[#059669] text-white text-[11px] font-extrabold tabular-nums shadow-sm">
            -{discount}%
          </span>
        )}

        {/* Video badge */}
        {product.videoId && (
          <span
            title="Possui vídeo demonstração"
            className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#0F172A]/85 text-white text-[10px] font-semibold"
          >
            <Play className="w-2.5 h-2.5 fill-white" aria-hidden="true" />
            Vídeo
          </span>
        )}

        {/* Favorite toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.id);
          }}
          aria-label={
            isFavorite ? 'Remover dos favoritos' : 'Salvar nos favoritos'
          }
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 border border-[#E2E8F0] hover:border-rose-200 flex items-center justify-center shadow-sm transition-colors"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isFavorite
                ? 'text-rose-500 fill-rose-500'
                : 'text-slate-400 hover:text-rose-500'
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Details */}
      <div className="p-3 sm:p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 font-medium mb-1">
          <span className="truncate">{product.brand}</span>
          <span className="inline-flex items-center gap-0.5 shrink-0 text-[#0F172A] font-semibold tabular-nums">
            <Star
              className="w-3 h-3 text-[#F97316] fill-[#F97316]"
              aria-hidden="true"
            />
            {product.rating.toFixed(1).replace('.', ',')}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(product.id)}
          className="text-left focus:outline-none"
        >
          <h3 className="text-[13px] sm:text-sm font-bold text-[#0F172A] leading-snug line-clamp-2 min-h-[2.4em] group-hover:text-[#F97316] transition-colors">
            {product.name}
          </h3>
        </button>

        {/* Pricing */}
        <div className="mt-auto pt-3 space-y-0.5">
          {product.oldPrice > product.price && (
            <p className="text-[11px] sm:text-xs text-slate-400 line-through tabular-nums">
              {formatBRL(product.oldPrice)}
            </p>
          )}
          <div className="flex items-baseline gap-0.5 text-[#0F172A] tabular-nums leading-none">
            <span className="text-xs font-bold mr-0.5">R$</span>
            <span className="text-xl sm:text-2xl font-extrabold tracking-tight">
              {whole}
            </span>
            <span className="text-xs font-bold">,{cents}</span>
          </div>
          <p className="text-[11px] sm:text-xs font-bold text-[#059669] tabular-nums pt-0.5">
            até {product.installments}x de {formatBRL(installmentValue)} sem
            juros
          </p>
          {product.freeShipping && (
            <p className="text-[11px] font-bold text-[#059669] pt-0.5">
              Frete Grátis
            </p>
          )}
        </div>

        {/* Action */}
        <button
          type="button"
          onClick={(e) => onAddToCart(product, e.currentTarget)}
          className="mt-3 w-full h-9 sm:h-10 rounded-xl bg-[#0F172A] hover:bg-[#F97316] text-white text-xs sm:text-[13px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
        >
          <ShoppingBag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>+ Sacola</span>
        </button>
      </div>
    </article>
  );
}
