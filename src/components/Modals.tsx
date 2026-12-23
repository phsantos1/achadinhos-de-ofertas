import { useState } from 'react';
import { X, CheckCircle2, Copy, ExternalLink, Heart, MapPin } from 'lucide-react';
import type { CartItem, Product, ShippingQuote } from '../types/store';
import { ProductArtwork } from './ProductArtwork';
import {
  formatBRL,
  formatCep,
  estimateShippingByCep,
} from '../data/products';

interface CepModalProps {
  isOpen: boolean;
  currentQuote: ShippingQuote | null;
  subtotal: number;
  onClose: () => void;
  onSaveCep: (quote: ShippingQuote) => void;
}

export function CepModal({
  isOpen,
  currentQuote,
  subtotal,
  onClose,
  onSaveCep,
}: CepModalProps) {
  const [cep, setCep] = useState(currentQuote?.cep ?? '');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const quote = estimateShippingByCep(cep, subtotal);
    if (!quote) {
      setError('Digite um CEP válido com 8 números.');
      return;
    }
    setError(null);
    onSaveCep(quote);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-md bg-white rounded-lg shadow-xl p-6 space-y-4 animate-fade-slide-up">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#1e56c5]" />
            <h2 className="text-[18px] font-semibold text-[#1a1a1a]">
              Informe seu CEP
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="p-1 text-[#666666] hover:text-[#1a1a1a]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-[13px] text-[#555555]">
          Veja prazos e condições de frete para sua região.
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex gap-2">
            <input
              type="text"
              inputMode="numeric"
              value={cep}
              onChange={(e) => {
                setCep(formatCep(e.target.value));
                if (error) setError(null);
              }}
              placeholder="Ex: 01310-100"
              className="flex-1 h-10 px-3.5 rounded-md border border-[#cccccc] text-[14px] tabular-nums focus:outline-none focus:border-[#1e56c5] focus:ring-1 focus:ring-[#1e56c5]"
            />
            <button
              type="submit"
              className="h-10 px-5 rounded-md bg-[#1e56c5] hover:bg-[#17449f] text-white text-[14px] font-medium whitespace-nowrap"
            >
              Calcular
            </button>
          </div>
          {error && <p className="text-[12px] text-[#dc2626]">{error}</p>}
        </form>

        {currentQuote && (
          <div className="p-3 rounded-md bg-[#f7f7f7] border border-[#e5e5e5] text-[13px] space-y-0.5">
            <p className="font-medium text-[#1a1a1a] tabular-nums">
              {currentQuote.cep} · {currentQuote.regionLabel}
            </p>
            <p className="text-[#555555]">
              Prazo estimado: {currentQuote.daysMin} a {currentQuote.daysMax} dias úteis.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

interface FavoritesDrawerProps {
  isOpen: boolean;
  products: Product[];
  favoriteIds: string[];
  onClose: () => void;
  onOpenProduct: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (id: string) => void;
}

export function FavoritesDrawer({
  isOpen,
  products,
  favoriteIds,
  onClose,
  onOpenProduct,
  onToggleFavorite,
  onAddToCart,
}: FavoritesDrawerProps) {
  if (!isOpen) return null;
  const favProducts = products.filter((p) => favoriteIds.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />
      <aside
        aria-label="Produtos favoritos"
        className="relative z-10 w-full max-w-[400px] h-full bg-white shadow-2xl flex flex-col animate-slide-in-right"
      >
        <div className="px-5 py-4 border-b border-[#e5e5e5] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#1e56c5]" />
            <h2 className="text-[17px] font-semibold text-[#1a1a1a]">
              Favoritos ({favProducts.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar favoritos"
            className="w-8 h-8 rounded-md flex items-center justify-center text-[#555555] hover:bg-[#f2f2f2]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 divide-y divide-[#efefef]">
          {favProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-2 py-12">
              <Heart className="w-9 h-9 text-[#cccccc]" />
              <p className="text-[15px] font-medium text-[#1a1a1a]">
                Nenhum produto salvo ainda
              </p>
              <p className="text-[13px] text-[#666666]">
                Clique no coração nos produtos para salvá-los aqui.
              </p>
            </div>
          ) : (
            favProducts.map((p) => (
              <div key={p.id} className="py-3.5 first:pt-0 flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenProduct(p.id);
                  }}
                  className={`w-16 h-16 rounded-md border border-[#e5e5e5] p-1 shrink-0 ${
                    p.primaryImage ? 'bg-white' : 'bg-[#fafafa]'
                  }`}
                >
                  <ProductArtwork
                    shape={p.shape}
                    angleIndex={0}
                    imageUrl={p.primaryImage}
                    alt={p.name}
                    idPrefix={`fav-${p.id}`}
                  />
                </button>
                <div className="flex-1 min-w-0 space-y-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenProduct(p.id);
                    }}
                    className="text-[13px] font-medium text-[#1a1a1a] hover:text-[#1e56c5] line-clamp-2 text-left"
                  >
                    {p.name}
                  </button>
                  <p className="text-[15px] font-semibold text-[#1a1a1a] tabular-nums">
                    {formatBRL(p.price)}
                  </p>
                  <div className="flex items-center gap-3 text-[12px]">
                    <button
                      type="button"
                      onClick={() => onAddToCart(p.id)}
                      className="text-[#1e56c5] hover:underline font-medium"
                    >
                      Adicionar ao carrinho
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(p.id)}
                      className="text-[#666666] hover:text-[#dc2626]"
                    >
                      Remover
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}

interface PixModalProps {
  isOpen: boolean;
  total: number;
  orderCode: string;
  onClose: () => void;
  onCopy: (text: string, msg: string) => void;
  onConfirmOrder: () => void;
}

export function PixModal({
  isOpen,
  total,
  orderCode,
  onClose,
  onCopy,
  onConfirmOrder,
}: PixModalProps) {
  const [confirmed, setConfirmed] = useState(false);

  if (!isOpen) return null;

  const pixPayload = `00020126360014br.gov.bcb.pix0114ACHADINHOSOFERTA520400005303986540${total
    .toFixed(2)
    .replace('.', '')}5802BR5920ACHADINHOS EM OFERTA6009SAO PAULO62070503${orderCode}6304ABCD`;

  const handleClose = () => {
    setConfirmed(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/55"
        onClick={handleClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-sm bg-white rounded-lg shadow-2xl p-6 space-y-4 animate-fade-slide-up">
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-semibold text-[#1a1a1a]">
            {confirmed ? 'Pedido registrado' : 'Pagamento via Pix'}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Fechar"
            className="p-1 text-[#666666] hover:text-[#1a1a1a]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmed ? (
          <div className="text-center space-y-3 py-3">
            <CheckCircle2 className="w-12 h-12 text-[#008744] mx-auto" />
            <p className="text-[16px] font-semibold text-[#1a1a1a] tabular-nums">
              Pedido #{orderCode} recebido
            </p>
            <p className="text-[13px] text-[#555555] leading-relaxed">
              Assim que a confirmação bancária for concluída, seu pedido de{' '}
              <strong>{formatBRL(total)}</strong> será preparado para envio com
              código de rastreio.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-2 w-full py-2.5 rounded-md bg-[#1e56c5] hover:bg-[#17449f] text-white text-[14px] font-medium"
            >
              Continuar na loja
            </button>
          </div>
        ) : (
          <>
            <p className="text-[13px] text-[#555555] text-center tabular-nums">
              Pedido #{orderCode} · Total com 5% OFF:{' '}
              <strong className="text-[#1a1a1a]">{formatBRL(total)}</strong>
            </p>

            {/* Clean QR code SVG */}
            <div className="w-44 h-44 mx-auto bg-white border border-[#e5e5e5] rounded-md p-3">
              <svg viewBox="0 0 100 100" className="w-full h-full" aria-label="QR Code Pix">
                <rect x="4" y="4" width="28" height="28" fill="#1a1a1a" rx="2" />
                <rect x="9" y="9" width="18" height="18" fill="#fff" rx="1" />
                <rect x="13" y="13" width="10" height="10" fill="#1a1a1a" />
                <rect x="68" y="4" width="28" height="28" fill="#1a1a1a" rx="2" />
                <rect x="73" y="9" width="18" height="18" fill="#fff" rx="1" />
                <rect x="77" y="13" width="10" height="10" fill="#1a1a1a" />
                <rect x="4" y="68" width="28" height="28" fill="#1a1a1a" rx="2" />
                <rect x="9" y="73" width="18" height="18" fill="#fff" rx="1" />
                <rect x="13" y="77" width="10" height="10" fill="#1a1a1a" />
                <rect x="40" y="6" width="8" height="8" fill="#1a1a1a" />
                <rect x="52" y="6" width="8" height="8" fill="#1a1a1a" />
                <rect x="40" y="20" width="20" height="8" fill="#1a1a1a" />
                <rect x="8" y="40" width="18" height="8" fill="#1a1a1a" />
                <rect x="36" y="40" width="28" height="18" fill="#1a1a1a" rx="1" />
                <rect x="44" y="45" width="12" height="8" fill="#fff" />
                <rect x="72" y="40" width="20" height="8" fill="#1a1a1a" />
                <rect x="40" y="66" width="14" height="14" fill="#1a1a1a" />
                <rect x="62" y="68" width="26" height="8" fill="#1a1a1a" />
                <rect x="68" y="84" width="20" height="10" fill="#1a1a1a" />
              </svg>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => onCopy(pixPayload, 'Código Pix copiado!')}
                className="w-full py-2.5 px-4 rounded-md bg-[#1e56c5] hover:bg-[#17449f] text-white text-[14px] font-medium inline-flex items-center justify-center gap-2"
              >
                <Copy className="w-4 h-4" />
                Copiar código Pix
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmed(true);
                  onConfirmOrder();
                }}
                className="w-full py-2.5 px-4 rounded-md bg-[#e8f0fe] hover:bg-[#d6e4fc] text-[#1e56c5] text-[14px] font-medium"
              >
                Já realizei o pagamento
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

interface WhatsAppModalProps {
  isOpen: boolean;
  items: CartItem[];
  products: Product[];
  total: number;
  onClose: () => void;
  onCopy: (text: string, msg: string) => void;
}

export function WhatsAppModal({
  isOpen,
  items,
  products,
  total,
  onClose,
  onCopy,
}: WhatsAppModalProps) {
  if (!isOpen) return null;

  const lines = items
    .map((item) => {
      const p = products.find((x) => x.id === item.id);
      if (!p) return null;
      return `• ${item.qty}x ${p.shortName} (${item.color}) — ${formatBRL(
        p.price * item.qty,
      )}`;
    })
    .filter(Boolean)
    .join('\n');

  const message = `Olá! Gostaria de finalizar meu pedido na Achadinhos em Oferta:\n${lines}\n\nTotal no Pix: ${formatBRL(
    total,
  )}`;
  const waHref = `https://wa.me/5511999999999?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/55" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-md bg-white rounded-lg shadow-2xl p-6 space-y-4 animate-fade-slide-up">
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-semibold text-[#1a1a1a]">
            Finalizar pelo WhatsApp
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="p-1 text-[#666666] hover:text-[#1a1a1a]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <pre className="whitespace-pre-wrap font-sans text-[13px] text-[#333333] bg-[#f7f7f7] border border-[#e5e5e5] rounded-md p-3.5 leading-relaxed">
          {message}
        </pre>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onCopy(message, 'Resumo do pedido copiado!')}
            className="py-2.5 px-4 rounded-md border border-[#cccccc] text-[#1a1a1a] hover:bg-[#f5f5f5] text-[14px] font-medium inline-flex items-center justify-center gap-2"
          >
            <Copy className="w-4 h-4" />
            Copiar mensagem
          </button>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 px-4 rounded-md bg-[#008744] hover:bg-[#006f37] text-white text-[14px] font-medium inline-flex items-center justify-center gap-2"
          >
            Abrir WhatsApp
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
