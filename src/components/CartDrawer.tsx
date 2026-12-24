import { useState } from 'react';
import {
  Check,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import type { CartItem, Product } from '../types/store';
import {
  FREE_SHIPPING_THRESHOLD,
  INSTALLMENT_OPTIONS,
  STORE_COUPON,
  STORE_COUPON_PERCENT,
  STORE_WHATSAPP_DISPLAY,
  formatBRL,
  getKitDiscountRate,
} from '../data/products';
import { ProductArtwork } from './ProductArtwork';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  cart: CartItem[];
  products: Product[];
  onUpdateQty: (id: string, color: string, delta: number) => void;
  onRemoveItem: (id: string, color: string) => void;
  couponApplied: boolean;
  onApplyCoupon: (code: string) => boolean;
  onRemoveCoupon: () => void;
  selectedInstallments: number;
  onChangeInstallments: (count: number) => void;
  onOpenWhatsAppCheckout: () => void;
}

export function CartDrawer({
  open,
  onClose,
  cart,
  products,
  onUpdateQty,
  onRemoveItem,
  couponApplied,
  onApplyCoupon,
  onRemoveCoupon,
  selectedInstallments,
  onChangeInstallments,
  onOpenWhatsAppCheckout,
}: CartDrawerProps) {
  const [couponInput, setCouponInput] = useState('');

  if (!open) return null;

  const enrichedItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.id);
      if (!product) return null;
      const lineGross = product.price * item.qty;
      const kitRate = getKitDiscountRate(item.qty);
      const kitOff = lineGross * kitRate;
      return {
        ...item,
        product,
        lineGross,
        kitRate,
        kitOff,
        lineNet: lineGross - kitOff,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotalGross = enrichedItems.reduce(
    (acc, item) => acc + item.lineGross,
    0,
  );
  const kitDiscount = enrichedItems.reduce((acc, item) => acc + item.kitOff, 0);
  const afterKit = subtotalGross - kitDiscount;
  const couponDiscount = couponApplied ? afterKit * STORE_COUPON_PERCENT : 0;
  const totalCard = Math.max(0, afterKit - couponDiscount);
  const installmentValue = totalCard / selectedInstallments;
  const hasFreeByItem = enrichedItems.some(
    (i) => i.product.freeShipping || i.qty >= 3,
  );
  const freeShippingUnlocked =
    hasFreeByItem || afterKit >= FREE_SHIPPING_THRESHOLD;
  const missingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - afterKit);
  const freeProgress = freeShippingUnlocked
    ? 100
    : Math.min(100, (afterKit / FREE_SHIPPING_THRESHOLD) * 100);

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onApplyCoupon(couponInput)) {
      setCouponInput('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Sacola de compras"
    >
      <div
        className="absolute inset-0 bg-[#0F172A]/60 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <aside className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in-right">
        {/* Drawer Header */}
        <div className="px-5 py-4 bg-[#0F172A] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#F97316]" aria-hidden="true" />
            <h2 className="text-base font-extrabold">Sua sacola</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar sacola"
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div className="px-5 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
            <Truck
              className={`w-4 h-4 shrink-0 ${
                freeShippingUnlocked ? 'text-[#059669]' : 'text-[#F97316]'
              }`}
              aria-hidden="true"
            />
            {freeShippingUnlocked ? (
              <span className="text-[#059669] font-bold">
                Parabéns! Você ganhou Frete Grátis.
              </span>
            ) : (
              <span>
                Faltam{' '}
                <strong className="text-[#F97316] tabular-nums">
                  {formatBRL(missingForFree)}
                </strong>{' '}
                para Frete Grátis (ou 3 un. do mesmo item)
              </span>
            )}
          </div>
          <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                freeShippingUnlocked ? 'bg-[#10B981]' : 'bg-[#F97316]'
              }`}
              style={{ width: `${freeProgress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {enrichedItems.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#F1F5F9] text-slate-400 flex items-center justify-center">
                <ShoppingBag className="w-7 h-7" aria-hidden="true" />
              </div>
              <p className="text-sm font-bold text-[#0F172A]">
                Sua sacola está vazia
              </p>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Adicione produtos para aproveitar o cupom {STORE_COUPON} (+10%
                OFF) e dividir em até 10x sem juros pelo WhatsApp.
              </p>
            </div>
          ) : (
            enrichedItems.map((item) => (
              <div
                key={`${item.id}-${item.color}`}
                className="flex gap-3 p-3 rounded-2xl border border-[#E2E8F0] bg-white"
              >
                <div className="w-16 h-16 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-1 shrink-0 overflow-hidden">
                  <ProductArtwork
                    shape={item.product.shape}
                    imageUrl={item.product.primaryImage}
                    alt={item.product.shortName}
                    idPrefix={`cart-${item.id}`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-bold text-[#0F172A] line-clamp-2 leading-snug">
                      {item.product.name}
                    </p>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id, item.color)}
                      aria-label={`Remover ${item.product.shortName}`}
                      className="text-slate-400 hover:text-rose-600 shrink-0 p-0.5"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {item.color}
                    {item.kitRate > 0 && (
                      <span className="ml-1.5 font-bold text-[#059669]">
                        · Kit -{Math.round(item.kitRate * 100)}%
                      </span>
                    )}
                  </p>

                  <div className="mt-2 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, item.color, -1)}
                        aria-label="Diminuir quantidade"
                        className="w-7 h-7 flex items-center justify-center hover:bg-slate-200 rounded-l-lg"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-7 text-center text-xs font-bold tabular-nums">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, item.color, 1)}
                        aria-label="Aumentar quantidade"
                        className="w-7 h-7 flex items-center justify-center hover:bg-slate-200 rounded-r-lg"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="text-right tabular-nums">
                      {item.kitOff > 0 && (
                        <span className="block text-[10px] text-slate-400 line-through">
                          {formatBRL(item.lineGross)}
                        </span>
                      )}
                      <span className="text-sm font-extrabold text-[#0F172A]">
                        {formatBRL(item.lineNet)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {enrichedItems.length > 0 && (
          <div className="px-5 py-4 border-t border-[#E2E8F0] bg-[#F8FAFC] space-y-3">
            {/* Coupon */}
            {couponApplied ? (
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 text-xs">
                <span className="inline-flex items-center gap-1.5 font-bold text-[#059669]">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  Cupom {STORE_COUPON} ativo (-10%)
                </span>
                <button
                  type="button"
                  onClick={onRemoveCoupon}
                  className="text-slate-500 hover:text-rose-600 font-semibold"
                >
                  Remover
                </button>
              </div>
            ) : (
              <form onSubmit={handleCouponSubmit} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag
                    className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) =>
                      setCouponInput(e.target.value.toUpperCase())
                    }
                    placeholder={`Cupom ${STORE_COUPON}`}
                    aria-label="Código de cupom"
                    className="w-full h-9 pl-8 pr-3 rounded-lg border border-[#E2E8F0] bg-white text-xs font-bold uppercase focus:outline-none focus:ring-2 focus:ring-[#F97316]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3.5 h-9 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-bold transition-colors"
                >
                  Aplicar
                </button>
              </form>
            )}

            {/* Totals */}
            <div className="space-y-1.5 text-xs tabular-nums">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>{formatBRL(subtotalGross)}</span>
              </div>
              {kitDiscount > 0 && (
                <div className="flex justify-between text-[#059669] font-semibold">
                  <span>Desconto progressivo (Kit)</span>
                  <span>-{formatBRL(kitDiscount)}</span>
                </div>
              )}
              {couponDiscount > 0 && (
                <div className="flex justify-between text-[#059669] font-semibold">
                  <span>Cupom {STORE_COUPON} (10%)</span>
                  <span>-{formatBRL(couponDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>Frete</span>
                <span className={freeShippingUnlocked ? 'text-[#059669] font-bold' : ''}>
                  {freeShippingUnlocked ? 'Grátis' : 'A calcular'}
                </span>
              </div>
              <div className="pt-2 border-t border-[#E2E8F0] flex justify-between items-baseline">
                <span className="text-xs font-bold text-[#0F172A]">Total</span>
                <span className="text-lg font-extrabold text-[#0F172A]">
                  {formatBRL(totalCard)}
                </span>
              </div>
              <p className="text-xs font-bold text-[#059669] text-right">
                {selectedInstallments === 1
                  ? `à vista (${formatBRL(totalCard)})`
                  : `${selectedInstallments}x de ${formatBRL(installmentValue)} sem juros`}
              </p>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="cart-installments"
                className="block text-[11px] font-bold text-[#0F172A]"
              >
                Dividir em quantas vezes sem juros?
              </label>
              <select
                id="cart-installments"
                value={selectedInstallments}
                onChange={(e) => onChangeInstallments(Number(e.target.value))}
                className="w-full h-9 px-3 rounded-xl border border-[#E2E8F0] bg-white text-xs font-bold text-[#0F172A] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F97316]"
              >
                {INSTALLMENT_OPTIONS.map((n) => (
                  <option key={n} value={n}>
                    {n === 1
                      ? `1x de ${formatBRL(totalCard)} (à vista)`
                      : `${n}x de ${formatBRL(totalCard / n)} sem juros`}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={onOpenWhatsAppCheckout}
              className="w-full h-12 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-extrabold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chamar no WhatsApp {STORE_WHATSAPP_DISPLAY}</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
