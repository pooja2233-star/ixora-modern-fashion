import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const LOGO_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCBLA1vnnMvegnpmCKWAP--8fgehe65MRX_1Nmxg46lbsvUi6lpGhak3Kg4DqymXlAUPbrpqESmyxuYtr02mopIuuVmbEiwaTEidYN02hSRC-sEPyB0sZ5-dLhaA0pcUy5yoXhiG7Vl3rG_O2OHUi6OjVZYyf_ThU804gl0L5oGEUZR2ut99cU9NTlOGDL65L_Yszj7j3J5HC-wDUMvZ2O9v9724rW4_v7GZZf7iRMTnFshUZzekHXPjQ';

export default function Navbar() {
  const { cartCount, setCartOpen } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors duration-300 border-b pb-1 ${
      isActive
        ? 'text-ixora-emerald border-ixora-gold'
        : 'text-on-surface-variant border-transparent hover:text-on-surface'
    }`;

  return (
    <header className="w-full sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-outline-variant/30 shadow-[0_1px_20px_rgba(36,26,14,0.06)]">
      <div className="max-w-container-max mx-auto flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 md:py-5 relative">
        <nav className="hidden md:flex gap-7 items-center">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/shop" className={linkClass}>Shop</NavLink>
          <NavLink to="/collections" className={linkClass}>Collections</NavLink>
          <NavLink to="/virtual-try-on" className={linkClass}>Virtual Try-On</NavLink>
        </nav>

        <Link
          to="/"
          className="flex items-center gap-2 md:absolute md:left-1/2 md:-translate-x-1/2"
          aria-label="IXORA Home"
        >
          <img
            src={LOGO_URL}
            alt="IXORA"
            className="h-10 w-auto object-contain mix-blend-multiply"
          />
          <span className="font-serif text-xl tracking-[0.26em] text-ixora-emerald md:hidden">
            IXORA
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <NavLink to="/account" className={({ isActive }) => `hidden md:flex items-center gap-1.5 ${linkClass({ isActive })}`}>
            <span className="material-symbols-outlined text-[18px]">person</span>
            Account
          </NavLink>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="inline-flex items-center gap-2 bg-ixora-emerald text-ixora-ivory px-4 py-2 text-[11px] font-medium uppercase tracking-widest hover:opacity-90 transition-opacity"
          >
            <span className="material-symbols-outlined text-[16px]">shopping_bag</span>
            <span>Cart</span>
            <span className="bg-ixora-gold text-ixora-ink rounded-full px-1.5 text-[10px] font-semibold">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden text-on-surface p-1"
            aria-label="Toggle Menu"
          >
            <span className="material-symbols-outlined">{menuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-background border-t border-outline-variant/20 px-margin-mobile py-5 flex flex-col gap-4">
          <Link to="/" onClick={() => setMenuOpen(false)} className="text-xs uppercase tracking-widest py-1 border-b border-outline-variant/20">Home</Link>
          <Link to="/shop" onClick={() => setMenuOpen(false)} className="text-xs uppercase tracking-widest py-1 border-b border-outline-variant/20">Shop</Link>
          <Link to="/collections" onClick={() => setMenuOpen(false)} className="text-xs uppercase tracking-widest py-1 border-b border-outline-variant/20">Collections</Link>
          <Link to="/virtual-try-on" onClick={() => setMenuOpen(false)} className="text-xs uppercase tracking-widest py-1 border-b border-outline-variant/20">Virtual Try-On</Link>
          <Link to="/account" onClick={() => setMenuOpen(false)} className="text-xs uppercase tracking-widest py-1">Account</Link>
        </div>
      )}
    </header>
  );
}
