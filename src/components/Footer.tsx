import {
  BadgeCheck,
  Clock,
  ShieldCheck,
  ShoppingBag,
  Zap,
} from 'lucide-react';
import type { CategoryId } from '../types/store';

interface FooterProps {
  onSelectCategory: (cat: CategoryId) => void;
  onOpenCepModal: () => void;
  onOpenCart: () => void;
}

export function Footer({
  onSelectCategory,
  onOpenCepModal,
  onOpenCart,
}: FooterProps) {
  return (
    <footer className="bg-[#0F172A] text-slate-300 mt-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#F97316] text-white flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-base font-extrabold text-white leading-tight">
                  Achadinhos em Oferta
                </p>
                <p className="text-[11px] font-semibold text-[#F97316] uppercase tracking-wider">
                  Curadoria verificada no Brasil
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Selecionamos produtos originais lacrados com pronta entrega,
              rastreio em até 24h úteis e parcelamento em até 10x sem juros.
              Pedidos direto pelo WhatsApp{' '}
              <strong className="text-white tabular-nums">
                (11) 93674-5301
              </strong>
              .
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Categorias
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              {(
                [
                  ['audio', 'Áudio & Fones'],
                  ['casa', 'Casa & Térmicos'],
                  ['smartwatches', 'Smartwatches'],
                  ['energia', 'Energia & MagSafe'],
                  ['perfumaria', 'Perfumaria'],
                ] as [CategoryId, string][]
              ).map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(id)}
                    className="hover:text-[#F97316] transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Compromissos da Loja
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <ShieldCheck
                  className="w-4 h-4 text-[#10B981] shrink-0"
                  aria-hidden="true"
                />
                <span>Garantia Achadinhos (7 dias para troca)</span>
              </li>
              <li className="flex items-center gap-2">
                <BadgeCheck
                  className="w-4 h-4 text-[#10B981] shrink-0"
                  aria-hidden="true"
                />
                <span>Originais Lacrados com nota</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock
                  className="w-4 h-4 text-[#F97316] shrink-0"
                  aria-hidden="true"
                />
                <span>Rastreio enviado em 24h úteis</span>
              </li>
              <li className="flex items-center gap-2">
                <Zap
                  className="w-4 h-4 text-[#10B981] shrink-0"
                  aria-hidden="true"
                />
                <span>Até 10x sem juros no cartão</span>
              </li>
            </ul>
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={onOpenCepModal}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition-colors"
              >
                Calcular frete
              </button>
              <button
                type="button"
                onClick={onOpenCart}
                className="px-3 py-1.5 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-xs font-bold text-white transition-colors"
              >
                Ver sacola
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} Achadinhos em Oferta. Todos os direitos reservados.</p>
          <p>Cupom ativo: ACHADO10 (+10% OFF na sacola)</p>
        </div>
      </div>
    </footer>
  );
}
