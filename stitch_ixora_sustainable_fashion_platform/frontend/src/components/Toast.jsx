import { useStore } from '../context/StoreContext';

export default function Toast() {
  const { toastMsg } = useStore();
  if (!toastMsg) return null;
  return (
    <div
      role="status"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-ixora-emerald text-ixora-ivory px-6 py-3 text-sm shadow-xl border border-ixora-gold/40"
    >
      {toastMsg}
    </div>
  );
}
