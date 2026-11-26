import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/products';

const COLLECTIONS = [
  { title: 'Ethnic Wear', desc: 'Hand-embellished shararas, lehengas, and anarkalis woven in organic silks and organza.', filter: 'Ethnic Wear' },
  { title: 'Bags & Artisanal Totes', desc: 'Hand-crocheted cotton totes and sculpted leather bags crafted with zero-waste trim.', filter: 'Bags' },
  { title: 'Heirloom Jewellery', desc: 'Gold-plated chokers, rose quartz vines, and freshwater pearl bracelets.', filter: 'Necklaces' },
  { title: 'Artisan Footwear', desc: 'Embroidered mules and block-heel slingbacks made for effortless comfort.', filter: 'Footwear' },
];

export default function CollectionsPage() {
  const { products } = useStore();

  return (
    <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16 space-y-14">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs uppercase tracking-[0.25em] text-ixora-gold font-semibold">Curated Capsules</p>
        <h1 className="font-serif text-4xl md:text-5xl text-ixora-emerald">IXORA Collections</h1>
        <p className="text-on-surface-variant">
          Every capsule blends timeless Indian craft with sustainable natural fibers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {COLLECTIONS.map((col) => {
          const sample = products.find((p) => p.category === col.filter);
          return (
            <div key={col.title} className="bg-[#fffdf8] border border-[#e4dccb] grid grid-cols-1 sm:grid-cols-2 overflow-hidden">
              <div className="aspect-[3/4] bg-surface-variant">
                {sample && (
                  <img
                    src={`/images/products/${sample.image}`}
                    alt={col.title}
                    className="w-full h-full object-cover object-top"
                  />
                )}
              </div>
              <div className="p-7 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <h2 className="font-serif text-2xl text-ixora-ink">{col.title}</h2>
                  <p className="text-sm text-secondary">{col.desc}</p>
                  {sample && (
                    <p className="text-xs text-ixora-gold pt-2">
                      Featured: {sample.name} · {formatINR(sample.price)}
                    </p>
                  )}
                </div>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-ixora-emerald hover:underline"
                >
                  Explore in Shop →
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
