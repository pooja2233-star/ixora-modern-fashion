import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/products';

export default function CheckoutPage() {
  const { products, cart, profile, placeOrder, showToast } = useStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: profile.name || '',
    mobile: profile.mobile || '',
    email: profile.email || '',
    address: profile.address || '',
    paymentMethod: 'Cash on delivery',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const itemCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const total = cart.reduce((sum, i) => {
    const prod = products.find((p) => (p.productId || p.id) === i.productId);
    return sum + (prod?.price || 0) * i.qty;
  }, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cart.length) return;
    setError('');
    setSubmitting(true);
    try {
      const res = await placeOrder(form);
      showToast(`Order ${res.order.orderNo} placed`);
      navigate('/account');
    } catch (err) {
      setError(err.message || 'Checkout failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="max-w-2xl mx-auto px-4 md:px-12 py-14">
      <h1 className="font-serif text-4xl text-ixora-ink mb-2">Checkout</h1>
      <p className="text-sm text-secondary mb-6">
        {itemCount} items · {formatINR(total)}. Demo/COD checkout only — no online payment gateway is processed.
      </p>

      {error && (
        <div className="mb-4 p-3 bg-[#ffdad6] text-[#93000a] text-sm border-l-4 border-[#ba1a1a]">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid gap-4">
        <label className="grid gap-1 text-sm text-secondary">
          Full name *
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="p-3 border border-[#e4dccb] bg-[#fffdf8] text-ixora-ink" />
        </label>
        <label className="grid gap-1 text-sm text-secondary">
          Mobile number *
          <input required value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} className="p-3 border border-[#e4dccb] bg-[#fffdf8] text-ixora-ink" />
        </label>
        <label className="grid gap-1 text-sm text-secondary">
          Email *
          <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="p-3 border border-[#e4dccb] bg-[#fffdf8] text-ixora-ink" />
        </label>
        <label className="grid gap-1 text-sm text-secondary">
          Delivery address *
          <input required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="p-3 border border-[#e4dccb] bg-[#fffdf8] text-ixora-ink" />
        </label>
        <label className="grid gap-1 text-sm text-secondary">
          Payment method
          <select value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })} className="p-3 border border-[#e4dccb] bg-[#fffdf8] text-ixora-ink">
            <option>Cash on delivery</option>
            <option>UPI (demo)</option>
            <option>Card (demo)</option>
          </select>
        </label>

        <button
          type="submit"
          disabled={submitting || !cart.length}
          className="mt-2 py-4 bg-ixora-emerald text-ixora-ivory text-xs uppercase tracking-widest disabled:opacity-50"
        >
          {submitting ? 'Placing Order…' : `Place Order · ${formatINR(total)}`}
        </button>
      </form>
    </main>
  );
}
