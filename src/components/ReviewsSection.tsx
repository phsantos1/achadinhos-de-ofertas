import { BadgeCheck, Star } from 'lucide-react';
import type { Product } from '../types/store';

interface ReviewsSectionProps {
  products: Product[];
  onSelectProduct: (id: string) => void;
}

export function ReviewsSection({
  products,
  onSelectProduct,
}: ReviewsSectionProps) {
  const featuredReviews = products
    .flatMap((p) =>
      p.reviews.slice(0, 1).map((rev) => ({
        ...rev,
        productId: p.id,
        productName: p.shortName,
      })),
    )
    .slice(0, 4);

  return (
    <section
      id="avaliacoes"
      aria-label="Avaliações de clientes"
      className="max-w-7xl mx-auto px-4 py-10"
    >
      <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
              Prova social real
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] mt-1">
              Quem já garantiu seu achado recomenda
            </h2>
          </div>
          <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
            <Star
              className="w-5 h-5 text-[#F97316] fill-[#F97316]"
              aria-hidden="true"
            />
            <span className="tabular-nums">4,9 / 5,0</span>
            <span className="text-xs font-medium text-slate-500">
              · +1.000 avaliações verificadas
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredReviews.map((rev) => (
            <article
              key={rev.id}
              className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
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
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#059669]">
                    <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    Compra verificada
                  </span>
                </div>

                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                  “{rev.text}”
                </p>
              </div>

              <div className="pt-2.5 border-t border-[#E2E8F0] space-y-1">
                <p className="text-xs font-bold text-[#0F172A]">{rev.author}</p>
                <p className="text-[11px] text-slate-500">{rev.city}</p>
                <button
                  type="button"
                  onClick={() => onSelectProduct(rev.productId)}
                  className="text-[11px] font-semibold text-[#F97316] hover:underline pt-0.5 block text-left"
                >
                  Produto: {rev.productName}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
