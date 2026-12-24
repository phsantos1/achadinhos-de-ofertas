import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BadgeCheck,
  CheckCircle2,
  Clock,
  Info,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Zap,
} from 'lucide-react';
import type {
  CartItem,
  CategoryId,
  Product,
  ProductQuestion,
  Review,
  SortOption,
  StoreConfig,
} from './types/store';
import {
  DEFAULT_STORE_CONFIG,
  STORE_COUPON,
  STORE_COUPON_PERCENT,
  STORE_WHATSAPP_DISPLAY,
  categories,
  formatBRL,
  getKitDiscountRate,
  products as baseProducts,
} from './data/products';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { ProductCard } from './components/ProductCard';
import { ProductDetail } from './components/ProductDetail';
import { ReviewsSection } from './components/ReviewsSection';
import { CartDrawer } from './components/CartDrawer';
import {
  CepModal,
  FavoritesDrawer,
  WhatsAppModal,
} from './components/Modals';
import { Footer } from './components/Footer';

interface ToastState {
  id: number;
  message: string;
  variant: 'success' | 'info' | 'error';
}

interface FlyingCartToken {
  id: number;
  startX: number;
  startY: number;
  deltaX: number;
  deltaY: number;
  active: boolean;
}

const STORAGE_KEYS = {
  cart: 'achadinhos_cart_v2',
  favorites: 'achadinhos_favs_v2',
  cep: 'achadinhos_cep_v2',
  coupon: 'achadinhos_coupon_v2',
  config: 'achadinhos_config_v1',
  customImages: 'achadinhos_custom_imgs_v1',
  reviews: 'achadinhos_reviews_v1',
  questions: 'achadinhos_questions_v1',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    null,
  );

  const [cart, setCart] = useState<CartItem[]>(() =>
    readJson<CartItem[]>(STORAGE_KEYS.cart, []),
  );
  const [favorites, setFavorites] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.favorites, []),
  );
  const [savedCep, setSavedCep] = useState<string>(() =>
    readJson<string>(STORAGE_KEYS.cep, ''),
  );
  const [couponApplied, setCouponApplied] = useState<boolean>(() =>
    readJson<boolean>(STORAGE_KEYS.coupon, false),
  );
  const [storeConfig] = useState<StoreConfig>(() => {
    const saved = readJson<StoreConfig>(
      STORAGE_KEYS.config,
      DEFAULT_STORE_CONFIG,
    );
    const digits = (saved.whatsapp || '').replace(/\D/g, '');
    if (!digits || digits === '5511999999999' || digits === '5511926745301') {
      return { ...saved, whatsapp: DEFAULT_STORE_CONFIG.whatsapp };
    }
    return saved;
  });
  const [selectedInstallments, setSelectedInstallments] = useState<number>(10);
  const [customImages, setCustomImages] = useState<Record<string, string[]>>(
    () => readJson<Record<string, string[]>>(STORAGE_KEYS.customImages, {}),
  );
  const [customReviews, setCustomReviews] = useState<Record<string, Review[]>>(
    () => readJson<Record<string, Review[]>>(STORAGE_KEYS.reviews, {}),
  );
  const [customQuestions, setCustomQuestions] = useState<
    Record<string, ProductQuestion[]>
  >(() =>
    readJson<Record<string, ProductQuestion[]>>(STORAGE_KEYS.questions, {}),
  );

  const [cartOpen, setCartOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [cepModalOpen, setCepModalOpen] = useState(false);
  const [waModalOpen, setWaModalOpen] = useState(false);
  const [waMessage, setWaMessage] = useState('');
  const [cartPulseKey, setCartPulseKey] = useState(0);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [flyingTokens, setFlyingTokens] = useState<FlyingCartToken[]>([]);

  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      /* ignore quota */
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.favorites,
        JSON.stringify(favorites),
      );
    } catch {
      /* ignore quota */
    }
  }, [favorites]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cep, JSON.stringify(savedCep));
    } catch {
      /* ignore quota */
    }
  }, [savedCep]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.coupon,
        JSON.stringify(couponApplied),
      );
    } catch {
      /* ignore quota */
    }
  }, [couponApplied]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.config,
        JSON.stringify(storeConfig),
      );
    } catch {
      /* ignore quota */
    }
  }, [storeConfig]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.customImages,
        JSON.stringify(customImages),
      );
    } catch {
      /* ignore quota */
    }
  }, [customImages]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.reviews,
        JSON.stringify(customReviews),
      );
    } catch {
      /* ignore quota */
    }
  }, [customReviews]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.questions,
        JSON.stringify(customQuestions),
      );
    } catch {
      /* ignore quota */
    }
  }, [customQuestions]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback(
    (
      message: string,
      variant: 'success' | 'info' | 'error' = 'success',
    ) => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now(), message, variant });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 3000);
    },
    [],
  );

  // Merge merchant-uploaded primary image when available
  const products: Product[] = useMemo(
    () =>
      baseProducts.map((p) => {
        const uploads = customImages[p.id];
        if (uploads && uploads.length > 0) {
          return { ...p, primaryImage: uploads[0] };
        }
        return p;
      }),
    [customImages],
  );

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === selectedProductId) ?? null,
    [products, selectedProductId],
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const catMatch =
        selectedCategory === 'all'
          ? true
          : selectedCategory === 'flash'
            ? p.isFlash
            : p.category === selectedCategory;
      const searchMatch = q
        ? `${p.name} ${p.brand} ${p.categoryLabel} ${p.subtitle}`
            .toLowerCase()
            .includes(q)
        : true;
      return catMatch && searchMatch;
    });

    switch (sortBy) {
      case 'price_asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price_desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'discount':
        return [...list].sort(
          (a, b) =>
            (b.oldPrice - b.price) / b.oldPrice -
            (a.oldPrice - a.price) / a.oldPrice,
        );
      case 'best_sellers':
        return [...list].sort((a, b) => b.soldCount - a.soldCount);
      default:
        return list;
    }
  }, [products, selectedCategory, searchQuery, sortBy]);

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.qty, 0),
    [cart],
  );

  const cartTotals = useMemo(() => {
    let gross = 0;
    let kitOff = 0;
    const lines: string[] = [];

    cart.forEach((item) => {
      const prod = products.find((p) => p.id === item.id);
      if (!prod) return;
      const lineGross = prod.price * item.qty;
      const lineKit = lineGross * getKitDiscountRate(item.qty);
      gross += lineGross;
      kitOff += lineKit;
      lines.push(
        `• ${item.qty}x ${prod.shortName} (${item.color}) — ${formatBRL(lineGross - lineKit)}`,
      );
    });

    const afterKit = gross - kitOff;
    const couponOff = couponApplied ? afterKit * STORE_COUPON_PERCENT : 0;
    const totalCard = Math.max(0, afterKit - couponOff);

    return {
      gross,
      kitOff,
      couponOff,
      totalCard,
      lines,
    };
  }, [cart, products, couponApplied]);

  const launchFlyToCart = useCallback((sourceEl: HTMLElement | null) => {
    const prefersReduced = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const targetEl = document.getElementById('header-cart-btn');

    if (prefersReduced || !sourceEl || !targetEl) {
      setCartPulseKey((k) => k + 1);
      return;
    }

    const srcRect = sourceEl.getBoundingClientRect();
    const tgtRect = targetEl.getBoundingClientRect();
    const startX = srcRect.left + srcRect.width / 2 - 14;
    const startY = srcRect.top + srcRect.height / 2 - 14;
    const endX = tgtRect.left + tgtRect.width / 2 - 14;
    const endY = tgtRect.top + tgtRect.height / 2 - 14;

    const id = Date.now() + Math.random();
    setFlyingTokens((prev) => [
      ...prev,
      {
        id,
        startX,
        startY,
        deltaX: endX - startX,
        deltaY: endY - startY,
        active: false,
      },
    ]);

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setFlyingTokens((prev) =>
          prev.map((tok) => (tok.id === id ? { ...tok, active: true } : tok)),
        );
      });
    });

    window.setTimeout(() => {
      setFlyingTokens((prev) => prev.filter((tok) => tok.id !== id));
      setCartPulseKey((k) => k + 1);
    }, 620);
  }, []);

  const addToCart = useCallback(
    (
      product: Product,
      color?: string,
      qty = 1,
      sourceEl: HTMLElement | null = null,
      openDrawerAfter = false,
    ) => {
      const chosenColor = color || product.colorOptions[0] || 'Padrão';
      setCart((prev) => {
        const idx = prev.findIndex(
          (i) => i.id === product.id && i.color === chosenColor,
        );
        if (idx >= 0) {
          return prev.map((i, k) =>
            k === idx ? { ...i, qty: i.qty + qty } : i,
          );
        }
        return [...prev, { id: product.id, color: chosenColor, qty }];
      });

      launchFlyToCart(sourceEl);
      showToast(`${product.shortName} adicionado à sacola!`, 'success');

      if (openDrawerAfter) {
        window.setTimeout(() => setCartOpen(true), 220);
      }
    },
    [launchFlyToCart, showToast],
  );

  const handleUpdateQty = (id: string, color: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id && i.color === color ? { ...i, qty: i.qty + delta } : i,
        )
        .filter((i) => i.qty > 0),
    );
  };

  const handleRemoveItem = (id: string, color: string) => {
    setCart((prev) => prev.filter((i) => !(i.id === id && i.color === color)));
    showToast('Item removido da sacola.', 'info');
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      showToast(
        exists ? 'Removido dos favoritos.' : 'Salvo nos seus favoritos!',
        'info',
      );
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const handleApplyCoupon = (code: string) => {
    if (code.trim().toUpperCase() === STORE_COUPON) {
      setCouponApplied(true);
      showToast(`Cupom ${STORE_COUPON} aplicado: 10% OFF extra!`, 'success');
      return true;
    }
    showToast(`Cupom inválido. Use ${STORE_COUPON} para 10% OFF.`, 'error');
    return false;
  };

  const buildCartWhatsAppMessage = () => {
    const lines = [
      'Olá! Quero finalizar meu pedido na *Achadinhos em Oferta*:',
      '',
      ...cartTotals.lines,
    ];
    if (cartTotals.kitOff > 0) {
      lines.push(`Desconto progressivo (Kit): -${formatBRL(cartTotals.kitOff)}`);
    }
    if (cartTotals.couponOff > 0) {
      lines.push(
        `Cupom ${STORE_COUPON} (10%): -${formatBRL(cartTotals.couponOff)}`,
      );
    }
    if (savedCep) {
      lines.push(`CEP para envio: ${savedCep}`);
    }
    const instText =
      selectedInstallments === 1
        ? `1x de ${formatBRL(cartTotals.totalCard)} (à vista)`
        : `${selectedInstallments}x de ${formatBRL(cartTotals.totalCard / selectedInstallments)} sem juros`;
    lines.push('');
    lines.push(`*Total:* ${formatBRL(cartTotals.totalCard)}`);
    lines.push(`*Parcelamento escolhido:* ${instText}`);
    return lines.join('\n');
  };

  const handleOpenWhatsAppCart = () => {
    setCartOpen(false);
    setWaMessage(buildCartWhatsAppMessage());
    setWaModalOpen(true);
  };

  const handleOpenWhatsAppSingle = (
    product: Product,
    color: string,
    qty: number,
    totalCard: number,
    installments: number,
  ) => {
    const instText =
      installments === 1
        ? `1x de ${formatBRL(totalCard)} (à vista)`
        : `${installments}x de ${formatBRL(totalCard / installments)} sem juros`;
    const msg = [
      'Olá! Tenho interesse neste produto da *Achadinhos em Oferta*:',
      '',
      `• ${qty}x ${product.name} (${color})`,
      savedCep ? `CEP para envio: ${savedCep}` : '',
      '',
      `*Total:* ${formatBRL(totalCard)}`,
      `*Parcelamento escolhido:* ${instText}`,
    ]
      .filter(Boolean)
      .join('\n');
    setWaMessage(msg);
    setWaModalOpen(true);
  };

  const handleSelectProduct = (id: string) => {
    setSelectedProductId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => {
    setSelectedProductId(null);
    setSelectedCategory('all');
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (cat: CategoryId) => {
    setSelectedCategory(cat);
    setSelectedProductId(null);
    window.setTimeout(() => {
      document
        .getElementById('catalogo')
        ?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleJumpToReviews = () => {
    setSelectedProductId(null);
    window.setTimeout(() => {
      document
        .getElementById('avaliacoes')
        ?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const handleAddCustomImage = (productId: string, dataUrl: string) => {
    setCustomImages((prev) => ({
      ...prev,
      [productId]: [dataUrl, ...(prev[productId] ?? [])].slice(0, 6),
    }));
  };

  const handleRemoveCustomImage = (productId: string, index: number) => {
    setCustomImages((prev) => ({
      ...prev,
      [productId]: (prev[productId] ?? []).filter((_, i) => i !== index),
    }));
    showToast('Foto removida da galeria.', 'info');
  };

  const handleSubmitReview = (productId: string, review: Review) => {
    setCustomReviews((prev) => ({
      ...prev,
      [productId]: [review, ...(prev[productId] ?? [])],
    }));
  };

  const handleSubmitQuestion = (productId: string, question: string) => {
    setCustomQuestions((prev) => ({
      ...prev,
      [productId]: [
        {
          id: `q-user-${Date.now()}`,
          question,
          askedAt: 'Agora mesmo',
        },
        ...(prev[productId] ?? []),
      ],
    }));
  };

  const activeCategoryName =
    categories.find((c) => c.id === selectedCategory)?.name ??
    'Todos os achados';

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6FA] text-[#0F172A]">
      <Header
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        allProducts={products}
        onSelectProduct={handleSelectProduct}
        onGoHome={handleGoHome}
        onJumpToReviews={handleJumpToReviews}
        onOpenCepModal={() => setCepModalOpen(true)}
        cepLabel={savedCep ? `CEP ${savedCep}` : 'Informar CEP'}
        favoritesCount={favorites.length}
        onOpenFavorites={() => setFavoritesOpen(true)}
        cartCount={cartCount}
        cartPulseKey={cartPulseKey}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        {selectedProduct ? (
          <ProductDetail
            product={selectedProduct}
            customImages={customImages[selectedProduct.id] ?? []}
            onAddCustomImage={handleAddCustomImage}
            onRemoveCustomImage={handleRemoveCustomImage}
            savedCep={savedCep}
            onSaveCep={setSavedCep}
            isFavorite={favorites.includes(selectedProduct.id)}
            onToggleFavorite={handleToggleFavorite}
            onBack={() => setSelectedProductId(null)}
            onBuyNow={(prod, color, qty, sourceEl) =>
              addToCart(prod, color, qty, sourceEl, true)
            }
            onAddToCart={(prod, color, qty, sourceEl) =>
              addToCart(prod, color, qty, sourceEl, false)
            }
            onOpenWhatsAppSingle={handleOpenWhatsAppSingle}
            customReviews={customReviews[selectedProduct.id] ?? []}
            onSubmitReview={handleSubmitReview}
            customQuestions={customQuestions[selectedProduct.id] ?? []}
            onSubmitQuestion={handleSubmitQuestion}
            onShowToast={showToast}
          />
        ) : (
          <>
            <HeroBanner
              featuredProduct={products[0]}
              onSelectProduct={handleSelectProduct}
              onBuyFeatured={(prod, sourceEl) =>
                addToCart(prod, prod.colorOptions[0], 1, sourceEl, false)
              }
              onShowFlash={() => handleSelectCategory('flash')}
              onJumpToReviews={handleJumpToReviews}
            />

            {/* 4 Brand Seals Strip */}
            <section
              aria-label="Selos de confiança da loja"
              className="max-w-7xl mx-auto px-4 pt-5"
            >
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  {
                    icon: ShieldCheck,
                    title: 'Garantia Achadinhos',
                    desc: '7 dias para troca garantida',
                  },
                  {
                    icon: BadgeCheck,
                    title: 'Originais Lacrados',
                    desc: 'Conferidos antes do envio',
                  },
                  {
                    icon: Clock,
                    title: 'Rastreio em 24h úteis',
                    desc: 'Estoque pronto no Brasil',
                  },
                  {
                    icon: Zap,
                    title: 'Até 10x sem juros',
                    desc: 'Pedido direto no WhatsApp',
                  },
                ].map((seal) => {
                  const Icon = seal.icon;
                  return (
                    <div
                      key={seal.title}
                      className="rounded-2xl bg-white border border-[#E2E8F0] px-3.5 py-3 flex items-center gap-3"
                    >
                      <span className="w-9 h-9 rounded-xl bg-[#10B981]/10 text-[#059669] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-[13px] font-bold text-[#0F172A] leading-tight">
                          {seal.title}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">
                          {seal.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Symmetric 8-Product Grid (4 cols desktop / 2 cols mobile) */}
            <section
              id="catalogo"
              aria-label="Vitrine de ofertas"
              className="max-w-7xl mx-auto px-4 pt-8 pb-4"
            >
              <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
                    Vitrine selecionada
                  </p>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] mt-0.5">
                    {activeCategoryName}
                    <span className="ml-2 text-sm font-semibold text-slate-400 tabular-nums">
                      ({filteredProducts.length})
                    </span>
                  </h2>
                </div>

                <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 bg-white border border-[#E2E8F0] rounded-xl px-3 h-9">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#F97316]" aria-hidden="true" />
                  <span className="hidden sm:inline">Ordenar:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="Ordenar produtos"
                    className="bg-transparent text-[#0F172A] font-bold focus:outline-none cursor-pointer"
                  >
                    <option value="relevance">Relevância</option>
                    <option value="best_sellers">Mais vendidos</option>
                    <option value="discount">Maior desconto</option>
                    <option value="price_asc">Menor preço</option>
                    <option value="price_desc">Maior preço</option>
                  </select>
                </label>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="bg-white rounded-3xl border border-[#E2E8F0] py-14 px-6 text-center space-y-3">
                  <p className="text-base font-bold text-[#0F172A]">
                    Nenhum achado encontrado para essa busca.
                  </p>
                  <button
                    type="button"
                    onClick={handleGoHome}
                    className="px-5 py-2.5 rounded-xl bg-[#0F172A] text-white text-xs font-bold hover:bg-[#1E293B]"
                  >
                    Mostrar todos os 8 produtos
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isFavorite={favorites.includes(product.id)}
                      onToggleFavorite={handleToggleFavorite}
                      onSelect={handleSelectProduct}
                      onAddToCart={(prod, sourceEl) =>
                        addToCart(prod, prod.colorOptions[0], 1, sourceEl, false)
                      }
                    />
                  ))}
                </div>
              )}

              {/* Requested spinning indicator */}
              <div className="mt-8 flex items-center justify-center gap-3 py-4 px-5 rounded-2xl bg-white border border-[#E2E8F0] max-w-sm mx-auto shadow-sm">
                <span
                  aria-hidden="true"
                  className="w-5 h-5 rounded-full border-2 border-[#E2E8F0] border-t-[#F97316] animate-spin shrink-0"
                />
                <span className="text-xs sm:text-sm font-bold text-[#0F172A]">
                  Procurando ofertas imperdíveis...
                </span>
              </div>
            </section>

            <ReviewsSection
              products={products}
              onSelectProduct={handleSelectProduct}
            />
          </>
        )}
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenCepModal={() => setCepModalOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Drawers & Modals */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        products={products}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        couponApplied={couponApplied}
        onApplyCoupon={handleApplyCoupon}
        onRemoveCoupon={() => {
          setCouponApplied(false);
          showToast('Cupom removido.', 'info');
        }}
        selectedInstallments={selectedInstallments}
        onChangeInstallments={setSelectedInstallments}
        onOpenWhatsAppCheckout={handleOpenWhatsAppCart}
      />

      <FavoritesDrawer
        open={favoritesOpen}
        onClose={() => setFavoritesOpen(false)}
        favorites={favorites}
        products={products}
        onToggleFavorite={handleToggleFavorite}
        onSelectProduct={handleSelectProduct}
      />

      <CepModal
        open={cepModalOpen}
        onClose={() => setCepModalOpen(false)}
        savedCep={savedCep}
        onSaveCep={(cep) => {
          setSavedCep(cep);
          showToast(`CEP ${cep} atualizado!`, 'success');
        }}
      />

      <WhatsAppModal
        open={waModalOpen}
        onClose={() => setWaModalOpen(false)}
        phoneNumber={storeConfig.whatsapp}
        message={waMessage}
        onCopySuccess={() =>
          showToast('Resumo do pedido copiado!', 'success')
        }
      />

      {/* Quick WhatsApp Floating Button */}
      <a
        href={`https://wa.me/${storeConfig.whatsapp}?text=${encodeURIComponent('Olá! Vim pelo site Achadinhos em Oferta e quero tirar uma dúvida.')}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chamar no WhatsApp ${STORE_WHATSAPP_DISPLAY}`}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 h-12 rounded-full bg-[#059669] hover:bg-[#047857] text-white font-bold text-xs sm:text-sm shadow-xl transition-transform hover:scale-105"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">Chamar no Zap</span>
      </a>

      {/* Fly-to-Cart animated tokens */}
      {flyingTokens.map((tok) => (
        <span
          key={tok.id}
          aria-hidden="true"
          className="fixed z-[80] pointer-events-none w-7 h-7 rounded-full bg-[#F97316] text-white flex items-center justify-center shadow-lg"
          style={{
            left: tok.startX,
            top: tok.startY,
            transform: tok.active
              ? `translate(${tok.deltaX}px, ${tok.deltaY}px) scale(0.35)`
              : 'translate(0px, 0px) scale(1)',
            opacity: tok.active ? 0.15 : 1,
            transition:
              'transform 0.58s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.58s ease',
          }}
        >
          <ShoppingBag className="w-4 h-4" />
        </span>
      ))}

      {/* Toast Notifications (replaces alert/confirm) */}
      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-[90] px-4 py-2.5 rounded-2xl shadow-xl border text-xs sm:text-sm font-bold flex items-center gap-2 animate-fade-slide-up max-w-[92vw] ${
            toast.variant === 'error'
              ? 'bg-rose-600 border-rose-500 text-white'
              : toast.variant === 'info'
                ? 'bg-[#0F172A] border-slate-700 text-white'
                : 'bg-[#059669] border-emerald-500 text-white'
          }`}
        >
          {toast.variant === 'info' ? (
            <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
          <span className="truncate">{toast.message}</span>
        </div>
      )}
    </div>
  );
}

export default App;
