import React, {useMemo, useState} from 'react';
import {ArrowUpRight, Info, X} from 'lucide-react';
import {HISTORICAL_PRODUCTS, PRODUCT_LINES} from '../data/catalog';
import {assetUrl, navigateToSeoRoute, withBasePath} from '../seo';
import {HistoricalProduct, InquiryPurpose, TeaLineId} from '../types';

interface CatalogSectionProps {
  activeLine: TeaLineId;
  onSelectLine: (line: TeaLineId) => void;
  onInquireProduct: (productName: string, purpose: InquiryPurpose) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  activeLine,
  onSelectLine,
  onInquireProduct,
}) => {
  const [selectedProduct, setSelectedProduct] = useState<HistoricalProduct | null>(null);

  const currentLineMeta = useMemo(
    () => PRODUCT_LINES.find((l) => l.id === activeLine) || PRODUCT_LINES[0],
    [activeLine]
  );

  const lineProducts = useMemo(
    () => HISTORICAL_PRODUCTS.filter((p) => p.lineId === activeLine),
    [activeLine]
  );

  const handleSelectLine = (lineId: TeaLineId) => {
    onSelectLine(lineId);
    const meta = PRODUCT_LINES.find((l) => l.id === lineId);
    if (meta) {
      navigateToSeoRoute(`/productos/${meta.slug}`, 'productos');
    }
  };

  return (
    <section
      id="productos"
      aria-labelledby="catalogo-heading"
      className="bg-[#FAF7EB] py-20 md:py-24 px-6 md:px-10"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Editorial Heading matching Screenshot 2 */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1E5D0C]">
              Archivo de Líneas Productivas · PRODENPEX
            </p>
            <h2
              id="catalogo-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight leading-[0.94] text-[#0B2909] mt-2 text-balance"
            >
              CATÁLOGO HISTÓRICO.
              <br />
              <span className="text-[#1E5D0C]">TRES LÍNEAS DE TÉ.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm md:text-base text-[#0B2909]/75 leading-relaxed">
            Portafolio histórico de té verde peruano, té negro peruano e infusiones elaborado en
            Huayopata. La disponibilidad vigente de cada presentación se confirma previa consulta.
          </p>
        </div>

        {/* 3 Visual Line Overview Cards (Preserving Screenshot 2 Card Style) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {PRODUCT_LINES.map((line) => {
            const isSelected = line.id === activeLine;
            return (
              <a
                key={line.id}
                href={withBasePath(`/productos/${line.slug}`)}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectLine(line.id);
                }}
                aria-current={isSelected ? 'page' : undefined}
                className={`group block relative aspect-[4/3] w-full overflow-hidden rounded-lg cursor-pointer bg-[#092808] border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC100] ${
                  isSelected
                    ? 'border-[#EAC100] ring-2 ring-[#092808]/20'
                    : 'border-transparent hover:border-[#1E5D0C]'
                }`}
              >
                <img
                  src={assetUrl(line.coverImage)}
                  alt={line.name}
                  width={1200}
                  height={896}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#061C05]/92 via-[#061C05]/35 to-transparent"
                  aria-hidden="true"
                />

                <span
                  className={`absolute top-4 right-4 w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                    isSelected
                      ? 'bg-[#EAC100] text-[#092808] border-[#EAC100]'
                      : 'border-white/40 bg-black/20 text-white group-hover:bg-[#EAC100] group-hover:text-[#092808]'
                  }`}
                  aria-hidden="true"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </span>

                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#EAC100]">
                    {line.numberLabel}
                  </p>
                  <h3 className="font-display text-2xl md:text-3xl font-extrabold uppercase mt-1">
                    {line.name}
                  </h3>
                  <p className="text-xs text-white/85 mt-1 line-clamp-2">{line.subtitle}</p>
                </div>
              </a>
            );
          })}
        </div>

        {/* Individual Product Line Section Header & Tabs */}
        <div
          id={`linea-${currentLineMeta.slug}`}
          className="bg-white border border-[#0B2909]/12 p-6 md:p-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#0B2909]/10">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#1E5D0C]">
                <span>{currentLineMeta.numberLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#0B2909]/65 font-normal">
                  URL descriptiva: /productos/{currentLineMeta.slug}
                </span>
              </div>
              <h3 className="font-display text-3xl md:text-4xl font-extrabold uppercase text-[#092808] mt-1">
                {currentLineMeta.name}
              </h3>
              <p className="text-sm text-[#0B2909]/75 mt-2 max-w-2xl leading-relaxed">
                {currentLineMeta.description}
              </p>
            </div>

            <div
              className="flex flex-wrap gap-1 p-1 bg-[#FAF7EB] border border-[#0B2909]/10 self-start"
              role="tablist"
              aria-label="Seleccionar línea de productos"
            >
              {PRODUCT_LINES.map((line) => (
                <button
                  key={line.id}
                  type="button"
                  role="tab"
                  aria-selected={line.id === activeLine}
                  onClick={() => handleSelectLine(line.id)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    line.id === activeLine
                      ? 'bg-[#092808] text-[#EAC100]'
                      : 'text-[#0B2909]/75 hover:text-[#0B2909]'
                  }`}
                >
                  {line.name}
                </button>
              ))}
            </div>
          </div>

          {/* Transparent Historical Availability Notice */}
          <div className="mt-6 flex items-start gap-3 bg-[#FAF7EB] border border-[#0B2909]/12 px-4 py-3 text-xs text-[#0B2909]/80">
            <Info className="w-4 h-4 text-[#1E5D0C] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Nota sobre vigencia comercial:</strong> Este catálogo refleja el portafolio
              histórico registrado de PRODENPEX. Los productos marcados como{' '}
              <em>vigencia por confirmar</em> requieren consulta directa para verificar producción y
              disponibilidad actual.
            </span>
          </div>

          {/* Product Grid for Selected Line */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lineProducts.map((product) => (
              <article
                key={product.id}
                className="border border-[#0B2909]/12 bg-[#FAF7EB]/40 flex flex-col justify-between overflow-hidden hover:border-[#1E5D0C] transition-colors"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#092808]/10">
                    <img
                      src={assetUrl(product.image)}
                      alt={`${product.name} – PRODENPEX`}
                      width={1200}
                      height={896}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="p-5 space-y-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1E5D0C]">
                      {product.availabilityLabel}
                    </p>
                    <h4 className="font-display text-2xl font-bold uppercase text-[#092808]">
                      {product.name}
                    </h4>
                    <p className="text-xs text-[#0B2909]/75 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="pt-2 border-t border-[#0B2909]/10">
                      <p className="text-[11px] font-bold uppercase text-[#092808]">
                        Características
                      </p>
                      <ul className="mt-1 space-y-1 text-xs text-[#0B2909]/75 list-disc list-inside">
                        {product.characteristics.map((c, idx) => (
                          <li key={idx}>{c}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 border-t border-[#0B2909]/10">
                      <p className="text-[11px] font-bold uppercase text-[#092808]">
                        Presentaciones e información comercial
                      </p>
                      <p className="text-xs text-[#0B2909]/75 mt-1">
                        {product.presentations.join(' · ')}
                      </p>
                      <p className="text-xs text-[#0B2909]/65 mt-1">{product.commercialInfo}</p>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onInquireProduct(
                        product.name,
                        product.name.toLowerCase().includes('granel')
                          ? 'Consultar por ventas mayoristas'
                          : 'Solicitar cotización'
                      )
                    }
                    className="flex-1 py-2.5 px-4 bg-[#092808] text-[#EAC100] text-xs font-semibold hover:bg-[#1E5D0C] hover:text-white transition-colors text-center"
                  >
                    Consultar disponibilidad
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="py-2.5 px-3 border border-[#092808]/25 text-xs font-semibold text-[#092808] hover:border-[#092808] transition-colors"
                  >
                    Ver ficha
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <div className="bg-[#FAF7EB] text-[#0B2909] max-w-2xl w-full overflow-hidden border border-[#0B2909]/20 shadow-2xl">
            <div className="bg-[#092808] text-white px-6 py-4 flex items-center justify-between gap-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#EAC100]">
                {selectedProduct.availabilityLabel}
              </span>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="text-white/80 hover:text-[#EAC100] p-1"
                aria-label="Cerrar detalle de producto"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 aspect-[4/3] md:aspect-auto">
                <img
                  src={assetUrl(selectedProduct.image)}
                  alt={selectedProduct.name}
                  width={1200}
                  height={896}
                  decoding="async"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="md:col-span-7 p-6 md:p-8 space-y-4">
                <h3
                  id="product-modal-title"
                  className="font-display text-3xl font-extrabold uppercase text-[#092808]"
                >
                  {selectedProduct.name}
                </h3>
                <p className="text-sm text-[#0B2909]/80 leading-relaxed">
                  {selectedProduct.description}
                </p>

                <div className="space-y-2 text-xs pt-2 border-t border-[#0B2909]/10">
                  <div>
                    <p className="font-bold uppercase text-[#1E5D0C]">Características</p>
                    <ul className="mt-1 space-y-1 list-disc list-inside text-[#0B2909]/80">
                      {selectedProduct.characteristics.map((c, idx) => (
                        <li key={idx}>{c}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-bold uppercase text-[#1E5D0C]">Presentaciones</p>
                    <p className="text-[#0B2909]/80 mt-0.5">
                      {selectedProduct.presentations.join(' · ')}
                    </p>
                  </div>
                  <div>
                    <p className="font-bold uppercase text-[#1E5D0C]">Información comercial</p>
                    <p className="text-[#0B2909]/80 mt-0.5">{selectedProduct.commercialInfo}</p>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      const productName = selectedProduct.name;
                      setSelectedProduct(null);
                      onInquireProduct(productName, 'Solicitar cotización');
                    }}
                    className="w-full py-3 bg-[#092808] text-[#EAC100] text-xs font-bold hover:bg-[#1E5D0C] hover:text-white transition-colors"
                  >
                    Consultar sobre {selectedProduct.name}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
