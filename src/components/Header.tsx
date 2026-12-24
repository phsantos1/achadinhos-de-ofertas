import { useEffect, useRef, useState } from 'react';
import {
  Heart,
  MapPin,
  Search,
  ShoppingBag,
  Star,
  Tag,
  X,
} from 'lucide-react';
import type { Category, CategoryId, Product } from '../types/store';
import { calcDiscountPercent, formatBRL } from '../data/products';
import { ProductArtwork } from './ProductArtwork';

interface HeaderProps {
  categories: Category[];
  selectedCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  allProducts: Product[];
  onSelectProduct: (productId: string) => void;
  onGoHome: () => void;
  onJumpToReviews: () => void;
  onOpenCepModal: () => void;
  cepLabel: string;
  favoritesCount: number;
  onOpenFavorites: () => void;
  cartCount: number;
  cartPulseKey: number;
  onOpenCart: () => void;
}

export function Header({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  allProducts,
  onSelectProduct,
  onGoHome,
  onJumpToReviews,
  onOpenCepModal,
  cepLabel,
  favoritesCount,
  onOpenFavorites,
  cartCount,
  cartPulseKey,
  onOpenCart,
}: HeaderProps) {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const trimmed = searchQuery.trim().toLowerCase();
  const suggestions = trimmed
    ? allProducts
        .filter((p) =>
          `${p.name} ${p.brand} ${p.categoryLabel} ${p.subtitle}`
            .toLowerCase()
            .includes(trimmed),
        )
        .slice(0, 5)
    : allProducts.slice(0, 4);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    const catalog = document.getElementById('catalogo');
    if (catalog) {
      catalog.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top announcement bar */}
      <div className="bg-[#0B1220] text-slate-200 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] sm:text-xs font-medium tracking-tight">
          <span className="inline-flex items-center gap-1.5 text-white">
            <Tag className="w-3.5 h-3.5 text-[#F97316]" aria-hidden="true" />
            <span>
              Use o cupom{' '}
              <strong className="font-bold text-[#F97316]">ACHADO10</strong> na
              sacola +{' '}
              <strong className="font-semibold text-[#10B981]">
                até 10x sem juros
              </strong>
            </span>
          </span>
          <span className="hidden sm:inline text-slate-500" aria-hidden="true">
            |
          </span>
          <span className="text-slate-300">
            Frete Grátis acima de{' '}
            <strong className="text-white tabular-nums">R$ 149,00</strong>
          </span>
        </div>
      </div>

      {/* Sticky Navy Header */}
      <header className="sticky top-0 z-40 bg-[#0F172A] text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center gap-3 md:gap-6">
            {/* Brand Logo */}
            <button
              type="button"
              onClick={onGoHome}
              className="flex items-center gap-2.5 shrink-0 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded-lg"
              aria-label="Achadinhos em Oferta - Página inicial"
            >
              <span className="w-9 h-9 rounded-xl bg-[#F97316] text-white flex items-center justify-center shadow-sm group-hover:bg-[#EA580C] transition-colors shrink-0">
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block text-[15px] sm:text-base font-extrabold tracking-tight text-white whitespace-nowrap">
                  Achadinhos
                </span>
                <span className="block text-[10px] sm:text-[11px] font-semibold text-[#F97316] tracking-wide uppercase whitespace-nowrap">
                  em Oferta
                </span>
              </span>
            </button>

            {/* Real-time Search Bar */}
            <div ref={searchBoxRef} className="relative flex-1 max-w-2xl">
              <form onSubmit={handleSubmit} className="relative">
                <input
                  type="search"
                  value={searchQuery}
                  onFocus={() => setShowSuggestions(true)}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    setShowSuggestions(true);
                  }}
                  placeholder="Buscar JBL, Stanley, Baseus, Xiaomi..."
                  aria-label="Buscar produtos na loja"
                  className="w-full h-10 sm:h-11 pl-4 pr-20 rounded-xl bg-white text-[#0F172A] placeholder:text-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-shadow"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Limpar busca"
                    className="absolute right-11 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="submit"
                  aria-label="Pesquisar"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white flex items-center justify-center transition-colors"
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>

              {showSuggestions && (
                <div className="absolute left-0 right-0 top-full mt-2 bg-white text-[#0F172A] rounded-2xl shadow-xl border border-[#E2E8F0] overflow-hidden z-50">
                  <div className="px-3.5 py-2 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between text-[11px] font-semibold text-slate-500">
                    <span>
                      {trimmed
                        ? `Resultados para "${searchQuery.trim()}"`
                        : 'Mais procurados agora'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowSuggestions(false)}
                      className="text-slate-400 hover:text-slate-700"
                    >
                      Fechar
                    </button>
                  </div>
                  {suggestions.length === 0 ? (
                    <div className="px-4 py-5 text-center text-sm text-slate-500">
                      Nenhum achado encontrado com esse termo.
                    </div>
                  ) : (
                    <ul className="divide-y divide-[#F1F5F9]">
                      {suggestions.map((p) => {
                        const off = calcDiscountPercent(p.oldPrice, p.price);
                        return (
                          <li key={p.id}>
                            <button
                              type="button"
                              onClick={() => {
                                setShowSuggestions(false);
                                onSelectProduct(p.id);
                              }}
                              className="w-full px-3.5 py-2.5 flex items-center gap-3 hover:bg-[#F8FAFC] transition-colors text-left"
                            >
                              <div className="w-11 h-11 rounded-lg bg-[#F1F5F9] border border-[#E2E8F0] p-1 shrink-0 overflow-hidden">
                                <ProductArtwork
                                  shape={p.shape}
                                  imageUrl={p.primaryImage}
                                  alt={p.shortName}
                                  idPrefix="srch"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-xs sm:text-sm font-semibold text-[#0F172A] truncate">
                                  {p.name}
                                </p>
                                <div className="flex items-center gap-2 mt-0.5 text-xs">
                                  <span className="font-bold text-[#0F172A] tabular-nums">
                                    {formatBRL(p.price)}
                                  </span>
                                  {off > 0 && (
                                    <span className="font-bold text-[#059669] tabular-nums">
                                      {off}% OFF
                                    </span>
                                  )}
                                  <span className="text-slate-400 hidden sm:inline">
                                    · {p.categoryLabel}
                                  </span>
                                </div>
                              </div>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}
            </div>

            {/* Right Header Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onOpenCepModal}
                className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
              >
                <MapPin className="w-4 h-4 text-[#F97316]" aria-hidden="true" />
                <span>{cepLabel}</span>
              </button>

              <button
                type="button"
                onClick={onJumpToReviews}
                className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
              >
                <Star
                  className="w-4 h-4 text-[#F97316] fill-[#F97316]"
                  aria-hidden="true"
                />
                <span>Avaliações</span>
              </button>

              <button
                type="button"
                onClick={onOpenFavorites}
                aria-label={`Favoritos (${favoritesCount})`}
                className="relative inline-flex items-center justify-center w-10 h-10 rounded-xl text-slate-200 hover:text-white hover:bg-white/10 transition-colors shrink-0"
              >
                <Heart className="w-5 h-5" aria-hidden="true" />
                {favoritesCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {favoritesCount}
                  </span>
                )}
              </button>

              <button
                id="header-cart-btn"
                type="button"
                onClick={onOpenCart}
                aria-label={`Abrir sacola com ${cartCount} itens`}
                className="relative inline-flex items-center gap-2 px-3 sm:px-4 h-10 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 shadow-sm"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Sacola</span>
                <span
                  key={cartPulseKey}
                  className={`min-w-[20px] h-5 px-1.5 rounded-full bg-[#0F172A] text-white text-[11px] font-extrabold flex items-center justify-center tabular-nums ${
                    cartPulseKey > 0 ? 'animate-cart-pulse' : ''
                  }`}
                >
                  {cartCount}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Clickable Category Navigation Bar */}
        <nav
          aria-label="Categorias da loja"
          className="bg-white border-b border-[#E2E8F0] text-[#0F172A]"
        >
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center gap-1.5 py-2 overflow-x-auto no-scrollbar">
              {categories.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#0F172A] text-white shadow-sm'
                        : 'text-slate-600 hover:text-[#0F172A] hover:bg-[#F1F5F9]'
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
