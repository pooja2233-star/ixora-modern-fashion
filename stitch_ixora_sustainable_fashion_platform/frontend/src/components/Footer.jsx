import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-low border-t border-outline-variant/30">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-20 grid grid-cols-1 md:grid-cols-4 gap-gutter">
        <div className="flex flex-col gap-4">
          <span className="font-serif text-3xl text-on-surface">IXORA</span>
          <p className="text-sm text-on-surface-variant max-w-xs">
            Sustainable elegance redefined for the modern conscious consumer.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="text-xs font-semibold uppercase tracking-widest text-on-surface mb-1">Explore</h4>
          <Link to="/" className="text-sm text-on-surface-variant hover:text-ixora-emerald">Home</Link>
          <Link to="/shop" className="text-sm text-on-surface-variant hover:text-ixora-emerald">Shop</Link>
          <Link to="/collections" className="text-sm text-on-surface-variant hover:text-ixora-emerald">Collections</Link>
          <Link to="/virtual-try-on" className="text-sm text-on-surface-variant hover:text-ixora-emerald">Virtual Try-On</Link>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="text-xs font-semibold uppercase tracking-widest text-on-surface mb-1">Client Care</h4>
          <Link to="/account" className="text-sm text-on-surface-variant hover:text-ixora-emerald">Account &amp; Profile</Link>
          <Link to="/account" className="text-sm text-on-surface-variant hover:text-ixora-emerald">Order History</Link>
          <Link to="/checkout" className="text-sm text-on-surface-variant hover:text-ixora-emerald">Checkout</Link>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="text-xs font-semibold uppercase tracking-widest text-on-surface mb-1">Social</h4>
          <span className="text-sm text-on-surface-variant">Instagram</span>
          <span className="text-sm text-on-surface-variant">Pinterest</span>
          <span className="text-sm text-on-surface-variant">Journal</span>
        </div>

        <div className="md:col-span-4 mt-8 pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center text-sm text-secondary">
          <span>© 2026 IXORA Sustainable Elegance. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
