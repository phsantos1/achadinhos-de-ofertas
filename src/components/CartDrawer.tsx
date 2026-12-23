import { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, Truck, Tag } from 'lucide-react';
import type { CartItem, Product, ShippingQuote } from '../types/store';
import { ProductArtwork } from './ProductArtwork';
import {
  FREE_SHIPPING_THRESHOLD,
  STORE_COUPON,
  STORE_COUPON_VALUE,
  formatBRL,
} from '../data/products';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  products: Product[];
  couponApplied: boolean;
  shippingQuote: ShippingQuote | null;
  onClose: () => void;
  onChangeQty: (id: string, color: string, delta: number) => void;
  onRemoveItem: (id: string, color: string) => void;
  onApplyCoupon: (code: string) => boolean;
  onRemoveCoupon: () => void;
  onOpenCepModal: () => void;
  onCheckoutPix: () => void;
  onCheckoutWhatsApp: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  products,
  couponApplied,
  shippingQuote,
  onClose,
  onChangeQty,
  onRemoveItem,
  onApplyCoupon,
  onRemoveCoupon,
  onOpenCepModal,
  onCheckoutPix,
  onCheckoutWhatsApp,
}: CartDrawerProps) {
  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<string | null>(null);

  if (!isOpen) return null;

  const enriched = items
    .map((item) => {
      const product = products.find((p) => p.id === item.id);
      if (!product) return null;
      const lineBase = product.price * item.qty;
      const kitDiscount = item.qty >= 2 ? lineBase * 0.12 : 0;
      return {
        ...item,
        product,
        lineBase,
        kitDiscount,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = enriched.reduce((sum, i) => sum + i.lineBase, 0);
  const kitDiscountTotal = enriched.reduce((sum, i) => sum + i.kitDiscount, 0);
  const afterKit = Math.max(0, subtotal - kitDiscountTotal);
  const couponDiscount = couponApplied && afterKit > 0 ? Math.min(STORE_COUPON_VALUE, afterKit) : 0;
  const afterCoupon = Math.max(0, afterKit - couponDiscount);
  const pixDiscount = afterCoupon * 0.05;
  const hasFreeShipping =
    afterKit >= FREE_SHIPPING_THRESHOLD ||
    enriched.some((i) => i.qty >= 3 || i.product.freeShipping);
  const shippingCost =
    shippingQuote && !hasFreeShipping ? shippingQuote.price : 0;
  const totalPix = Math.max(0, afterCoupon - pixDiscount + shippingCost);
  const missingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - afterKit);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = onApplyCoupon(couponInput);
    if (ok) {
      setCouponFeedback(`Cupom ${STORE_COUPON} aplicado (-${formatBRL(STORE_COUPON_VALUE)}).`);
      setCouponInput('');
    } else {
      setCouponFeedback(`Cupom inválido. Tente ${STORE_COUPON}.`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        aria-label="Carrinho de compras"
        className="relative z-10 w-full max-w-[440px] h-full bg-white shadow-2xl flex flex-col animate-slide-in-right"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#e5e5e5] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#1a1a1a]" />
            <h2 className="text-[17px] font-semibold text-[#1a1a1a]">
              Carrinho ({items.reduce((s, i) => s + i.qty, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar carrinho"
            className="w-8 h-8 rounded-md flex items-center justify-center text-[#555555] hover:bg-[#f2f2f2] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping progress bar */}
        {enriched.length > 0 && (
          <div className="px-5 py-2.5 bg-[#f7f7f7] border-b border-[#e5e5e5] space-y-1.5">
            <div className="flex items-center gap-2 text-[12px]">
              <Truck className="w-4 h-4 text-[#008744] shrink-0" />
              {hasFreeShipping ? (
                <span className="text-[#008744] font-medium">
                  Seu pedido tem frete grátis.
                </span>
              ) : (
                <span className="text-[#333333] tabular-nums">
                  Faltam <strong>{formatBRL(missingForFree)}</strong> para frete grátis.
                </span>
              )}
            </div>
            <div className="h-1.5 w-full bg-[#e0e0e0] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#008744] rounded-full transition-all"
                style={{
                  width: `${
                    hasFreeShipping
                      ? 100
                      : Math.min(100, (afterKit / FREE_SHIPPING_THRESHOLD) * 100)
                  }%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Items list */}
        <div className="flex-1 overflow-y-auto px-5 py-4 divide-y divide-[#efefef]">
          {enriched.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-12">
              <ShoppingBag className="w-10 h-10 text-[#cccccc]" />
              <div className="space-y-1">
                <p className="text-[15px] font-medium text-[#1a1a1a]">
                  Seu carrinho está vazio
                </p>
                <p className="text-[13px] text-[#666666]">
                  Adicione produtos para ver descontos de kit e Pix.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-5 py-2 rounded-md bg-[#1e56c5] hover:bg-[#17449f] text-white text-[13px] font-medium"
              >
                Explorar ofertas
              </button>
            </div>
          ) : (
            enriched.map((item) => (
              <div
                key={`${item.id}-${item.color}`}
                className="py-4 first:pt-0 last:pb-0 flex gap-3.5"
              >
                <div
                  className={`w-20 h-20 rounded-md border border-[#e5e5e5] p-1 shrink-0 flex items-center justify-center ${
                    item.product.primaryImage ? 'bg-white' : 'bg-[#fafafa]'
                  }`}
                >
                  <ProductArtwork
                    shape={item.product.shape}
                    angleIndex={0}
                    imageUrl={item.product.primaryImage}
                    alt={item.product.name}
                    idPrefix={`cart-${item.id}`}
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-[#1a1a1a] leading-snug line-clamp-2">
                        {item.product.shortName}
                      </p>
                      <p className="text-[12px] text-[#666666]">
                        {item.color}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id, item.color)}
                      aria-label={`Remover ${item.product.shortName}`}
                      className="text-[#888888] hover:text-[#dc2626] p-1 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center border border-[#d4d4d4] rounded-md bg-white">
                      <button
                        type="button"
                        onClick={() => onChangeQty(item.id, item.color, -1)}
                        aria-label="Diminuir quantidade"
                        className="w-7 h-7 flex items-center justify-center text-[#1e56c5] hover:bg-[#f5f5f5]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-7 text-center text-[13px] font-medium text-[#1a1a1a] tabular-nums">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onChangeQty(item.id, item.color, 1)}
                        aria-label="Aumentar quantidade"
                        className="w-7 h-7 flex items-center justify-center text-[#1e56c5] hover:bg-[#f5f5f5]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right tabular-nums">
                      {item.kitDiscount > 0 && (
                        <span className="text-[11px] text-[#008744] block leading-none mb-0.5">
                          Kit -12% aplicado
                        </span>
                      )}
                      <span className="text-[15px] font-medium text-[#1a1a1a]">
                        {formatBRL(item.lineBase - item.kitDiscount)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer summary */}
        {enriched.length > 0 && (
          <div className="p-5 border-t border-[#e5e5e5] bg-[#fafafa] space-y-4">
            {/* Coupon form */}
            <div className="space-y-1.5">
              {couponApplied ? (
                <div className="flex items-center justify-between px-3 py-2 rounded-md bg-[#e6f4ec] border border-[#b7e1c7] text-[12px]">
                  <span className="inline-flex items-center gap-1.5 text-[#008744] font-medium">
                    <Tag className="w-3.5 h-3.5" />
                    Cupom {STORE_COUPON} ativo (-{formatBRL(STORE_COUPON_VALUE)})
                  </span>
                  <button
                    type="button"
                    onClick={onRemoveCoupon}
                    className="text-[#555555] hover:text-[#1a1a1a] underline"
                  >
                    Remover
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder={`Cupom (ex: ${STORE_COUPON})`}
                    className="flex-1 h-9 px-3 rounded-md border border-[#cccccc] bg-white text-[13px] uppercase placeholder:normal-case focus:outline-none focus:border-[#1e56c5]"
                  />
                  <button
                    type="submit"
                    className="h-9 px-4 rounded-md border border-[#1e56c5] text-[#1e56c5] hover:bg-[#e8f0fe] text-[13px] font-medium transition-colors"
                  >
                    Aplicar
                  </button>
                </form>
              )}
              {couponFeedback && !couponApplied && (
                <p className="text-[12px] text-[#dc2626]">{couponFeedback}</p>
              )}
            </div>

            {/* Totals */}
            <div className="space-y-1.5 text-[13px] tabular-nums">
              <div className="flex justify-between text-[#555555]">
                <span>Produtos</span>
                <span>{formatBRL(subtotal)}</span>
              </div>
              {kitDiscountTotal > 0 && (
                <div className="flex justify-between text-[#008744]">
                  <span>Desconto kit (2+ un.)</span>
                  <span>- {formatBRL(kitDiscountTotal)}</span>
                </div>
              )}
              {couponDiscount > 0 && (
                <div className="flex justify-between text-[#008744]">
                  <span>Cupom {STORE_COUPON}</span>
                  <span>- {formatBRL(couponDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#008744]">
                <span>Desconto Pix (5%)</span>
                <span>- {formatBRL(pixDiscount)}</span>
              </div>
              <div className="flex justify-between text-[#555555]">
                <button
                  type="button"
                  onClick={onOpenCepModal}
                  className="text-[#1e56c5] hover:underline text-left"
                >
                  {shippingQuote ? `Frete (${shippingQuote.cep})` : 'Calcular frete'}
                </button>
                <span className={hasFreeShipping ? 'text-[#008744] font-medium' : ''}>
                  {hasFreeShipping
                    ? 'Grátis'
                    : shippingQuote
                    ? formatBRL(shippingQuote.price)
                    : 'A calcular'}
                </span>
              </div>
              <div className="flex justify-between pt-2.5 border-t border-[#e5e5e5] text-[17px] font-semibold text-[#1a1a1a]">
                <span>Total no Pix</span>
                <span>{formatBRL(totalPix)}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onCheckoutPix}
                className="py-2.5 px-4 rounded-md bg-[#1e56c5] hover:bg-[#17449f] text-white text-[14px] font-medium transition-colors"
              >
                Pagar no Pix
              </button>
              <button
                type="button"
                onClick={onCheckoutWhatsApp}
                className="py-2.5 px-4 rounded-md bg-[#008744] hover:bg-[#006f37] text-white text-[14px] font-medium transition-colors"
              >
                Pedir no WhatsApp
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
