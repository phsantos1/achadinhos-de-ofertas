import { Heart, Play, Star } from 'lucide-react';
import type { Product } from '../types/store';
import { ProductArtwork } from './ProductArtwork';
import { calcDiscountPercent, formatBRL, splitPriceParts } from '../data/products';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onOpenProduct: (id: string) => void;
  onAddToCart: (id: string) => void;
}

export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onOpenProduct,
  onAddToCart,
}: ProductCardProps) {
  const discount = calcDiscountPercent(product.oldPrice, product.price);
  const priceParts = splitPriceParts(product.price);
  const installmentValue = product.price / product.installments;

  return (
    <article className="group bg-white rounded-md border border-[#e5e5e5] hover:shadow-[0_6px_18px_rgba(0,0,0,0.08)] transition-all duration-200 flex flex-col overflow-hidden h-full">
      {/* Studio image container */}
      <div className="relative aspect-square bg-[#fafafa] border-b border-[#f0f0f0] overflow-hidden">
        <button
          type="button"
          onClick={() => onOpenProduct(product.id)}
          className={`w-full h-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1e56c5] ${
            product.primaryImage ? 'p-2 sm:p-3 bg-white' : 'p-5 sm:p-6'
          }`}
        >
          <div className="w-full h-full transition-transform duration-200 group-hover:scale-[1.04]">
            <ProductArtwork
              shape={product.shape}
              angleIndex={0}
              imageUrl={product.primaryImage}
              alt={product.name}
              idPrefix={`card-${product.id}`}
            />
          </div>
        </button>

        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          aria-label={
            isFavorite
              ? `Remover ${product.shortName} dos favoritos`
              : `Adicionar ${product.shortName} aos favoritos`
          }
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 border border-[#e5e5e5] flex items-center justify-center text-[#1e56c5] hover:bg-white transition-colors"
        >
          <Heart
            className={`w-4 h-4 ${isFavorite ? 'fill-[#1e56c5] text-[#1e56c5]' : ''}`}
          />
        </button>

        {/* Subtle video indicator in bottom-left */}
        {product.videoId && (
          <button
            type="button"
            onClick={() => onOpenProduct(product.id)}
            className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/95 border border-[#e5e5e5] text-[11px] font-medium text-[#444444] hover:text-[#1a1a1a] transition-colors"
          >
            <Play className="w-2.5 h-2.5 fill-current" />
            Vídeo
          </button>
        )}
      </div>

      {/* Product info body */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          <div className="text-[11px] text-[#666666] flex items-center gap-1.5">
            <span>{product.brand}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">+{product.soldCount} vendidos</span>
          </div>

          <h3 className="text-[14px] leading-[1.35] font-normal text-[#1a1a1a] line-clamp-2 min-h-[2.7em]">
            <button
              type="button"
              onClick={() => onOpenProduct(product.id)}
              className="text-left hover:text-[#1e56c5] transition-colors"
            >
              {product.name}
            </button>
          </h3>

          <div className="flex items-center gap-1 text-[12px] text-[#666666] tabular-nums">
            <Star className="w-3.5 h-3.5 fill-[#1e56c5] text-[#1e56c5]" />
            <span className="font-medium text-[#1a1a1a]">
              {product.rating.toFixed(1)}
            </span>
            <span>({product.reviewsCount})</span>
          </div>
        </div>

        <div className="space-y-1.5 pt-1 tabular-nums">
          <div>
            <span className="text-[12px] text-[#767676] line-through block leading-none mb-1">
              {formatBRL(product.oldPrice)}
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-[22px] sm:text-[24px] font-medium text-[#1a1a1a] leading-none tracking-tight">
                R$ {priceParts.whole}
                <sup className="text-[12px] font-medium ml-0.5">
                  {priceParts.cents}
                </sup>
              </span>
              {discount > 0 && (
                <span className="text-[13px] font-medium text-[#008744]">
                  {discount}% OFF
                </span>
              )}
            </div>
          </div>

          <p className="text-[12px] text-[#555555]">
            em{' '}
            <span className="text-[#008744] font-medium">
              {product.installments}x {formatBRL(installmentValue)} sem juros
            </span>
          </p>

          <p className="text-[12px] font-medium text-[#008744]">
            {product.freeShipping ? 'Frete grátis' : 'Envio para todo o Brasil'}
          </p>

          <button
            type="button"
            onClick={() => onAddToCart(product.id)}
            className="mt-2 w-full py-2 px-3 rounded-md bg-[#e8f0fe] hover:bg-[#d6e4fc] text-[#1e56c5] text-[13px] font-medium transition-colors"
          >
            Adicionar ao carrinho
          </button>
        </div>
      </div>
    </article>
  );
}
