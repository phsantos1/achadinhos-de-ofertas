/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Truck,
  ShieldCheck,
  CreditCard,
  QrCode,
  MapPin,
  SearchX,
  CheckCircle2,
  X,
} from 'lucide-react';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { ProductCard } from './components/ProductCard';
import { ProductDetail } from './components/ProductDetail';
import { ReviewsSection } from './components/ReviewsSection';
import { CartDrawer } from './components/CartDrawer';
import {
  CepModal,
  FavoritesDrawer,
  PixModal,
  WhatsAppModal,
} from './components/Modals';
import { Footer } from './components/Footer';
import {
  categories,
  products,
  FREE_SHIPPING_THRESHOLD,
  STORE_COUPON,
  STORE_COUPON_VALUE,
  calcDiscountPercent,
} from './data/products';
import type {
  CartItem,
  CategoryId,
  ProductQuestion,
  Review,
  ShippingQuote,
  SortOption,
} from './types/store';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [currentProductId, setCurrentProductId] = useState<string | null>(null);
  const [showPromoBar, setShowPromoBar] = useState(true);

  // Persisted storefront state
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>('achadinhos_cart_v1', []),
  );
  const [favorites, setFavorites] = useState<string[]>(() =>
    readStorage<string[]>('achadinhos_favs_v1', []),
  );
  const [couponApplied, setCouponApplied] = useState<boolean>(() =>
    readStorage<boolean>('achadinhos_coupon_v1', false),
  );
  const [shippingQuote, setShippingQuote] = useState<ShippingQuote | null>(() =>
    readStorage<ShippingQuote | null>('achadinhos_cep_v1', null),
  );
  const [extraQuestions, setExtraQuestions] = useState<
    Record<string, ProductQuestion[]>
  >(() => readStorage('achadinhos_qa_v1', {}));
  const [extraReviews, setExtraReviews] = useState<Record<string, Review[]>>(
    () => readStorage('achadinhos_reviews_v1', {}),
  );

  // Overlays & modals
  const [cartOpen, setCartOpen] = useState(false);
  const [favOpen, setFavOpen] = useState(false);
  const [cepOpen, setCepOpen] = useState(false);
  const [pixOpen, setPixOpen] = useState(false);
  const [waOpen, setWaOpen] = useState(false);
  const [orderCode, setOrderCode] = useState('AC2026');

  // Toast feedback
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('achadinhos_cart_v1', JSON.stringify(cart));
    } catch {
      /* ignore quota */
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('achadinhos_favs_v1', JSON.stringify(favorites));
    } catch {
      /* ignore quota */
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem('achadinhos_coupon_v1', JSON.stringify(couponApplied));
    } catch {
      /* ignore quota */
    }
  }, [couponApplied]);

  useEffect(() => {
    try {
      localStorage.setItem('achadinhos_cep_v1', JSON.stringify(shippingQuote));
    } catch {
      /* ignore quota */
    }
  }, [shippingQuote]);

  useEffect(() => {
    try {
      localStorage.setItem('achadinhos_qa_v1', JSON.stringify(extraQuestions));
    } catch {
      /* ignore quota */
    }
  }, [extraQuestions]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'achadinhos_reviews_v1',
        JSON.stringify(extraReviews),
      );
    } catch {
      /* ignore quota */
    }
  }, [extraReviews]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMsg(null), 2600);
  };

  const copyText = (text: string, successMsg: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(successMsg))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  };

  const fallbackCopy = (text: string, successMsg: string) => {
    const el = document.createElement('textarea');
    el.value = text;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    showToast(successMsg);
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchCat =
        activeCategory === 'all' ||
        (activeCategory === 'flash' && p.isFlash) ||
        p.category === activeCategory;
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    const sorted = [...list];
    if (sortBy === 'price_asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price_desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'discount')
      sorted.sort(
        (a, b) =>
          calcDiscountPercent(b.oldPrice, b.price) -
          calcDiscountPercent(a.oldPrice, a.price),
      );
    else if (sortBy === 'best_sellers')
      sorted.sort((a, b) => b.soldCount - a.soldCount);
    return sorted;
  }, [activeCategory, searchQuery, sortBy]);

  const cartSummary = useMemo(() => {
    let subtotal = 0;
    let kitDiscount = 0;
    let hasItemFreeShipping = false;
    let totalCount = 0;

    cart.forEach((item) => {
      const p = products.find((x) => x.id === item.id);
      if (!p) return;
      const line = p.price * item.qty;
      subtotal += line;
      totalCount += item.qty;
      if (item.qty >= 2) kitDiscount += line * 0.12;
      if (item.qty >= 3 || p.freeShipping) hasItemFreeShipping = true;
    });

    const afterKit = Math.max(0, subtotal - kitDiscount);
    const couponDiscount =
      couponApplied && afterKit > 0 ? Math.min(STORE_COUPON_VALUE, afterKit) : 0;
    const afterCoupon = Math.max(0, afterKit - couponDiscount);
    const pixDiscount = afterCoupon * 0.05;
    const freeShipping =
      afterKit >= FREE_SHIPPING_THRESHOLD || hasItemFreeShipping;
    const shippingCost =
      shippingQuote && !freeShipping ? shippingQuote.price : 0;
    const totalPix = Math.max(0, afterCoupon - pixDiscount + shippingCost);

    return {
      subtotal: afterKit,
      totalCount,
      totalPix,
    };
  }, [cart, couponApplied, shippingQuote]);

  const activeProduct = useMemo(
    () => products.find((p) => p.id === currentProductId) ?? null,
    [currentProductId],
  );

  const relatedProducts = useMemo(() => {
    if (!activeProduct) return [];
    return products.filter((p) => p.id !== activeProduct.id);
  }, [activeProduct]);

  const openProduct = (id: string) => {
    setCurrentProductId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    setCurrentProductId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (id: string, qty = 1, color?: string) => {
    const p = products.find((x) => x.id === id);
    if (!p) return;
    const chosenColor = color ?? p.colorOptions[0] ?? 'Padrão';
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.id === id && i.color === chosenColor);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [...prev, { id, color: chosenColor, qty }];
    });
    showToast(`${p.shortName} adicionado ao carrinho.`);
  };

  const buyNow = (id: string, qty = 1, color?: string) => {
    addToCart(id, qty, color);
    setCartOpen(true);
  };

  const changeCartQty = (id: string, color: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.color === color
            ? { ...item, qty: item.qty + delta }
            : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const removeCartItem = (id: string, color: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.id === id && item.color === color)),
    );
  };

  const toggleFavorite = (id: string) => {
    const p = products.find((x) => x.id === id);
    setFavorites((prev) => {
      const exists = prev.includes(id);
      if (p) {
        showToast(
          exists
            ? `${p.shortName} removido dos favoritos.`
            : `${p.shortName} salvo nos favoritos.`,
        );
      }
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const handleApplyCoupon = (code: string): boolean => {
    if (code.trim().toUpperCase() === STORE_COUPON) {
      setCouponApplied(true);
      showToast(`Cupom ${STORE_COUPON} aplicado!`);
      return true;
    }
    return false;
  };

  const handleAskQuestion = (productId: string, text: string) => {
    const newQ: ProductQuestion = {
      id: `q-user-${Date.now()}`,
      question: text,
      askedAt: 'Agora mesmo',
    };
    setExtraQuestions((prev) => ({
      ...prev,
      [productId]: [newQ, ...(prev[productId] ?? [])],
    }));
    showToast('Pergunta enviada com sucesso.');
  };

  const handleSubmitReview = (
    productId: string,
    review: { author: string; city: string; rating: number; text: string },
  ) => {
    const newR: Review = {
      id: `rev-user-${Date.now()}`,
      author: review.author,
      city: review.city,
      rating: review.rating,
      text: review.text,
      date: 'Hoje',
      verified: false,
    };
    setExtraReviews((prev) => ({
      ...prev,
      [productId]: [newR, ...(prev[productId] ?? [])],
    }));
    showToast('Avaliação publicada. Obrigado!');
  };

  const openPixCheckout = () => {
    if (cart.length === 0) return;
    const randomCode = `AC${String(Math.floor(1000 + Math.random() * 9000))}`;
    setOrderCode(randomCode);
    setCartOpen(false);
    setPixOpen(true);
  };

  const openWhatsAppCheckout = () => {
    if (cart.length === 0) return;
    setCartOpen(false);
    setWaOpen(true);
  };

  const scrollToReviews = () => {
    const el = document.getElementById('reviews-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const resetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setSortBy('relevance');
  };

  const handleFooterCategory = (cat: CategoryId) => {
    setActiveCategory(cat);
    if (currentProductId) setCurrentProductId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#ededed] text-[#1a1a1a]">
      {/* Optional slim dismissible notice bar */}
      {showPromoBar && (
        <div className="bg-[#1f2937] text-white text-[12px] h-8 px-4 flex items-center justify-center relative">
          <p className="truncate">
            Use o cupom <strong className="font-semibold">{STORE_COUPON}</strong> na sacola · 5% OFF no Pix
          </p>
          <button
            type="button"
            onClick={() => setShowPromoBar(false)}
            aria-label="Fechar aviso"
            className="absolute right-2 sm:right-4 p-1 text-white/75 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Marketplace Header */}
      <Header
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (currentProductId && q.trim().length > 0) {
            /* Keep PDP open while typing; suggestions dropdown lets user jump directly */
          }
        }}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        cartCount={cartSummary.totalCount}
        favoritesCount={favorites.length}
        shippingQuote={shippingQuote}
        products={products}
        isProductView={Boolean(activeProduct)}
        onGoHome={goHome}
        onOpenProduct={openProduct}
        onOpenCart={() => setCartOpen(true)}
        onOpenFavorites={() => setFavOpen(true)}
        onOpenCepModal={() => setCepOpen(true)}
        onScrollToReviews={scrollToReviews}
      />

      {/* Main Content */}
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-3 sm:px-6 py-4 sm:py-6">
        {/* Mobile non-sticky CEP strip */}
        <button
          type="button"
          onClick={() => setCepOpen(true)}
          className="md:hidden w-full mb-3 px-3 py-2 rounded-md bg-white border border-[#e5e5e5] flex items-center gap-2 text-[12px] text-[#333333]"
        >
          <MapPin className="w-4 h-4 text-[#1e56c5] shrink-0" />
          {shippingQuote ? (
            <span className="truncate tabular-nums">
              Enviar para <strong>{shippingQuote.cep}</strong> ({shippingQuote.cityHint})
            </span>
          ) : (
            <span>Informar CEP para calcular frete e prazo</span>
          )}
        </button>

        {activeProduct ? (
          <ProductDetail
            key={activeProduct.id}
            product={activeProduct}
            relatedProducts={relatedProducts}
            isFavorite={favorites.includes(activeProduct.id)}
            shippingQuote={shippingQuote}
            extraQuestions={extraQuestions[activeProduct.id] ?? []}
            extraReviews={extraReviews[activeProduct.id] ?? []}
            onGoHome={goHome}
            onOpenProduct={openProduct}
            onToggleFavorite={toggleFavorite}
            onAddToCart={addToCart}
            onBuyNow={buyNow}
            onOpenCepModal={() => setCepOpen(true)}
            onAskQuestion={handleAskQuestion}
            onSubmitReview={handleSubmitReview}
          />
        ) : (
          <div className="space-y-5 sm:space-y-6 animate-fade-slide-up">
            {/* Hero Banner Carousel */}
            {!searchQuery.trim() && activeCategory === 'all' && (
              <HeroBanner
                featuredProducts={[products[5], products[3], products[4]]}
                onOpenProduct={openProduct}
                onAddToCart={(id) => addToCart(id, 1)}
              />
            )}

            {/* Benefits strip (classic Mercado Livre white bar) */}
            <section
              aria-label="Benefícios da loja"
              className="bg-white border border-[#e5e5e5] rounded-lg grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#f0f0f0]"
            >
              <div className="p-3.5 sm:p-4 flex items-center gap-3">
                <QrCode className="w-5 h-5 text-[#1e56c5] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-[#1a1a1a] truncate">
                    5% OFF no Pix
                  </p>
                  <p className="text-[12px] text-[#666666] truncate">
                    Desconto automático
                  </p>
                </div>
              </div>

              <div className="p-3.5 sm:p-4 flex items-center gap-3 border-l border-[#f0f0f0] lg:border-l-0">
                <CreditCard className="w-5 h-5 text-[#1e56c5] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-[#1a1a1a] truncate">
                    Até 4x sem juros
                  </p>
                  <p className="text-[12px] text-[#666666] truncate">
                    Parcelas no cartão
                  </p>
                </div>
              </div>

              <div className="p-3.5 sm:p-4 flex items-center gap-3">
                <Truck className="w-5 h-5 text-[#1e56c5] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-[#1a1a1a] truncate">
                    Envio rápido
                  </p>
                  <p className="text-[12px] text-[#666666] truncate">
                    Todo o Brasil com rastreio
                  </p>
                </div>
              </div>

              <div className="p-3.5 sm:p-4 flex items-center gap-3 border-l border-[#f0f0f0] lg:border-l-0">
                <ShieldCheck className="w-5 h-5 text-[#1e56c5] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-[#1a1a1a] truncate">
                    Compra garantida
                  </p>
                  <p className="text-[12px] text-[#666666] truncate">
                    Produtos originais lacrados
                  </p>
                </div>
              </div>
            </section>

            {/* Filter & Sort toolbar + Catalog grid */}
            <section className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-[20px] sm:text-[22px] font-semibold text-[#1a1a1a]">
                    {searchQuery.trim()
                      ? `Resultados para "${searchQuery.trim()}"`
                      : categories.find((c) => c.id === activeCategory)?.name ??
                        'Produtos'}
                  </h2>
                  <p className="text-[13px] text-[#666666] tabular-nums">
                    {filteredProducts.length}{' '}
                    {filteredProducts.length === 1
                      ? 'produto encontrado'
                      : 'produtos encontrados'}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-[13px]">
                  <label htmlFor="sort-select" className="text-[#555555] whitespace-nowrap">
                    Ordenar por:
                  </label>
                  <select
                    id="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="h-9 px-3 rounded-md border border-[#cccccc] bg-white text-[#1a1a1a] text-[13px] focus:outline-none focus:border-[#1e56c5]"
                  >
                    <option value="relevance">Mais relevantes</option>
                    <option value="price_asc">Menor preço</option>
                    <option value="price_desc">Maior preço</option>
                    <option value="discount">Maior desconto</option>
                    <option value="best_sellers">Mais vendidos</option>
                  </select>
                </div>
              </div>

              {/* Interactive category filter buttons */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {categories.map((cat) => {
                  const active = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-3.5 py-1.5 rounded-md text-[13px] whitespace-nowrap shrink-0 border transition-colors ${
                        active
                          ? 'bg-[#1e56c5] text-white border-[#1e56c5] font-medium'
                          : 'bg-white text-[#333333] border-[#dcdcdc] hover:border-[#1e56c5] hover:text-[#1e56c5]'
                      }`}
                    >
                      {cat.name}
                    </button>
                  );
                })}
              </div>

              {/* Product Grid */}
              {filteredProducts.length === 0 ? (
                <div className="bg-white border border-[#e5e5e5] rounded-lg p-10 text-center space-y-3">
                  <SearchX className="w-10 h-10 text-[#9ca3af] mx-auto" />
                  <h3 className="text-[17px] font-semibold text-[#1a1a1a]">
                    Nenhum produto encontrado
                  </h3>
                  <p className="text-[13px] text-[#666666]">
                    Tente buscar por marca (JBL, Stanley, Xiaomi, Baseus) ou limpe os filtros.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-1 px-5 py-2 rounded-md bg-[#1e56c5] hover:bg-[#17449f] text-white text-[13px] font-medium"
                  >
                    Ver todos os produtos
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch">
                    {filteredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        isFavorite={favorites.includes(product.id)}
                        onToggleFavorite={toggleFavorite}
                        onOpenProduct={openProduct}
                        onAddToCart={(id) => addToCart(id, 1)}
                      />
                    ))}
                  </div>

                  <div
                    role="status"
                    aria-live="polite"
                    className="bg-white border border-[#e5e5e5] rounded-lg py-4 px-5 flex items-center justify-center gap-3"
                  >
                    <span
                      aria-hidden="true"
                      className="w-5 h-5 rounded-full border-[2.5px] border-[#e5e5e5] border-t-[#1e56c5] animate-spin motion-reduce:animate-none shrink-0"
                    />
                    <span className="text-[14px] font-medium text-[#333333]">
                      Procurando ofertas imperdíveis...
                    </span>
                  </div>
                </>
              )}
            </section>

            {/* Social Proof & Verified Reviews */}
            <ReviewsSection products={products} onOpenProduct={openProduct} />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer
        onSelectCategory={handleFooterCategory}
        onOpenCepModal={() => setCepOpen(true)}
        onScrollToReviews={() => {
          if (activeProduct) {
            setCurrentProductId(null);
            setTimeout(scrollToReviews, 80);
          } else {
            scrollToReviews();
          }
        }}
      />

      {/* Drawers & Modals */}
      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        products={products}
        couponApplied={couponApplied}
        shippingQuote={shippingQuote}
        onClose={() => setCartOpen(false)}
        onChangeQty={changeCartQty}
        onRemoveItem={removeCartItem}
        onApplyCoupon={handleApplyCoupon}
        onRemoveCoupon={() => {
          setCouponApplied(false);
          showToast('Cupom removido.');
        }}
        onOpenCepModal={() => setCepOpen(true)}
        onCheckoutPix={openPixCheckout}
        onCheckoutWhatsApp={openWhatsAppCheckout}
      />

      <FavoritesDrawer
        isOpen={favOpen}
        products={products}
        favoriteIds={favorites}
        onClose={() => setFavOpen(false)}
        onOpenProduct={openProduct}
        onToggleFavorite={toggleFavorite}
        onAddToCart={(id) => addToCart(id, 1)}
      />

      <CepModal
        isOpen={cepOpen}
        currentQuote={shippingQuote}
        subtotal={cartSummary.subtotal}
        onClose={() => setCepOpen(false)}
        onSaveCep={(quote) => {
          setShippingQuote(quote);
          showToast(`Frete atualizado para ${quote.cep}.`);
        }}
      />

      <PixModal
        isOpen={pixOpen}
        total={cartSummary.totalPix}
        orderCode={orderCode}
        onClose={() => setPixOpen(false)}
        onCopy={copyText}
        onConfirmOrder={() => {
          setCart([]);
          setCouponApplied(false);
          showToast(`Pedido #${orderCode} registrado com sucesso.`);
        }}
      />

      <WhatsAppModal
        isOpen={waOpen}
        items={cart}
        products={products}
        total={cartSummary.totalPix}
        onClose={() => setWaOpen(false)}
        onCopy={copyText}
      />

      {/* Toast */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] bg-[#1f2937] text-white px-4 py-2.5 rounded-md shadow-lg text-[13px] font-medium flex items-center gap-2 whitespace-nowrap animate-fade-slide-up"
        >
          <CheckCircle2 className="w-4 h-4 text-[#4ade80] shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
