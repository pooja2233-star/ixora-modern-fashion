import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/products';
import ProductModal from '../components/ProductModal';

export default function ShopPage() {
  const { products, productsLoading, apiStatus } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCat, setActiveCat] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const categories = useMemo(
    () => ['All', ...new Set(products.map((p) => p.category))],
    [products]
  );

  const filtered = useMemo(
    () => products.filter((p) => activeCat === 'All' || p.category === activeCat),
    [products, activeCat]
  );

  useEffect(() => {
    const pid = searchParams.get('product');
    if (pid) {
      const hit = products.find((p) => (p.productId || p.id) === pid);
      if (hit) setSelectedProduct(hit);
    }
  }, [searchParams, products]);

  const closeModal = () => {
    setSelectedProduct(null);
    if (searchParams.has('product')) {
      searchParams.delete('product');
      setSearchParams(searchParams, { replace: true });
    }
  };

  return (
    <main className="max-w-[1280px] mx-auto px-4 md:px-12 pb-20">
      <section className="pt-14 pb-6 max-w-2xl">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-[11px] uppercase tracking-widest text-ixora-gold">IXORA Boutique</span>
          <span className="text-[11px] px-2.5 py-0.5 border border-[#e4dccb] text-secondary">
            {apiStatus.connected
              ? `API Connected · MongoDB: ${apiStatus.mongodb}`
              : 'Offline Catalog Mode'}
          </span>
        </div>
        <h1 className="font-serif text-[clamp(38px,6vw,64px)] leading-[1.05] text-ixora-emerald">
          Sustainable elegance, made to be worn.
        </h1>
        <p className="text-secondary mt-3">Browse the collection, pick your size and add it to your cart.</p>
      </section>

      <div className="flex flex-wrap gap-2 my-6">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCat(cat)}
            className={`px-5 py-2 border rounded-full text-sm transition-colors ${
              activeCat === cat
                ? 'bg-ixora-emerald border-ixora-emerald text-ixora-ivory'
                : 'border-[#e4dccb] text-ixora-ink hover:border-ixora-gold'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {productsLoading ? (
        <div className="py-16 text-center text-secondary text-sm">Loading IXORA collection…</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-8">
          {filtered.map((p) => (
            <button
              key={p.productId || p.id}
              type="button"
              onClick={() => setSelectedProduct(p)}
              className="text-left group"
            >
              <div className="aspect-[3/4] bg-[#e4dccb] overflow-hidden">
                <img
                  src={`/images/products/${p.image}`}
                  alt={p.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: p.pos || 'top' }}
                />
              </div>
              <h3 className="font-serif text-xl text-ixora-ink mt-2.5 leading-snug">{p.name}</h3>
              <small className="block text-secondary text-xs">{p.category}</small>
              <span className="text-ixora-gold font-medium text-sm">{formatINR(p.price)}</span>
            </button>
          ))}
        </div>
      )}

      <ProductModal product={selectedProduct} onClose={closeModal} />
    </main>
  );
}
