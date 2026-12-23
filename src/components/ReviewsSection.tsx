import { Star, CheckCircle2 } from 'lucide-react';
import type { Product } from '../types/store';

interface ReviewsSectionProps {
  products: Product[];
  onOpenProduct: (id: string) => void;
}

export function ReviewsSection({ products, onOpenProduct }: ReviewsSectionProps) {
  const allReviews = products.flatMap((p) =>
    p.reviews.map((r) => ({
      ...r,
      productId: p.id,
      productName: p.shortName,
    })),
  );

  const totalReviews = products.reduce((sum, p) => sum + p.reviewsCount, 0);
  const distribution: [number, number][] = [
    [5, 87],
    [4, 9],
    [3, 2],
    [2, 1],
    [1, 1],
  ];

  return (
    <section
      id="reviews-section"
      className="bg-white border border-[#e5e5e5] rounded-lg p-5 sm:p-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#efefef]">
        <div>
          <h2 className="text-[20px] sm:text-[22px] font-semibold text-[#1a1a1a]">
            Opiniões de quem comprou
          </h2>
          <p className="text-[13px] text-[#666666] mt-0.5 tabular-nums">
            {totalReviews} avaliações verificadas · +1.240 pedidos enviados para todo o Brasil
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
        {/* Rating summary column */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center gap-4">
            <span className="text-[48px] font-semibold text-[#1a1a1a] leading-none tabular-nums">
              4.9
            </span>
            <div className="space-y-1">
              <div className="flex items-center gap-0.5" aria-label="4,9 de 5 estrelas">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    className="w-4 h-4 fill-[#1e56c5] text-[#1e56c5]"
                  />
                ))}
              </div>
              <p className="text-[13px] text-[#666666] tabular-nums">
                98% recomendam a loja
              </p>
            </div>
          </div>

          <div className="space-y-2">
            {distribution.map(([stars, pct]) => (
              <div
                key={stars}
                className="flex items-center gap-3 text-[12px] text-[#555555] tabular-nums"
              >
                <span className="w-8 shrink-0 flex items-center gap-1">
                  {stars} <Star className="w-3 h-3 fill-[#9ca3af] text-[#9ca3af]" />
                </span>
                <div className="flex-1 h-1.5 rounded-full bg-[#e5e5e5] overflow-hidden">
                  <div
                    className="h-full bg-[#1e56c5] rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-8 text-right shrink-0">{pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Review items */}
        <div className="lg:col-span-8 divide-y divide-[#efefef]">
          {allReviews.slice(0, 6).map((rev) => (
            <article key={rev.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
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

              <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#666666]">
                <div className="flex items-center gap-2">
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

                <button
                  type="button"
                  onClick={() => onOpenProduct(rev.productId)}
                  className="text-[#1e56c5] hover:underline font-medium"
                >
                  {rev.productName}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
