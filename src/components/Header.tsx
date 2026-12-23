import { useMemo, useRef, useState, useEffect } from 'react';
import {
  Search,
  ShoppingCart,
  MapPin,
  Heart,
  X,
  ArrowLeft,
} from 'lucide-react';
import type { CategoryId, Product, ShippingQuote } from '../types/store';
import { categories, formatBRL, calcDiscountPercent } from '../data/products';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  cartCount: number;
  favoritesCount: number;
  shippingQuote: ShippingQuote | null;
  products: Product[];
  isProductView: boolean;
  onGoHome: () => void;
  onOpenProduct: (id: string) => void;
  onOpenCart: () => void;
  onOpenFavorites: () => void;
  onOpenCepModal: () => void;
  onScrollToReviews: () => void;
}

export function Header({
  searchQuery,
  onSearchChange,
  activeCategory,
  onSelectCategory,
  cartCount,
  favoritesCount,
  shippingQuote,
  products,
  isProductView,
  onGoHome,
  onOpenProduct,
  onOpenCart,
  onOpenFavorites,
  onOpenCepModal,
  onScrollToReviews,
}: HeaderProps) {
  const [searchFocused, setSearchFocused] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q),
      )
      .slice(0, 5);
  }, [searchQuery, products]);

  const showSuggestions = searchFocused && searchQuery.trim().length > 0;

  return (
    <header className="sticky top-0 z-40 bg-[#ffe600] border-b border-black/10">
      {/* Main row */}
      <div className="max-w-[1200px] mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center gap-3 sm:gap-6">
        {/* Left: Back (mobile PDP) + Wordmark */}
        <div className="flex items-center gap-2 shrink-0">
          {isProductView && (
            <button
              type="button"
              onClick={onGoHome}
              aria-label="Voltar para a página inicial"
              className="md:hidden w-9 h-9 rounded-md flex items-center justify-center text-[#1a1a1a] hover:bg-black/5 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              onGoHome();
              onSelectCategory('all');
            }}
            className="text-left whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e56c5] rounded"
          >
            <span className="text-[17px] sm:text-[20px] font-bold tracking-tight text-[#1a1a1a]">
              achadinhos
            </span>
          </button>
        </div>

        {/* Center: Prominent marketplace search bar */}
        <div ref={searchWrapRef} className="relative flex-1 max-w-[600px]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSearchFocused(false);
              if (isProductView) onGoHome();
            }}
            className="flex items-center bg-white rounded-sm shadow-[0_1px_2px_rgba(0,0,0,0.12)] focus-within:ring-2 focus-within:ring-[#1e56c5]"
          >
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar produtos, marcas e ofertas..."
              aria-label="Buscar produtos, marcas e ofertas"
              className="flex-1 min-w-0 h-9 sm:h-10 px-3 sm:px-4 text-[13px] sm:text-[14px] text-[#1a1a1a] placeholder:text-[#767676] bg-transparent focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Limpar busca"
                className="p-1.5 text-[#767676] hover:text-[#1a1a1a] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <span className="w-px h-5 bg-[#e5e5e5]" aria-hidden="true" />
            <button
              type="submit"
              aria-label="Pesquisar"
              className="h-9 sm:h-10 px-3 sm:px-3.5 text-[#555555] hover:text-[#1a1a1a] transition-colors flex items-center justify-center"
            >
              <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </button>
          </form>

          {/* Instant suggestions dropdown */}
          {showSuggestions && (
            <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-[#e5e5e5] rounded-md shadow-lg overflow-hidden z-50">
              {suggestions.length === 0 ? (
                <div className="px-4 py-3 text-[13px] text-[#666666]">
                  Nenhum produto encontrado para &ldquo;{searchQuery}&rdquo;.
                </div>
              ) : (
                <ul className="divide-y divide-[#f0f0f0]">
                  {suggestions.map((item) => {
                    const discount = calcDiscountPercent(item.oldPrice, item.price);
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setSearchFocused(false);
                            onOpenProduct(item.id);
                          }}
                          className="w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#f5f5f5] transition-colors"
                        >
                          <div className="min-w-0">
                            <p className="text-[13px] font-medium text-[#1a1a1a] truncate">
                              {item.name}
                            </p>
                            <p className="text-[12px] text-[#666666]">
                              {item.brand} · {item.categoryLabel}
                            </p>
                          </div>
                          <div className="text-right shrink-0 tabular-nums">
                            <span className="text-[13px] font-semibold text-[#1a1a1a] block">
                              {formatBRL(item.price)}
                            </span>
                            {discount > 0 && (
                              <span className="text-[11px] font-medium text-[#008744]">
                                {discount}% OFF
                              </span>
                            )}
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

        {/* Right: Favorites + Cart */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenFavorites}
            aria-label="Abrir favoritos"
            className="relative h-9 px-2 sm:px-2.5 rounded-md flex items-center gap-1.5 text-[#1a1a1a] hover:bg-black/5 transition-colors whitespace-nowrap shrink-0"
          >
            <Heart className="w-[18px] h-[18px]" />
            <span className="hidden lg:inline text-[13px] font-medium">Favoritos</span>
            {favoritesCount > 0 && (
              <span className="text-[11px] font-semibold text-[#1a1a1a] tabular-nums">
                ({favoritesCount})
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Abrir carrinho"
            className="relative h-9 px-2.5 sm:px-3 rounded-md flex items-center gap-1.5 text-[#1a1a1a] hover:bg-black/5 transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingCart className="w-[18px] h-[18px]" />
            <span className="hidden sm:inline text-[13px] font-medium">Carrinho</span>
            <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#1e56c5] text-white text-[11px] font-semibold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Sub-navigation bar (desktop) */}
      <div className="hidden md:block max-w-[1200px] mx-auto px-6 h-10">
        <div className="h-full flex items-center justify-between gap-6">
          {/* CEP selector */}
          <button
            type="button"
            onClick={onOpenCepModal}
            className="flex items-center gap-1.5 text-[12px] text-[#333333] hover:text-[#1a1a1a] transition-colors whitespace-nowrap shrink-0"
          >
            <MapPin className="w-4 h-4 shrink-0" />
            {shippingQuote ? (
              <span className="tabular-nums">
                Enviar para <strong>{shippingQuote.cep}</strong> ({shippingQuote.cityHint})
              </span>
            ) : (
              <span>Informe seu CEP</span>
            )}
          </button>

          {/* Category links */}
          <nav
            aria-label="Categorias"
            className="flex items-center gap-5 overflow-x-auto no-scrollbar"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id && !isProductView;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat.id);
                    if (isProductView) onGoHome();
                  }}
                  className={`text-[13px] whitespace-nowrap shrink-0 pb-0.5 transition-colors ${
                    isActive
                      ? 'font-semibold text-[#1a1a1a] border-b-2 border-[#1a1a1a]'
                      : 'text-[#3a3a3a] hover:text-[#1a1a1a]'
                  }`}
                >
                  {cat.name === 'Todos os produtos' ? 'Início' : cat.name}
                </button>
              );
            })}
          </nav>

          {/* Secondary utility link */}
          <button
            type="button"
            onClick={() => {
              if (isProductView) {
                onGoHome();
                setTimeout(onScrollToReviews, 80);
              } else {
                onScrollToReviews();
              }
            }}
            className="text-[12px] text-[#333333] hover:text-[#1a1a1a] hover:underline whitespace-nowrap shrink-0"
          >
            Avaliações
          </button>
        </div>
      </div>
    </header>
  );
}
