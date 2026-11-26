import { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/products';

export default function ProductModal({ product, onClose }) {
  const { addToCart, showToast } = useStore();
  const [size, setSize] = useState(null);

  useEffect(() => {
    if (product) {
      setSize(product.sizes.length === 1 ? product.sizes[0] : null);
    }
  }, [product]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 bg-black/55 z-50 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative bg-[#fffdf8] w-full max-w-[900px] max-h-[90vh] grid grid-cols-1 md:grid-cols-2 overflow-y-auto shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-9 h-9 bg-[#fffdf8] text-2xl leading-none"
          aria-label="Close"
        >
          ×
        </button>

        <div className="bg-surface-variant min-h-[300px]">
          <img
            src={`/images/products/${product.image}`}
            alt={product.name}
            className="w-full h-full object-cover"
            style={{ objectPosition: product.pos || 'top' }}
          />
        </div>

        <div className="p-8 flex flex-col gap-4">
          <span className="text-xs uppercase tracking-widest text-secondary">{product.category}</span>
          <h2 className="font-serif text-3xl text-ixora-ink leading-tight">{product.name}</h2>
          <div className="font-serif text-2xl text-ixora-gold">{formatINR(product.price)}</div>
          <p className="text-sm text-on-surface-variant leading-relaxed">{product.desc}</p>

          <div>
            <p className="text-xs text-secondary mb-2">Size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`min-w-[46px] px-3 py-2 border text-sm ${
                    size === s
                      ? 'bg-ixora-emerald border-ixora-emerald text-ixora-ivory'
                      : 'border-[#e4dccb] text-ixora-ink'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (!size) {
                showToast('Choose a size first');
                return;
              }
              addToCart(product, size);
              onClose();
            }}
            className="mt-auto py-3.5 bg-ixora-emerald text-ixora-ivory text-xs uppercase tracking-widest"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
