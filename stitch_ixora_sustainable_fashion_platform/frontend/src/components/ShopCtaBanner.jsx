import { Link } from 'react-router-dom';

export default function ShopCtaBanner() {
  return (
    <section
      className="w-full py-24 px-margin-mobile md:px-margin-desktop text-center"
      style={{ background: 'linear-gradient(135deg, #0f3d2e 0%, #1a5c44 50%, #0f3d2e 100%)' }}
    >
      <div className="max-w-container-max mx-auto flex flex-col items-center gap-8">
        <p className="text-xs tracking-[0.3em] uppercase text-ixora-gold/80">The 2026 Collection</p>
        <h2 className="cta-shimmer font-serif text-[clamp(36px,5.5vw,64px)] leading-tight">
          Shop the Collection
        </h2>
        <p className="text-base md:text-lg text-ixora-ivory/70 max-w-lg">
          Sustainable luxury — ethnic wear, bags, jewellery and more. Every piece made with intention.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-2">
          <Link
            to="/shop"
            className="inline-flex items-center justify-center gap-3 px-10 py-4 bg-ixora-gold text-ixora-ivory text-xs font-semibold uppercase tracking-widest hover:opacity-90"
          >
            Browse All Products
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </Link>
          <Link
            to="/account"
            className="inline-flex items-center justify-center gap-3 px-10 py-4 border border-ixora-gold/50 text-ixora-ivory/85 text-xs font-semibold uppercase tracking-widest hover:border-ixora-gold"
          >
            <span className="material-symbols-outlined text-[18px]">person</span>
            My Account
          </Link>
        </div>
      </div>
    </section>
  );
}
