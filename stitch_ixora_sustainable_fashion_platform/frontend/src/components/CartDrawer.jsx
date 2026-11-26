import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/products';

export default function CartDrawer() {
  const { products, cart, cartOpen, setCartOpen, updateCartQty, removeCartItem } = useStore();
  const navigate = useNavigate();

  if (!cartOpen) return null;

  const findProduct = (pid) => products.find((p) => (p.productId || p.id) === pid);
  const total = cart.reduce((sum, item) => {
    const prod = findProduct(item.productId);
    return sum + (prod?.price || 0) * item.qty;
  }, 0);

  return (
    <div
      className="fixed inset-0 bg-black/55 z-50 flex justify-end"
      onClick={(e) => e.target === e.currentTarget && setCartOpen(false)}
    >
      <aside className="w-full max-w-[420px] bg-[#fffdf8] h-full p-6 flex flex-col gap-4 overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#e4dccb] pb-4">
          <h2 className="font-serif text-3xl text-ixora-ink">Your Cart</h2>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="text-2xl leading-none px-2 text-ixora-ink"
            aria-label="Close cart"
          >
            ×
          </button>
        </div>

        {cart.length === 0 ? (
          <p className="text-sm text-secondary py-8">Your cart is empty. Pick an outfit from the shop.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {cart.map((item, idx) => {
              const prod = findProduct(item.productId);
              if (!prod) return null;
              return (
                <div key={`${item.productId}-${item.size}`} className="grid grid-cols-[70px_1fr_auto] gap-3 items-center border-b border-[#e4dccb] pb-3">
                  <img
                    src={`/images/products/${prod.image}`}
                    alt={prod.name}
                    className="w-[70px] h-[90px] object-cover object-top bg-surface-variant"
                  />
                  <div>
                    <p className="font-serif text-lg text-ixora-ink leading-tight">{prod.name}</p>
                    <p className="text-xs text-secondary mt-0.5">Size {item.size} · {formatINR(prod.price)}</p>
                    <div className="inline-flex items-center border border-[#e4dccb] mt-2">
                      <button type="button" onClick={() => updateCartQty(idx, -1)} className="w-7 h-7">−</button>
                      <span className="w-7 text-center text-xs">{item.qty}</span>
                      <button type="button" onClick={() => updateCartQty(idx, 1)} className="w-7 h-7">+</button>
                    </div>
                  </div>
                  <div className="text-right text-sm">
                    <p className="font-medium">{formatINR(prod.price * item.qty)}</p>
                    <button type="button" onClick={() => removeCartItem(idx)} className="text-xs underline text-secondary mt-1">
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-auto pt-4 border-t border-[#e4dccb] space-y-4">
          <div className="flex justify-between text-lg font-medium">
            <span>Total</span>
            <span className="text-ixora-emerald">{formatINR(total)}</span>
          </div>
          <button
            type="button"
            disabled={cart.length === 0}
            onClick={() => {
              setCartOpen(false);
              navigate('/checkout');
            }}
            className="w-full py-3.5 bg-ixora-emerald text-ixora-ivory text-xs uppercase tracking-widest disabled:opacity-45"
          >
            Checkout
          </button>
        </div>
      </aside>
    </div>
  );
}
