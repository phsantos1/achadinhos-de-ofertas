import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  ExternalLink,
  Heart,
  ImagePlus,
  MessageCircle,
  Play,
  ShieldCheck,
  ShoppingBag,
  Star,
  Trash2,
  Truck,
} from 'lucide-react';
import type {
  GallerySlide,
  Product,
  ProductQuestion,
  Review,
  ShippingQuote,
} from '../types/store';
import {
  FREE_SHIPPING_THRESHOLD,
  INSTALLMENT_OPTIONS,
  STORE_WHATSAPP_DISPLAY,
  calcDiscountPercent,
  estimateShippingByCep,
  formatBRL,
  formatCep,
  getKitDiscountRate,
  splitPriceParts,
} from '../data/products';
import { ProductArtwork } from './ProductArtwork';

interface ProductDetailProps {
  product: Product;
  customImages: string[];
  onAddCustomImage: (productId: string, dataUrl: string) => void;
  onRemoveCustomImage: (productId: string, index: number) => void;
  savedCep: string;
  onSaveCep: (cep: string) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onBack: () => void;
  onBuyNow: (
    product: Product,
    color: string,
    qty: number,
    sourceEl: HTMLElement | null,
  ) => void;
  onAddToCart: (
    product: Product,
    color: string,
    qty: number,
    sourceEl: HTMLElement | null,
  ) => void;
  onOpenWhatsAppSingle: (
    product: Product,
    color: string,
    qty: number,
    totalCard: number,
    installments: number,
  ) => void;
  customReviews: Review[];
  onSubmitReview: (productId: string, review: Review) => void;
  customQuestions: ProductQuestion[];
  onSubmitQuestion: (productId: string, question: string) => void;
  onShowToast: (message: string, variant?: 'success' | 'info' | 'error') => void;
}

export function ProductDetail({
  product,
  customImages,
  onAddCustomImage,
  onRemoveCustomImage,
  savedCep,
  onSaveCep,
  isFavorite,
  onToggleFavorite,
  onBack,
  onBuyNow,
  onAddToCart,
  onOpenWhatsAppSingle,
  customReviews,
  onSubmitReview,
  customQuestions,
  onSubmitQuestion,
  onShowToast,
}: ProductDetailProps) {
  const [selectedSlide, setSelectedSlide] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product.colorOptions[0] ?? 'Padrão',
  );
  const [selectedQty, setSelectedQty] = useState(1);
  const [selectedInstallments, setSelectedInstallments] = useState(
    product.installments,
  );
  const [cepInput, setCepInput] = useState(savedCep);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [revAuthor, setRevAuthor] = useState('');
  const [revCity, setRevCity] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');
  const [questionText, setQuestionText] = useState('');

  useEffect(() => {
    setSelectedSlide(0);
    setSelectedColor(product.colorOptions[0] ?? 'Padrão');
    setSelectedQty(1);
    setSelectedInstallments(product.installments);
  }, [product.id, product.colorOptions, product.installments]);

  useEffect(() => {
    setCepInput(savedCep);
  }, [savedCep]);

  const gallerySlides: GallerySlide[] = useMemo(() => {
    const customSlides: GallerySlide[] = customImages.map((url, idx) => ({
      type: 'image',
      title: `Foto do lojista ${idx + 1}`,
      caption: 'Imagem real enviada pelo lojista neste navegador.',
      angleIndex: 0,
      imageUrl: url,
    }));
    return [...customSlides, ...product.gallery];
  }, [customImages, product.gallery]);

  const safeSlideIndex =
    selectedSlide < gallerySlides.length ? selectedSlide : 0;
  const activeSlide = gallerySlides[safeSlideIndex] ?? gallerySlides[0];

  const baseDiscount = calcDiscountPercent(product.oldPrice, product.price);
  const kitRate = getKitDiscountRate(selectedQty);
  const grossTotal = product.price * selectedQty;
  const kitDiscount = grossTotal * kitRate;
  const totalCard = grossTotal - kitDiscount;
  const availableInstallments = INSTALLMENT_OPTIONS.filter(
    (n) => n <= product.installments,
  );
  const effectiveInstallments = availableInstallments.includes(
    selectedInstallments,
  )
    ? selectedInstallments
    : product.installments;
  const priceParts = splitPriceParts(totalCard);
  const unitAfterKit = totalCard / selectedQty;
  const freeShippingUnlocked =
    product.freeShipping ||
    selectedQty >= 3 ||
    totalCard >= FREE_SHIPPING_THRESHOLD;

  const shippingQuote: ShippingQuote | null = useMemo(
    () => estimateShippingByCep(cepInput, totalCard, freeShippingUnlocked),
    [cepInput, totalCard, freeShippingUnlocked],
  );

  const allReviews = [...customReviews, ...product.reviews];
  const allQuestions = [...customQuestions, ...product.questions];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onShowToast('Selecione apenas arquivos de imagem (JPG, PNG ou WebP).', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onAddCustomImage(product.id, reader.result);
        setSelectedSlide(0);
        onShowToast('Foto adicionada à galeria com sucesso!', 'success');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleCepSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = cepInput.replace(/\D/g, '');
    if (digits.length !== 8) {
      onShowToast('Digite um CEP válido com 8 números.', 'error');
      return;
    }
    onSaveCep(formatCep(digits));
    onShowToast(`CEP ${formatCep(digits)} salvo para cálculo de frete.`, 'success');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revAuthor.trim() || !revText.trim()) {
      onShowToast('Preencha seu nome e comentário para enviar.', 'error');
      return;
    }
    onSubmitReview(product.id, {
      id: `rev-user-${Date.now()}`,
      author: revAuthor.trim(),
      city: revCity.trim() || 'Brasil',
      date: 'Agora mesmo',
      rating: revRating,
      text: revText.trim(),
      verified: true,
    });
    setRevAuthor('');
    setRevCity('');
    setRevRating(5);
    setRevText('');
    setShowReviewForm(false);
    onShowToast('Obrigado! Sua avaliação foi publicada.', 'success');
  };

  const handleQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (questionText.trim().length < 5) {
      onShowToast('Escreva uma dúvida um pouco mais completa.', 'error');
      return;
    }
    onSubmitQuestion(product.id, questionText.trim());
    setQuestionText('');
    onShowToast('Pergunta enviada! Responderemos em breve.', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-5 space-y-6 animate-fade-slide-up">
      {/* Always-visible Back Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#0F172A] text-[#0F172A] text-xs sm:text-sm font-bold shadow-sm transition-colors whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>← Voltar para a vitrine</span>
        </button>

        <div className="text-xs text-slate-500 font-medium flex items-center gap-2">
          <span>{product.categoryLabel}</span>
          <span>·</span>
          <span className="text-[#0F172A] font-semibold">{product.brand}</span>
          <span>·</span>
          <span className="tabular-nums">SKU {product.sku}</span>
        </div>
      </div>

      {/* Main PDP Card */}
      <div className="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 p-4 sm:p-6 lg:p-8">
          {/* Multimedia Gallery Column */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-3">
            {/* Lateral Thumbnails */}
            <div className="flex sm:flex-col gap-2 overflow-x-auto sm:overflow-y-auto sm:max-h-[480px] no-scrollbar shrink-0 pb-1 sm:pb-0">
              {gallerySlides.map((slide, idx) => {
                const isActive = idx === safeSlideIndex;
                return (
                  <button
                    key={`${slide.title}-${idx}`}
                    type="button"
                    onClick={() => setSelectedSlide(idx)}
                    aria-label={`Ver mídia: ${slide.title}`}
                    className={`relative w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-xl border-2 p-1 bg-[#F8FAFC] shrink-0 overflow-hidden transition-all ${
                      isActive
                        ? 'border-[#F97316] ring-2 ring-[#F97316]/20'
                        : 'border-[#E2E8F0] hover:border-slate-400'
                    }`}
                  >
                    <ProductArtwork
                      shape={product.shape}
                      angleIndex={slide.angleIndex}
                      imageUrl={slide.imageUrl}
                      alt={slide.title}
                      className="w-full h-full object-contain"
                      idPrefix={`thumb-${idx}`}
                    />
                    {slide.type === 'video' && (
                      <span className="absolute inset-0 bg-[#0F172A]/45 flex items-center justify-center">
                        <span className="w-6 h-6 rounded-full bg-[#F97316] text-white flex items-center justify-center">
                          <Play className="w-3 h-3 fill-white ml-0.5" aria-hidden="true" />
                        </span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Primary Stage */}
            <div className="flex-1 space-y-3">
              <div className="relative rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] aspect-square sm:aspect-[4/3] flex items-center justify-center overflow-hidden p-4">
                {activeSlide?.type === 'video' && activeSlide.videoId ? (
                  <div className="w-full h-full flex flex-col gap-2">
                    <iframe
                      title={product.videoTitle || activeSlide.title}
                      src={`https://www.youtube.com/embed/${activeSlide.videoId}?rel=0`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full flex-1 rounded-xl border border-[#E2E8F0] bg-black"
                    />
                    <a
                      href={`https://www.youtube.com/watch?v=${activeSlide.videoId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#0F172A] hover:text-[#F97316] py-1"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      Não carregou? Abrir vídeo no YouTube
                    </a>
                  </div>
                ) : (
                  <ProductArtwork
                    shape={product.shape}
                    angleIndex={activeSlide?.angleIndex ?? 0}
                    imageUrl={activeSlide?.imageUrl ?? product.primaryImage}
                    alt={activeSlide?.title ?? product.name}
                    className="w-full h-full object-contain"
                    idPrefix="pdp-stage"
                  />
                )}
              </div>

              {activeSlide && (
                <p className="text-xs text-slate-500 text-center px-2">
                  <strong className="text-[#0F172A]">{activeSlide.title}</strong>
                  {' · '}
                  {activeSlide.caption}
                </p>
              )}

              {/* Collapsible Merchant Photo Uploader */}
              <details className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] group">
                <summary className="px-4 py-2.5 text-xs font-bold text-[#0F172A] cursor-pointer flex items-center justify-between list-none">
                  <span className="inline-flex items-center gap-2">
                    <ImagePlus
                      className="w-4 h-4 text-[#F97316]"
                      aria-hidden="true"
                    />
                    Painel do lojista: adicionar fotos reais deste produto
                  </span>
                  <span className="text-[11px] text-slate-500 font-medium">
                    Salvo no navegador
                  </span>
                </summary>
                <div className="px-4 pb-4 pt-2 border-t border-[#E2E8F0] space-y-3">
                  <p className="text-xs text-slate-600">
                    Envie fotos direto do celular ou computador. Elas ficam
                    salvas no seu dispositivo (<code>localStorage</code>) e
                    aparecem como capa e miniaturas.
                  </p>
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-bold cursor-pointer transition-colors">
                    <ImagePlus className="w-4 h-4" aria-hidden="true" />
                    <span>Escolher foto do aparelho</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>

                  {customImages.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {customImages.map((src, idx) => (
                        <div
                          key={`custom-${idx}`}
                          className="relative w-16 h-16 rounded-lg overflow-hidden border border-[#E2E8F0] bg-white"
                        >
                          <img
                            src={src}
                            alt={`Foto adicionada ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => onRemoveCustomImage(product.id, idx)}
                            aria-label={`Remover foto ${idx + 1}`}
                            className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center shadow"
                          >
                            <Trash2 className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </details>
            </div>
          </div>

          {/* Buy Box Column */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#10B981]/15 text-[#059669]">
                    Originais Lacrados
                  </span>
                  <span className="text-slate-500 tabular-nums">
                    +{product.soldCount} vendidos
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleFavorite(product.id)}
                  aria-label={
                    isFavorite ? 'Remover dos favoritos' : 'Favoritar produto'
                  }
                  className="p-2 rounded-full border border-[#E2E8F0] hover:border-rose-300 transition-colors shrink-0"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isFavorite
                        ? 'text-rose-500 fill-rose-500'
                        : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <h1 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-tight">
                {product.name}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600">
                {product.subtitle}
              </p>

              <div className="flex items-center gap-2 text-xs pt-1">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.round(product.rating)
                          ? 'text-[#F97316] fill-[#F97316]'
                          : 'text-slate-200'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="font-bold text-[#0F172A] tabular-nums">
                  {product.rating.toFixed(1).replace('.', ',')}
                </span>
                <span className="text-slate-400 tabular-nums">
                  ({product.reviewsCount + customReviews.length} avaliações)
                </span>
              </div>
            </div>

            {/* Pricing Panel */}
            <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 line-through tabular-nums">
                  {formatBRL(product.oldPrice * selectedQty)}
                </span>
                {baseDiscount > 0 && (
                  <span className="px-2 py-0.5 rounded bg-[#059669] text-white text-[11px] font-extrabold tabular-nums">
                    -{baseDiscount}%
                  </span>
                )}
                {kitRate > 0 && (
                  <span className="px-2 py-0.5 rounded bg-[#F97316] text-white text-[11px] font-extrabold tabular-nums">
                    + {Math.round(kitRate * 100)}% Kit
                  </span>
                )}
              </div>

              <div className="flex items-baseline gap-0.5 text-[#0F172A] tabular-nums leading-none">
                <span className="text-sm font-bold mr-0.5">R$</span>
                <span className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  {priceParts.whole}
                </span>
                <span className="text-sm font-bold">,{priceParts.cents}</span>
              </div>

              <p className="text-sm font-extrabold text-[#059669] tabular-nums">
                {effectiveInstallments === 1
                  ? `${formatBRL(totalCard)} à vista`
                  : `${effectiveInstallments}x de ${formatBRL(totalCard / effectiveInstallments)} sem juros`}
              </p>

              <div className="pt-2 space-y-1.5">
                <label
                  htmlFor="pdp-installments"
                  className="block text-[11px] font-bold text-[#0F172A]"
                >
                  Escolha em quantas vezes deseja dividir (sem juros):
                </label>
                <select
                  id="pdp-installments"
                  value={effectiveInstallments}
                  onChange={(e) =>
                    setSelectedInstallments(Number(e.target.value))
                  }
                  className="w-full h-9 px-3 rounded-xl border border-[#E2E8F0] bg-white text-xs font-bold text-[#0F172A] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F97316]"
                >
                  {availableInstallments.map((n) => (
                    <option key={n} value={n}>
                      {n === 1
                        ? `1x de ${formatBRL(totalCard)} (à vista)`
                        : `${n}x de ${formatBRL(totalCard / n)} sem juros`}
                    </option>
                  ))}
                </select>
              </div>

              {selectedQty > 1 && (
                <p className="text-xs text-slate-500 tabular-nums pt-0.5">
                  Sai por {formatBRL(unitAfterKit)} cada unidade no kit
                </p>
              )}
            </div>

            {/* Color selector */}
            {product.colorOptions.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#0F172A]">
                  Cor / Opção:{' '}
                  <span className="font-semibold text-slate-600">
                    {selectedColor}
                  </span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colorOptions.map((color) => {
                    const active = color === selectedColor;
                    return (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                          active
                            ? 'border-[#0F172A] bg-[#0F172A] text-white'
                            : 'border-[#E2E8F0] bg-white text-slate-700 hover:border-slate-400'
                        }`}
                      >
                        {color}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Progressive Kit Selector */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#0F172A]">
                Escolha a quantidade (economize no kit)
              </p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { qty: 1, label: '1 unidade', tag: 'Preço normal' },
                  { qty: 2, label: 'Kit 2 un.', tag: '8% OFF' },
                  { qty: 3, label: 'Kit 3 un.', tag: '12% + Frete Grátis' },
                ].map((opt) => {
                  const active = selectedQty === opt.qty;
                  const unitPrice =
                    product.price * (1 - getKitDiscountRate(opt.qty));
                  return (
                    <button
                      key={opt.qty}
                      type="button"
                      onClick={() => setSelectedQty(opt.qty)}
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        active
                          ? 'border-[#F97316] bg-[#FFF7ED] ring-1 ring-[#F97316]'
                          : 'border-[#E2E8F0] bg-white hover:border-slate-300'
                      }`}
                    >
                      <span className="block text-xs font-extrabold text-[#0F172A]">
                        {opt.label}
                      </span>
                      <span
                        className={`block text-[10px] font-bold mt-0.5 ${
                          opt.qty >= 2 ? 'text-[#059669]' : 'text-slate-500'
                        }`}
                      >
                        {opt.tag}
                      </span>
                      <span className="block text-[11px] font-semibold text-slate-700 tabular-nums mt-1">
                        {formatBRL(unitPrice)}/un
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={(e) =>
                  onBuyNow(product, selectedColor, selectedQty, e.currentTarget)
                }
                className="w-full h-12 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-sm shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>Comprar Agora</span>
              </button>

              <button
                type="button"
                onClick={(e) =>
                  onAddToCart(
                    product,
                    selectedColor,
                    selectedQty,
                    e.currentTarget,
                  )
                }
                className="w-full h-11 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold text-sm transition-colors"
              >
                + Adicionar à Sacola
              </button>

              <button
                type="button"
                onClick={() =>
                  onOpenWhatsAppSingle(
                    product,
                    selectedColor,
                    selectedQty,
                    totalCard,
                    effectiveInstallments,
                  )
                }
                className="w-full h-11 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Pedir pelo WhatsApp {STORE_WHATSAPP_DISPLAY}</span>
              </button>
            </div>

            {/* Shipping Estimator */}
            <div className="rounded-2xl border border-[#E2E8F0] p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-bold text-[#0F172A]">
                  <Truck className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                  {freeShippingUnlocked
                    ? 'Frete Grátis liberado!'
                    : 'Calcular prazo e frete'}
                </span>
                <span className="text-[11px] text-slate-500">
                  Rastreio em 24h úteis
                </span>
              </div>

              <form onSubmit={handleCepSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={cepInput}
                  onChange={(e) => setCepInput(formatCep(e.target.value))}
                  placeholder="00000-000"
                  aria-label="Digite seu CEP"
                  className="flex-1 h-9 px-3 rounded-lg border border-[#E2E8F0] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#F97316] tabular-nums"
                />
                <button
                  type="submit"
                  className="px-3.5 h-9 rounded-lg bg-[#0F172A] text-white text-xs font-bold hover:bg-[#1E293B] transition-colors shrink-0"
                >
                  Calcular
                </button>
              </form>

              {shippingQuote && (
                <p className="text-xs text-slate-600">
                  <strong className="text-[#059669]">
                    {shippingQuote.isFree
                      ? 'Grátis'
                      : formatBRL(shippingQuote.price)}
                  </strong>{' '}
                  · {shippingQuote.regionLabel} · entrega estimada de{' '}
                  <strong className="tabular-nums">
                    {shippingQuote.daysMin} a {shippingQuote.daysMax} dias úteis
                  </strong>
                  .
                </p>
              )}
            </div>

            {/* Trust Seals */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-slate-600 font-medium pt-1">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  className="w-4 h-4 text-[#059669]"
                  aria-hidden="true"
                />
                {product.warranty}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck
                  className="w-4 h-4 text-[#059669]"
                  aria-hidden="true"
                />
                Compra segura
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Highlights & Datasheet */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-6 bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 space-y-4">
          <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
            O que você precisa saber sobre este produto
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700">
            {product.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <Check
                  className="w-4 h-4 text-[#059669] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:col-span-6 bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 space-y-4">
          <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
            Ficha técnica
          </h2>
          <dl className="divide-y divide-[#F1F5F9] text-sm">
            {product.datasheet.map(([label, value]) => (
              <div
                key={label}
                className="py-2.5 flex items-start justify-between gap-4"
              >
                <dt className="text-slate-500 font-medium shrink-0">{label}</dt>
                <dd className="text-[#0F172A] font-semibold text-right">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      {/* Questions & Reviews */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Verified Reviews */}
        <section className="lg:col-span-7 bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
              Avaliações verificadas ({allReviews.length})
            </h2>
            <button
              type="button"
              onClick={() => setShowReviewForm((prev) => !prev)}
              className="px-3.5 py-1.5 rounded-xl border border-[#E2E8F0] hover:border-[#0F172A] text-xs font-bold text-[#0F172A] transition-colors"
            >
              {showReviewForm ? 'Cancelar' : 'Avaliar produto'}
            </button>
          </div>

          {showReviewForm && (
            <form
              onSubmit={handleReviewSubmit}
              className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={revAuthor}
                  onChange={(e) => setRevAuthor(e.target.value)}
                  placeholder="Seu nome"
                  className="h-9 px-3 rounded-lg border border-[#E2E8F0] bg-white text-xs focus:outline-none focus:ring-2 focus:ring-[#F97316]"
                />
                <input
                  type="text"
                  value={revCity}
                  onChange={(e) => setRevCity(e.target.value)}
                  placeholder="Cidade, UF (ex: Campinas, SP)"
                  className="h-9 px-3 rounded-lg border border-[#E2E8F0] bg-white text-xs focus:outline-none focus:ring-2 focus:ring-[#F97316]"
                />
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold text-slate-600">Nota:</span>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setRevRating(n)}
                    aria-label={`${n} estrelas`}
                  >
                    <Star
                      className={`w-4 h-4 ${
                        n <= revRating
                          ? 'text-[#F97316] fill-[#F97316]'
                          : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <textarea
                value={revText}
                onChange={(e) => setRevText(e.target.value)}
                rows={3}
                placeholder="Conte o que achou do produto..."
                className="w-full p-3 rounded-lg border border-[#E2E8F0] bg-white text-xs focus:outline-none focus:ring-2 focus:ring-[#F97316]"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#0F172A] text-white text-xs font-bold hover:bg-[#1E293B]"
              >
                Publicar avaliação
              </button>
            </form>
          )}

          <div className="divide-y divide-[#F1F5F9]">
            {allReviews.map((rev) => (
              <article key={rev.id} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-bold text-[#0F172A]">{rev.author}</span>
                    <span className="text-slate-400">· {rev.city}</span>
                  </div>
                  <span className="text-[11px] text-slate-400">{rev.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < rev.rating
                            ? 'text-[#F97316] fill-[#F97316]'
                            : 'text-slate-200'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  {rev.verified && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#059669]">
                      <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      Compra verificada
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {rev.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Q&A */}
        <section className="lg:col-span-5 bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 space-y-4">
          <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
            Perguntas frequentes
          </h2>

          <form onSubmit={handleQuestionSubmit} className="flex gap-2">
            <input
              type="text"
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              placeholder="Escreva sua dúvida..."
              className="flex-1 h-10 px-3 rounded-xl border border-[#E2E8F0] text-xs focus:outline-none focus:ring-2 focus:ring-[#F97316]"
            />
            <button
              type="submit"
              className="px-4 h-10 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-bold shrink-0"
            >
              Enviar
            </button>
          </form>

          <div className="divide-y divide-[#F1F5F9]">
            {allQuestions.map((q) => (
              <div key={q.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                <p className="text-xs sm:text-sm font-bold text-[#0F172A]">
                  {q.question}
                </p>
                {q.answer ? (
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {q.answer}
                  </p>
                ) : (
                  <p className="text-xs text-[#F97316] font-medium">
                    Recebemos sua pergunta — nossa equipe responderá em breve.
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
