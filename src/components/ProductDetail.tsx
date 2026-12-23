import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Play,
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  ExternalLink,
  CheckCircle2,
  MapPin,
  CreditCard,
} from 'lucide-react';
import type {
  Product,
  ProductQuestion,
  Review,
  ShippingQuote,
} from '../types/store';
import { ProductArtwork } from './ProductArtwork';
import {
  calcDiscountPercent,
  formatBRL,
  splitPriceParts,
} from '../data/products';

interface ProductDetailProps {
  product: Product;
  relatedProducts: Product[];
  isFavorite: boolean;
  shippingQuote: ShippingQuote | null;
  extraQuestions: ProductQuestion[];
  extraReviews: Review[];
  onGoHome: () => void;
  onOpenProduct: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (id: string, qty: number, color: string) => void;
  onBuyNow: (id: string, qty: number, color: string) => void;
  onOpenCepModal: () => void;
  onAskQuestion: (productId: string, text: string) => void;
  onSubmitReview: (
    productId: string,
    review: { author: string; city: string; rating: number; text: string },
  ) => void;
}

export function ProductDetail({
  product,
  relatedProducts,
  isFavorite,
  shippingQuote,
  extraQuestions,
  extraReviews,
  onGoHome,
  onOpenProduct,
  onToggleFavorite,
  onAddToCart,
  onBuyNow,
  onOpenCepModal,
  onAskQuestion,
  onSubmitReview,
}: ProductDetailProps) {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product.colorOptions[0] ?? 'Padrão',
  );
  const [selectedQty, setSelectedQty] = useState(1);
  const [showInstallments, setShowInstallments] = useState(false);

  // Q&A form
  const [questionText, setQuestionText] = useState('');

  // Review form
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [revAuthor, setRevAuthor] = useState('');
  const [revCity, setRevCity] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');

  const slide = product.gallery[galleryIdx] ?? product.gallery[0];
  const discount = calcDiscountPercent(product.oldPrice, product.price);
  const priceParts = splitPriceParts(product.price);
  const oldParts = splitPriceParts(product.oldPrice);
  const pixUnitPrice = product.price * 0.95;

  const allQuestions = [...extraQuestions, ...product.questions];
  const allReviews = [...extraReviews, ...product.reviews];

  const bundleDiscount = selectedQty >= 2 ? 0.12 : 0;
  const bundleTotal = product.price * selectedQty * (1 - bundleDiscount);
  const bundleFreeShipping = selectedQty >= 3 || product.freeShipping;

  const handleQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = questionText.trim();
    if (!trimmed) return;
    onAskQuestion(product.id, trimmed);
    setQuestionText('');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revAuthor.trim() || !revText.trim()) return;
    onSubmitReview(product.id, {
      author: revAuthor.trim(),
      city: revCity.trim() || 'Brasil',
      rating: revRating,
      text: revText.trim(),
    });
    setRevAuthor('');
    setRevCity('');
    setRevRating(5);
    setRevText('');
    setShowReviewForm(false);
  };

  const deliveryLabel = shippingQuote
    ? `Chega em ${shippingQuote.daysMin} a ${shippingQuote.daysMax} dias úteis em ${shippingQuote.cityHint}`
    : 'Envio para todo o Brasil com código de rastreio';

  return (
    <div className="space-y-4 sm:space-y-5 animate-fade-slide-up">
      {/* Breadcrumb bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#555555]">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={onGoHome}
            className="hover:text-[#1e56c5] hover:underline font-medium"
          >
            Voltar à lista
          </button>
          <span aria-hidden="true" className="text-[#999999]">|</span>
          <span>{product.categoryLabel}</span>
          <span aria-hidden="true" className="text-[#999999]">›</span>
          <span className="text-[#1a1a1a]">{product.brand}</span>
        </div>
        <span className="text-[12px] text-[#767676] tabular-nums">
          Código: {product.sku}
        </span>
      </div>

      {/* Main 3-column Mercado Livre sheet */}
      <div className="bg-white border border-[#e5e5e5] rounded-lg p-4 sm:p-6 lg:p-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
          {/* LEFT: Vertical thumbnails + Main stage */}
          <div className="lg:col-span-5">
            <div className="flex flex-col-reverse sm:flex-row gap-3">
              {/* Thumbnail strip */}
              <div className="flex sm:flex-col gap-2 overflow-x-auto sm:overflow-y-auto sm:max-h-[420px] no-scrollbar sm:w-[60px] shrink-0">
                {product.gallery.map((g, idx) => {
                  const active = idx === galleryIdx;
                  return (
                    <button
                      key={`${product.id}-thumb-${idx}`}
                      type="button"
                      onClick={() => setGalleryIdx(idx)}
                      aria-label={g.title}
                      className={`relative w-14 h-14 rounded-md border bg-white shrink-0 overflow-hidden transition-colors ${
                        g.imageUrl ? 'p-0.5' : 'p-1 bg-[#fafafa]'
                      } ${
                        active
                          ? 'border-[#1e56c5] ring-1 ring-[#1e56c5]'
                          : 'border-[#e5e5e5] hover:border-[#9ca3af]'
                      }`}
                    >
                      <ProductArtwork
                        shape={product.shape}
                        angleIndex={g.angleIndex}
                        imageUrl={g.imageUrl}
                        alt={g.title}
                        idPrefix={`thumb-${product.id}-${idx}`}
                      />
                      {g.type === 'video' && (
                        <span className="absolute inset-0 bg-black/45 rounded-[5px] flex items-center justify-center">
                          <Play className="w-4 h-4 text-white fill-white" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Main square stage */}
              <div
                className={`relative flex-1 aspect-square border border-[#f0f0f0] rounded-md overflow-hidden flex items-center justify-center ${
                  slide.imageUrl && slide.type !== 'video'
                    ? 'bg-white'
                    : 'bg-[#fafafa]'
                }`}
              >
                {slide.type === 'video' && slide.videoId ? (
                  <div className="w-full h-full flex flex-col bg-black">
                    <iframe
                      className="w-full flex-1"
                      src={`https://www.youtube.com/embed/${slide.videoId}?rel=0`}
                      title={product.videoTitle}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                    <a
                      href={`https://www.youtube.com/watch?v=${slide.videoId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3 bg-[#1f2937] text-white text-[12px] hover:underline flex items-center justify-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Abrir vídeo no YouTube
                    </a>
                  </div>
                ) : slide.imageUrl ? (
                  <div className="w-full h-full p-2 flex items-center justify-center">
                    <ProductArtwork
                      shape={product.shape}
                      angleIndex={slide.angleIndex}
                      imageUrl={slide.imageUrl}
                      alt={`${product.name} — ${slide.title}`}
                      idPrefix={`stage-${product.id}-${galleryIdx}`}
                    />
                  </div>
                ) : (
                  <div className="w-4/5 h-4/5 p-2 flex items-center justify-center">
                    <ProductArtwork
                      shape={product.shape}
                      angleIndex={slide.angleIndex}
                      idPrefix={`stage-${product.id}-${galleryIdx}`}
                    />
                  </div>
                )}

                <button
                  type="button"
                  onClick={() =>
                    setGalleryIdx(
                      (i) => (i - 1 + product.gallery.length) % product.gallery.length,
                    )
                  }
                  aria-label="Foto anterior"
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/95 border border-[#e0e0e0] flex items-center justify-center text-[#1e56c5] hover:bg-white shadow-sm"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setGalleryIdx((i) => (i + 1) % product.gallery.length)
                  }
                  aria-label="Próxima foto"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/95 border border-[#e0e0e0] flex items-center justify-center text-[#1e56c5] hover:bg-white shadow-sm"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-2 text-[12px] text-[#666666]">
              <span>
                <strong className="font-medium text-[#1a1a1a]">{slide.title}</strong>
                {' · '}
                {slide.caption}
              </span>
              <span className="tabular-nums shrink-0">
                {galleryIdx + 1}/{product.gallery.length}
              </span>
            </div>
          </div>

          {/* CENTER: Title, rating, price, variant & highlights */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center justify-between gap-2 text-[13px] text-[#666666]">
              <span className="tabular-nums">
                Novo <span aria-hidden="true">|</span> +{product.soldCount} vendidos
              </span>
              <button
                type="button"
                onClick={() => onToggleFavorite(product.id)}
                aria-label={isFavorite ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
                className="text-[#1e56c5] hover:opacity-80 transition-opacity"
              >
                <Heart
                  className={`w-5 h-5 ${isFavorite ? 'fill-[#1e56c5]' : ''}`}
                />
              </button>
            </div>

            <h1 className="text-[20px] sm:text-[22px] font-semibold leading-[1.3] text-[#1a1a1a]">
              {product.name}
            </h1>

            <div className="flex items-center gap-1.5 text-[13px] tabular-nums">
              <span className="font-medium text-[#1a1a1a]">
                {product.rating.toFixed(1)}
              </span>
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    className={`w-3.5 h-3.5 ${
                      n <= Math.round(product.rating)
                        ? 'fill-[#1e56c5] text-[#1e56c5]'
                        : 'text-[#d4d4d4]'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[#666666]">
                ({product.reviewsCount + extraReviews.length})
              </span>
            </div>

            {/* Pricing block */}
            <div className="pt-2 space-y-1 tabular-nums">
              <span className="text-[14px] text-[#767676] line-through block leading-none">
                R$ {oldParts.whole},{oldParts.cents}
              </span>
              <div className="flex items-baseline gap-2.5">
                <span className="text-[34px] font-normal text-[#1a1a1a] leading-none tracking-tight">
                  R$ {priceParts.whole}
                  <sup className="text-[16px] font-normal ml-0.5">
                    {priceParts.cents}
                  </sup>
                </span>
                {discount > 0 && (
                  <span className="text-[16px] font-medium text-[#008744]">
                    {discount}% OFF
                  </span>
                )}
              </div>
              <p className="text-[14px] text-[#1a1a1a]">
                em{' '}
                <span className="text-[#008744]">
                  {product.installments}x {formatBRL(product.price / product.installments)} sem juros
                </span>
              </p>
              <p className="text-[13px] text-[#008744] font-medium">
                {formatBRL(pixUnitPrice)} no Pix (5% de desconto)
              </p>
              <button
                type="button"
                onClick={() => setShowInstallments((v) => !v)}
                className="text-[13px] text-[#1e56c5] hover:underline font-medium inline-flex items-center gap-1 pt-0.5"
              >
                <CreditCard className="w-3.5 h-3.5" />
                {showInstallments
                  ? 'Ocultar parcelas'
                  : 'Ver os meios de pagamento'}
              </button>

              {showInstallments && (
                <div className="mt-2 p-3 rounded-md bg-[#f8f9fa] border border-[#e5e5e5] space-y-1.5 text-[12px] text-[#333333]">
                  <p className="font-semibold text-[#1a1a1a]">
                    Parcelamento no cartão
                  </p>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1 tabular-nums">
                    {[1, 2, 3, 4, 6, 10, 12].map((n) => {
                      const noInterest = n <= product.installments;
                      const val = noInterest
                        ? product.price / n
                        : (product.price * (1 + 0.019 * n)) / n;
                      return (
                        <div key={n} className="flex justify-between">
                          <span>{n}x {formatBRL(val)}</span>
                          <span className={noInterest ? 'text-[#008744]' : 'text-[#767676]'}>
                            {noInterest ? 's/ juros' : ''}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Color / variant selector */}
            {product.colorOptions.length > 0 && (
              <div className="pt-2 space-y-2">
                <p className="text-[13px] text-[#555555]">
                  Cor:{' '}
                  <strong className="font-medium text-[#1a1a1a]">
                    {selectedColor}
                  </strong>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colorOptions.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setSelectedColor(c)}
                      className={`px-3.5 py-1.5 rounded-md text-[13px] border transition-colors ${
                        selectedColor === c
                          ? 'border-[#1e56c5] bg-[#e8f0fe] text-[#1e56c5] font-medium'
                          : 'border-[#d4d4d4] bg-white text-[#333333] hover:border-[#999999]'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Highlights list */}
            <div className="pt-3 border-t border-[#f0f0f0] space-y-2">
              <h2 className="text-[14px] font-medium text-[#1a1a1a]">
                O que você precisa saber sobre este produto
              </h2>
              <ul className="space-y-1.5 text-[13px] text-[#444444] list-disc pl-4 leading-relaxed">
                {product.highlights.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT: Sticky contiguous Buy Box */}
          <div className="lg:col-span-3 lg:sticky lg:top-[116px] space-y-3">
            <div className="border border-[#e5e5e5] rounded-lg p-4 space-y-4">
              {/* Shipping block */}
              <div className="space-y-1">
                <div className="flex items-start gap-2">
                  <Truck className="w-4 h-4 text-[#008744] mt-0.5 shrink-0" />
                  <div className="text-[13px] leading-snug">
                    <p className="font-medium text-[#008744]">
                      {bundleFreeShipping
                        ? 'Frete grátis'
                        : shippingQuote
                        ? `Frete: ${formatBRL(shippingQuote.price)}`
                        : 'Envio rápido'}
                    </p>
                    <p className="text-[#555555] text-[12px] mt-0.5">
                      {deliveryLabel}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOpenCepModal}
                  className="text-[12px] text-[#1e56c5] hover:underline pl-6 inline-flex items-center gap-1"
                >
                  <MapPin className="w-3 h-3" />
                  {shippingQuote ? 'Alterar CEP' : 'Calcular frete pelo CEP'}
                </button>
              </div>

              {/* Stock */}
              <div className="space-y-0.5">
                <p className="text-[14px] font-medium text-[#1a1a1a]">
                  Estoque disponível
                </p>
                <p className="text-[12px] text-[#666666] tabular-nums">
                  {product.stock} unidades restantes
                </p>
              </div>

              {/* Quantity / Progressive kit selector */}
              <div className="space-y-2">
                <p className="text-[13px] text-[#1a1a1a]">Quantidade:</p>
                <div className="space-y-1.5">
                  {[
                    { qty: 1, label: '1 unidade', note: formatBRL(product.price) },
                    {
                      qty: 2,
                      label: 'Kit 2 unidades',
                      note: `12% OFF · ${formatBRL(product.price * 2 * 0.88)}`,
                    },
                    {
                      qty: 3,
                      label: 'Kit 3 unidades',
                      note: `12% OFF + Frete grátis`,
                    },
                  ].map((opt) => {
                    const active = selectedQty === opt.qty;
                    return (
                      <button
                        key={opt.qty}
                        type="button"
                        onClick={() => setSelectedQty(opt.qty)}
                        className={`w-full px-3 py-2 rounded-md border text-left flex items-center justify-between gap-2 text-[12px] transition-colors ${
                          active
                            ? 'border-[#1e56c5] bg-[#e8f0fe]'
                            : 'border-[#e5e5e5] bg-white hover:bg-[#fafafa]'
                        }`}
                      >
                        <span className="font-medium text-[#1a1a1a]">
                          {opt.label}
                        </span>
                        <span className="text-[#008744] font-medium tabular-nums shrink-0">
                          {opt.note}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Primary CTAs */}
              <div className="space-y-2 pt-1">
                <button
                  type="button"
                  onClick={() => onBuyNow(product.id, selectedQty, selectedColor)}
                  className="w-full py-2.5 px-4 rounded-md bg-[#1e56c5] hover:bg-[#17449f] text-white text-[14px] font-medium transition-colors"
                >
                  Comprar agora ({formatBRL(bundleTotal)})
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onAddToCart(product.id, selectedQty, selectedColor)
                  }
                  className="w-full py-2.5 px-4 rounded-md bg-[#e8f0fe] hover:bg-[#d6e4fc] text-[#1e56c5] text-[14px] font-medium transition-colors"
                >
                  Adicionar ao carrinho
                </button>
              </div>

              {/* Seller & guarantees */}
              <div className="pt-3 border-t border-[#f0f0f0] space-y-2.5 text-[12px] text-[#555555]">
                <p>
                  Vendido por{' '}
                  <strong className="font-medium text-[#1e56c5]">
                    Achadinhos em Oferta
                  </strong>
                  <br />
                  <span className="text-[#666666] tabular-nums">
                    +1.240 vendas concluídas
                  </span>
                </p>

                <div className="flex items-start gap-2">
                  <RotateCcw className="w-4 h-4 text-[#666666] shrink-0 mt-0.5" />
                  <span>Devolução grátis em até 7 dias após o recebimento.</span>
                </div>
                <div className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#666666] shrink-0 mt-0.5" />
                  <span>{product.warranty}.</span>
                </div>
              </div>

              {product.mlUrl && (
                <a
                  href={product.mlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pt-2 border-t border-[#f0f0f0] flex items-center justify-center gap-1.5 text-[12px] text-[#1e56c5] hover:underline font-medium"
                >
                  Ver ficha de referência no Mercado Livre
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Datasheet section */}
      <section className="bg-white border border-[#e5e5e5] rounded-lg p-5 sm:p-7 space-y-4">
        <h2 className="text-[20px] font-medium text-[#1a1a1a]">
          Características do produto
        </h2>
        <div className="border border-[#e5e5e5] rounded-md overflow-hidden divide-y divide-[#e5e5e5]">
          {product.datasheet.map(([label, value], i) => (
            <div
              key={label}
              className={`grid grid-cols-1 sm:grid-cols-12 px-4 py-3 gap-1 sm:gap-4 text-[13px] ${
                i % 2 === 0 ? 'bg-[#f7f7f7]' : 'bg-white'
              }`}
            >
              <span className="sm:col-span-4 font-medium text-[#444444]">
                {label}
              </span>
              <span className="sm:col-span-8 text-[#1a1a1a]">{value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Questions & Answers section (classic ML feature) */}
      <section className="bg-white border border-[#e5e5e5] rounded-lg p-5 sm:p-7 space-y-5">
        <h2 className="text-[20px] font-medium text-[#1a1a1a]">
          Perguntas e respostas
        </h2>

        <form onSubmit={handleQuestionSubmit} className="space-y-2.5 max-w-2xl">
          <label
            htmlFor="product-question-input"
            className="text-[14px] font-medium text-[#1a1a1a] block"
          >
            Pergunte ao vendedor
          </label>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              id="product-question-input"
              type="text"
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              placeholder="Escreva sua pergunta sobre envio, compatibilidade ou garantia..."
              className="flex-1 h-10 px-3.5 rounded-md border border-[#cccccc] text-[14px] text-[#1a1a1a] placeholder:text-[#767676] focus:outline-none focus:border-[#1e56c5] focus:ring-1 focus:ring-[#1e56c5]"
            />
            <button
              type="submit"
              className="h-10 px-6 rounded-md bg-[#1e56c5] hover:bg-[#17449f] text-white text-[14px] font-medium transition-colors whitespace-nowrap shrink-0"
            >
              Perguntar
            </button>
          </div>
        </form>

        <div className="space-y-4 pt-2 border-t border-[#f0f0f0]">
          <h3 className="text-[15px] font-medium text-[#1a1a1a]">
            Últimas perguntas feitas
          </h3>
          {allQuestions.map((q) => (
            <div key={q.id} className="space-y-1.5 text-[14px]">
              <p className="text-[#1a1a1a]">{q.question}</p>
              {q.answer ? (
                <p className="pl-4 text-[#555555] text-[13px] leading-relaxed">
                  {q.answer}{' '}
                  <span className="text-[#888888] ml-1">{q.answeredAt}</span>
                </p>
              ) : (
                <p className="pl-4 text-[#767676] text-[13px]">
                  Pergunta enviada ({q.askedAt}). Resposta pendente do vendedor.
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Product Reviews section */}
      <section className="bg-white border border-[#e5e5e5] rounded-lg p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[20px] font-medium text-[#1a1a1a]">
            Opiniões do produto
          </h2>
          <button
            type="button"
            onClick={() => setShowReviewForm((v) => !v)}
            className="px-4 py-2 rounded-md border border-[#1e56c5] text-[#1e56c5] hover:bg-[#e8f0fe] text-[13px] font-medium transition-colors"
          >
            {showReviewForm ? 'Cancelar' : 'Escrever avaliação'}
          </button>
        </div>

        {showReviewForm && (
          <form
            onSubmit={handleReviewSubmit}
            className="p-4 rounded-md bg-[#f8f9fa] border border-[#e5e5e5] space-y-3 max-w-xl"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={revAuthor}
                onChange={(e) => setRevAuthor(e.target.value)}
                placeholder="Seu nome"
                className="h-9 px-3 rounded-md border border-[#cccccc] bg-white text-[13px]"
              />
              <input
                type="text"
                value={revCity}
                onChange={(e) => setRevCity(e.target.value)}
                placeholder="Cidade / UF (ex: Recife, PE)"
                className="h-9 px-3 rounded-md border border-[#cccccc] bg-white text-[13px]"
              />
            </div>

            <div className="flex items-center gap-2 text-[13px]">
              <span className="text-[#444444]">Nota:</span>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRevRating(n)}
                  aria-label={`Dar nota ${n}`}
                  className="p-0.5"
                >
                  <Star
                    className={`w-5 h-5 ${
                      n <= revRating
                        ? 'fill-[#1e56c5] text-[#1e56c5]'
                        : 'text-[#cccccc]'
                    }`}
                  />
                </button>
              ))}
            </div>

            <textarea
              required
              rows={3}
              value={revText}
              onChange={(e) => setRevText(e.target.value)}
              placeholder="Conte o que achou da qualidade, embalagem e entrega..."
              className="w-full p-3 rounded-md border border-[#cccccc] bg-white text-[13px] resize-none"
            />
            <button
              type="submit"
              className="px-5 py-2 rounded-md bg-[#1e56c5] hover:bg-[#17449f] text-white text-[13px] font-medium"
            >
              Publicar avaliação
            </button>
          </form>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-[44px] font-semibold text-[#1e56c5] leading-none tabular-nums">
                {product.rating.toFixed(1)}
              </span>
              <div>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className="w-4 h-4 fill-[#1e56c5] text-[#1e56c5]"
                    />
                  ))}
                </div>
                <p className="text-[12px] text-[#666666] tabular-nums mt-0.5">
                  {product.reviewsCount + extraReviews.length} avaliações
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              {product.ratingBreakdown.map((pct, i) => {
                const stars = 5 - i;
                return (
                  <div
                    key={stars}
                    className="flex items-center gap-2.5 text-[12px] text-[#555555] tabular-nums"
                  >
                    <div className="flex-1 h-1.5 rounded-full bg-[#e5e5e5] overflow-hidden">
                      <div
                        className="h-full bg-[#666666] rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-7 text-right shrink-0">{stars}★</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#efefef]">
            {allReviews.map((rev) => (
              <article key={rev.id} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={`w-3.5 h-3.5 ${
                          n <= rev.rating
                            ? 'fill-[#1e56c5] text-[#1e56c5]'
                            : 'text-[#d4d4d4]'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[12px] text-[#767676]">{rev.date}</span>
                </div>
                <p className="text-[14px] text-[#333333] leading-relaxed">
                  {rev.text}
                </p>
                <div className="flex items-center gap-2 text-[12px] text-[#666666]">
                  <span className="font-medium text-[#1a1a1a]">{rev.author}</span>
                  <span aria-hidden="true">·</span>
                  <span>{rev.city}</span>
                  {rev.verified && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-[#008744]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Compra verificada
                      </span>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <section className="space-y-3 pt-2">
          <h2 className="text-[18px] sm:text-[20px] font-medium text-[#1a1a1a]">
            Quem viu este produto também comprou
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {relatedProducts.slice(0, 4).map((rel) => {
              const relDiscount = calcDiscountPercent(rel.oldPrice, rel.price);
              return (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onOpenProduct(rel.id)}
                  className="bg-white border border-[#e5e5e5] rounded-md p-3 text-left hover:shadow-md transition-shadow flex flex-col gap-2"
                >
                  <div
                    className={`aspect-square rounded p-2 flex items-center justify-center ${
                      rel.primaryImage ? 'bg-white' : 'bg-[#fafafa]'
                    }`}
                  >
                    <ProductArtwork
                      shape={rel.shape}
                      angleIndex={0}
                      imageUrl={rel.primaryImage}
                      alt={rel.name}
                      idPrefix={`rel-${rel.id}`}
                    />
                  </div>
                  <div className="space-y-1 tabular-nums">
                    <p className="text-[13px] text-[#1a1a1a] line-clamp-2 leading-snug">
                      {rel.shortName}
                    </p>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-[16px] font-medium text-[#1a1a1a]">
                        {formatBRL(rel.price)}
                      </span>
                      {relDiscount > 0 && (
                        <span className="text-[11px] font-medium text-[#008744]">
                          {relDiscount}% OFF
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
