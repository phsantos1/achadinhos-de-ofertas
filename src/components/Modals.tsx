import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Heart,
  MapPin,
  MessageCircle,
  Trash2,
  X,
} from 'lucide-react';
import type { Product } from '../types/store';
import {
  STORE_WHATSAPP_DISPLAY,
  estimateShippingByCep,
  formatBRL,
  formatCep,
} from '../data/products';
import { ProductArtwork } from './ProductArtwork';

interface CepModalProps {
  open: boolean;
  onClose: () => void;
  savedCep: string;
  onSaveCep: (cep: string) => void;
}

export function CepModal({ open, onClose, savedCep, onSaveCep }: CepModalProps) {
  const [input, setInput] = useState(savedCep);

  useEffect(() => {
    setInput(savedCep);
  }, [savedCep, open]);

  if (!open) return null;

  const quote = estimateShippingByCep(input, 0, false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = input.replace(/\D/g, '');
    if (digits.length === 8) {
      onSaveCep(formatCep(digits));
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Calcular frete por CEP"
    >
      <div
        className="absolute inset-0 bg-[#0F172A]/60 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-[#E2E8F0] overflow-hidden animate-fade-slide-up">
        <div className="px-5 py-4 bg-[#0F172A] text-white flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-bold text-sm">
            <MapPin className="w-4 h-4 text-[#F97316]" aria-hidden="true" />
            Informe seu CEP
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar modal de CEP"
            className="p-1 rounded-lg hover:bg-white/10"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <p className="text-xs sm:text-sm text-slate-600">
            Consulte a estimativa de prazo para envio com rastreio em 24h úteis.
            Compras acima de <strong>R$ 149,00</strong> têm Frete Grátis.
          </p>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(formatCep(e.target.value))}
            placeholder="00000-000"
            className="w-full h-11 px-4 rounded-xl border border-[#E2E8F0] text-sm font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F97316]"
          />
          {quote && (
            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-slate-700">
              <strong>{quote.regionLabel}</strong>: prazo estimado de{' '}
              <strong className="tabular-nums">
                {quote.daysMin} a {quote.daysMax} dias úteis
              </strong>{' '}
              · frete base{' '}
              <strong className="text-[#059669] tabular-nums">
                {formatBRL(quote.price)}
              </strong>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#E2E8F0] text-xs font-bold text-slate-600 hover:bg-slate-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={input.replace(/\D/g, '').length !== 8}
              className="px-5 py-2 rounded-xl bg-[#F97316] hover:bg-[#EA580C] disabled:opacity-50 text-white text-xs font-bold"
            >
              Salvar CEP
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface FavoritesDrawerProps {
  open: boolean;
  onClose: () => void;
  favorites: string[];
  products: Product[];
  onToggleFavorite: (id: string) => void;
  onSelectProduct: (id: string) => void;
}

export function FavoritesDrawer({
  open,
  onClose,
  favorites,
  products,
  onToggleFavorite,
  onSelectProduct,
}: FavoritesDrawerProps) {
  if (!open) return null;

  const savedProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Produtos favoritos"
    >
      <div
        className="absolute inset-0 bg-[#0F172A]/60 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <aside className="relative w-full max-w-sm bg-white h-full shadow-2xl flex flex-col animate-slide-in-right">
        <div className="px-5 py-4 bg-[#0F172A] text-white flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-extrabold text-sm">
            <Heart
              className="w-4 h-4 text-rose-400 fill-rose-400"
              aria-hidden="true"
            />
            Seus favoritos ({savedProducts.length})
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar favoritos"
            className="p-1.5 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {savedProducts.length === 0 ? (
            <p className="text-center text-sm text-slate-500 py-14">
              Nenhum produto favoritado ainda.
            </p>
          ) : (
            savedProducts.map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-3 p-3 rounded-2xl border border-[#E2E8F0]"
              >
                <div className="w-14 h-14 rounded-xl bg-[#F8FAFC] p-1 shrink-0 overflow-hidden">
                  <ProductArtwork
                    shape={p.shape}
                    imageUrl={p.primaryImage}
                    alt={p.shortName}
                    idPrefix={`fav-${p.id}`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProduct(p.id);
                      onClose();
                    }}
                    className="text-xs font-bold text-[#0F172A] hover:text-[#F97316] text-left line-clamp-2"
                  >
                    {p.name}
                  </button>
                  <p className="text-xs font-extrabold text-[#0F172A] tabular-nums mt-0.5">
                    {formatBRL(p.price)}
                  </p>
                  <p className="text-[11px] font-semibold text-[#059669] tabular-nums">
                    até {p.installments}x de{' '}
                    {formatBRL(p.price / p.installments)} sem juros
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleFavorite(p.id)}
                  aria-label="Remover favorito"
                  className="text-slate-400 hover:text-rose-600 p-1"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}

interface WhatsAppModalProps {
  open: boolean;
  onClose: () => void;
  phoneNumber: string;
  message: string;
  onCopySuccess: () => void;
}

export function WhatsAppModal({
  open,
  onClose,
  phoneNumber,
  message,
  onCopySuccess,
}: WhatsAppModalProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const cleanPhone = phoneNumber.replace(/\D/g, '') || '5511926745301';
  const waHref = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;

  const handleCopy = () => {
    const textarea = document.createElement('textarea');
    textarea.value = message;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    try {
      document.execCommand('copy');
      setCopied(true);
      onCopySuccess();
      window.setTimeout(() => setCopied(false), 2500);
    } finally {
      document.body.removeChild(textarea);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Finalizar pelo WhatsApp"
    >
      <div
        className="absolute inset-0 bg-[#0F172A]/65 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-[#E2E8F0] overflow-hidden animate-fade-slide-up">
        <div className="px-5 py-4 bg-[#0F172A] text-white flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-extrabold text-sm">
            <MessageCircle
              className="w-4 h-4 text-[#10B981]"
              aria-hidden="true"
            />
            Enviar pedido no WhatsApp
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar modal WhatsApp"
            className="p-1 rounded-lg hover:bg-white/10"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-xs text-slate-600">
            Confira seu resumo com a opção de parcelamento escolhida e envie
            direto para o nosso WhatsApp{' '}
            <strong className="text-[#0F172A] tabular-nums">
              {STORE_WHATSAPP_DISPLAY}
            </strong>
            :
          </p>
          <textarea
            readOnly
            rows={7}
            value={message}
            className="w-full p-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs text-slate-700 leading-relaxed focus:outline-none"
          />
          <div className="flex flex-col gap-2">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Abrir WhatsApp {STORE_WHATSAPP_DISPLAY}</span>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="w-full h-10 rounded-xl border border-[#E2E8F0] hover:bg-slate-50 text-[#0F172A] text-xs font-bold flex items-center justify-center gap-1.5"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                  <span>Mensagem copiada!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copiar mensagem</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
