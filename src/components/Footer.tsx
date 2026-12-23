import type { CategoryId } from '../types/store';

interface FooterProps {
  onSelectCategory: (cat: CategoryId) => void;
  onOpenCepModal: () => void;
  onScrollToReviews: () => void;
}

export function Footer({
  onSelectCategory,
  onOpenCepModal,
  onScrollToReviews,
}: FooterProps) {
  return (
    <footer className="bg-white border-t border-[#e5e5e5] mt-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-[13px]">
          <div className="col-span-2 sm:col-span-1 space-y-2">
            <p className="text-[16px] font-bold text-[#1a1a1a] tracking-tight">
              achadinhos
            </p>
            <p className="text-[12px] text-[#666666] leading-relaxed">
              Loja online com seleção de áudio, térmicos, smartwatches, perfumaria e acessórios originais.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-[#1a1a1a]">Categorias</h3>
            <ul className="space-y-1.5 text-[#555555]">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('audio')}
                  className="hover:text-[#1e56c5] hover:underline"
                >
                  Áudio e fones
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('termicos')}
                  className="hover:text-[#1e56c5] hover:underline"
                >
                  Copos térmicos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('smartwatches')}
                  className="hover:text-[#1e56c5] hover:underline"
                >
                  Smartwatches
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('perfumaria')}
                  className="hover:text-[#1e56c5] hover:underline"
                >
                  Perfumaria
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('casa')}
                  className="hover:text-[#1e56c5] hover:underline"
                >
                  Casa e banho
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-[#1a1a1a]">Atendimento</h3>
            <ul className="space-y-1.5 text-[#555555]">
              <li>
                <button
                  type="button"
                  onClick={onOpenCepModal}
                  className="hover:text-[#1e56c5] hover:underline"
                >
                  Prazo e cálculo de frete
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onScrollToReviews}
                  className="hover:text-[#1e56c5] hover:underline"
                >
                  Avaliações de clientes
                </button>
              </li>
              <li className="text-[#666666]">Garantia e trocas em até 7 dias</li>
              <li className="text-[#666666]">Envio para todo o Brasil</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-[#1a1a1a]">Pagamento</h3>
            <p className="text-[#555555] leading-relaxed text-[12px]">
              Pix (5% de desconto) · Cartão de crédito em até 4x sem juros · Cupom{' '}
              <strong className="text-[#1a1a1a]">ACHADO10</strong> na sacola.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-[#efefef] flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-[#767676]">
          <p>© 2026 Achadinhos em Oferta. Todos os direitos reservados.</p>
          <p>Produtos novos e lacrados com código de rastreio.</p>
        </div>
      </div>
    </footer>
  );
}
