import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/products';

export default function AccountPage() {
  const { profile, saveCustomerProfile, orders, clearAllData, apiStatus, showToast } = useStore();
  const isProfileEmpty = !profile.name && !profile.email && !profile.mobile;
  const [tab, setTab] = useState('profile');
  const [mode, setMode] = useState(isProfileEmpty ? 'create' : 'view');
  const [form, setForm] = useState(profile);
  const [errors, setErrors] = useState([]);
  const [saving, setSaving] = useState(false);

  const validate = (d) => {
    const errs = [];
    if (!d.name || d.name.trim().length < 2) errs.push('Full name must be at least 2 characters.');
    if (!d.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) errs.push('Please enter a valid email address.');
    if (!d.mobile || !/^[+\d][\d\s-]{8,14}$/.test(d.mobile.trim())) errs.push('Mobile number must be 9-15 digits.');
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const clean = {
      name: (form.name || '').trim(),
      email: (form.email || '').trim().toLowerCase(),
      mobile: (form.mobile || '').trim(),
      address: (form.address || '').trim(),
    };
    const errs = validate(clean);
    if (errs.length) {
      setErrors(errs);
      return;
    }
    setErrors([]);
    setSaving(true);
    try {
      const res = await saveCustomerProfile(clean);
      setForm(clean);
      setMode('view');
      showToast(
        res.savedTo === 'mongodb'
          ? '✓ Profile saved to MongoDB'
          : '✓ Profile saved locally (configure MONGODB_URI for cloud sync)'
      );
    } catch (err) {
      setErrors([err.message || 'Failed to save profile.']);
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="max-w-[1280px] mx-auto px-4 md:px-12 py-12">
      <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-10">
        <aside className="flex md:flex-col gap-1 overflow-x-auto">
          {[
            ['profile', 'Profile'],
            ['orders', 'Order history'],
            ['settings', 'Settings'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`text-left px-4 py-3 text-sm border-l-2 transition-colors ${
                tab === key
                  ? 'border-ixora-gold bg-[#fffdf8] font-medium text-ixora-ink'
                  : 'border-transparent text-secondary hover:text-ixora-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </aside>

        <div>
          {tab === 'profile' && (
            mode === 'view' && !isProfileEmpty ? (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h1 className="font-serif text-3xl text-ixora-ink">Your Profile</h1>
                  <button
                    type="button"
                    onClick={() => { setForm(profile); setMode('edit'); }}
                    className="px-5 py-2 border border-ixora-ink text-xs uppercase tracking-widest"
                  >
                    Edit Profile
                  </button>
                </div>
                <div className="border border-[#e4dccb] bg-[#fffdf8] divide-y divide-[#e4dccb]">
                  {[
                    ['Full Name', profile.name],
                    ['Email', profile.email],
                    ['Mobile', profile.mobile],
                    ['Address', profile.address || 'Not set'],
                  ].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[140px_1fr]">
                      <span className="p-4 text-xs text-secondary bg-ixora-ivory border-r border-[#e4dccb]">{k}</span>
                      <span className="p-4 text-sm text-ixora-ink">{v}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-secondary mt-3">
                  Storage: {apiStatus.mongodb === 'connected' ? 'MongoDB Atlas Connected' : 'Browser localStorage (MongoDB URI pending)'}
                </p>
              </div>
            ) : (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h1 className="font-serif text-3xl text-ixora-ink">
                    {isProfileEmpty ? 'Create Your Profile' : 'Edit Profile'}
                  </h1>
                  {!isProfileEmpty && (
                    <button type="button" onClick={() => setMode('view')} className="px-4 py-2 border border-ixora-ink text-xs uppercase">
                      Cancel
                    </button>
                  )}
                </div>

                {errors.length > 0 && (
                  <div className="mb-4 p-3 bg-[#ffdad6] text-[#93000a] text-sm border-l-4 border-[#ba1a1a]">
                    {errors.map((err) => <div key={err}>• {err}</div>)}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="grid gap-4 max-w-lg" noValidate>
                  <label className="grid gap-1 text-sm text-secondary">
                    Full Name *
                    <input
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Priya Sharma"
                      className="p-3 border border-[#e4dccb] bg-[#fffdf8] text-ixora-ink"
                    />
                  </label>
                  <label className="grid gap-1 text-sm text-secondary">
                    Email Address *
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="e.g. priya@example.com"
                      className="p-3 border border-[#e4dccb] bg-[#fffdf8] text-ixora-ink"
                    />
                  </label>
                  <label className="grid gap-1 text-sm text-secondary">
                    Mobile Number *
                    <input
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      placeholder="e.g. 9876543210"
                      className="p-3 border border-[#e4dccb] bg-[#fffdf8] text-ixora-ink"
                    />
                  </label>
                  <label className="grid gap-1 text-sm text-secondary">
                    Shipping Address
                    <input
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="House / flat, street, city, PIN"
                      className="p-3 border border-[#e4dccb] bg-[#fffdf8] text-ixora-ink"
                    />
                  </label>
                  <button
                    type="submit"
                    disabled={saving}
                    className="py-3.5 px-6 bg-ixora-emerald text-ixora-ivory text-xs uppercase tracking-widest disabled:opacity-50"
                  >
                    {saving ? 'Saving…' : isProfileEmpty ? 'Create Profile' : 'Save Profile'}
                  </button>
                </form>
              </div>
            )
          )}

          {tab === 'orders' && (
            <div>
              <h1 className="font-serif text-3xl text-ixora-ink mb-6">Order History</h1>
              {orders.length === 0 ? (
                <p className="text-sm text-secondary">No orders yet. Your orders will show up here after checkout.</p>
              ) : (
                <div className="space-y-4">
                  {orders.map((o) => (
                    <div key={o.orderNo || o.no} className="border border-[#e4dccb] bg-[#fffdf8] p-5">
                      <div className="flex justify-between flex-wrap gap-2">
                        <strong>Order {o.orderNo || o.no}</strong>
                        <span className="text-xs text-secondary">
                          {new Date(o.createdAt || Date.now()).toLocaleDateString('en-IN')} · {o.paymentMethod || o.pay}
                        </span>
                      </div>
                      <div className="mt-3 space-y-1 text-sm">
                        {o.items.map((i, idx) => (
                          <div key={idx} className="flex justify-between">
                            <span>{i.name} · {i.size} × {i.qty}</span>
                            <span>{formatINR(i.price * i.qty)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between mt-3 pt-3 border-t border-[#e4dccb] font-medium">
                        <span>Total</span>
                        <span>{formatINR(o.total)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'settings' && (
            <div className="space-y-6">
              <h1 className="font-serif text-3xl text-ixora-ink">Settings</h1>
              <p className="text-sm text-secondary">
                Backend API: <span className="font-medium text-ixora-ink">{apiStatus.connected ? 'Online' : 'Offline'}</span> ·
                MongoDB: <span className="font-medium text-ixora-ink">{apiStatus.mongodb}</span>
              </p>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Delete your saved profile, cart and local orders from this browser?')) {
                    clearAllData();
                    setForm({ name: '', email: '', mobile: '', address: '' });
                    setMode('create');
                  }
                }}
                className="px-5 py-3 border border-ixora-ink text-xs uppercase tracking-widest"
              >
                Delete My Saved Data
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
