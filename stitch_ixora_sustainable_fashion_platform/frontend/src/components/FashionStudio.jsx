import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/products';

const STUDIO_CATS = ['Ethnic Wear', 'Elegant Dresses', 'Casual Wear', 'Luxury Collection'];
const AVATAR_GLB_URL = '/models/ixora-female-avatar.glb';

export default function FashionStudio() {
  const { products } = useStore();
  const [activeCat, setActiveCat] = useState('Ethnic Wear');
  const [activeIdx, setActiveIdx] = useState(0);
  const [mode, setMode] = useState('onmodel'); // 'onmodel' | '3d'
  const [zoomPct, setZoomPct] = useState(100);
  const [tiltY, setTiltY] = useState(0);
  const [autoRotate, setAutoRotate] = useState(false);
  const [banner, setBanner] = useState({ msg: '', tone: 'info' });
  const [imgError, setImgError] = useState(false);

  const threeMountRef = useRef(null);
  const threeStateRef = useRef(null);
  const autoRotRef = useRef(false);
  autoRotRef.current = autoRotate;

  const list = useMemo(() => {
    const filtered = products.filter((p) => (p.studioCategory || 'Ethnic Wear') === activeCat);
    return filtered.length ? filtered : products.slice(0, 6);
  }, [products, activeCat]);

  const current = list[activeIdx] || list[0];

  useEffect(() => {
    setImgError(false);
  }, [current?.productId]);

  useEffect(() => {
    if (mode !== '3d' || !threeMountRef.current || threeStateRef.current) return;

    const mount = threeMountRef.current;
    const w = mount.clientWidth || 560;
    const h = mount.clientHeight || 460;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 50);
    camera.position.set(0, 1.18, 3.15);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xfaf6ee, 1.15));
    const key = new THREE.DirectionalLight(0xfff1e6, 2.0);
    key.position.set(2.5, 4, 3);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xb8975a, 1.25);
    rim.position.set(-2.5, 2.5, -2.5);
    scene.add(rim);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.target.set(0, 0.96, 0);
    controls.minDistance = 1.8;
    controls.maxDistance = 4.6;

    // Procedural sculpted female mannequin
    const mannequin = new THREE.Group();
    const porcelain = new THREE.MeshStandardMaterial({ color: 0xf4ece1, roughness: 0.42, metalness: 0.06 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xb8975a, roughness: 0.28, metalness: 0.78 });

    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.68, 0.08, 48),
      new THREE.MeshStandardMaterial({ color: 0x0b291f, roughness: 0.5, metalness: 0.2 })
    );
    plinth.position.y = 0.04;
    mannequin.add(plinth);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.63, 0.012, 12, 64), gold);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.082;
    mannequin.add(ring);

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.92, 16), gold);
    pole.position.y = 0.5;
    mannequin.add(pole);

    [-0.095, 0.095].forEach((x) => {
      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.052, 0.46, 20), porcelain);
      thigh.position.set(x, 0.72, 0);
      mannequin.add(thigh);
      const calf = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.032, 0.44, 20), porcelain);
      calf.position.set(x, 0.3, 0);
      mannequin.add(calf);
    });

    const profile = [
      new THREE.Vector2(0.0, 0.92), new THREE.Vector2(0.17, 0.96),
      new THREE.Vector2(0.18, 1.05), new THREE.Vector2(0.115, 1.18),
      new THREE.Vector2(0.155, 1.33), new THREE.Vector2(0.165, 1.43),
      new THREE.Vector2(0.055, 1.5), new THREE.Vector2(0.048, 1.58),
      new THREE.Vector2(0.0, 1.59),
    ];
    const torso = new THREE.Mesh(new THREE.LatheGeometry(profile, 36), porcelain);
    torso.scale.set(1.08, 1, 0.76);
    mannequin.add(torso);

    [-1, 1].forEach((dir) => {
      const sh = new THREE.Mesh(new THREE.SphereGeometry(0.048, 16, 16), gold);
      sh.position.set(dir * 0.195, 1.43, 0);
      mannequin.add(sh);
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 0.52, 16), porcelain);
      arm.position.set(dir * 0.24, 1.17, 0);
      arm.rotation.z = dir * 0.12;
      mannequin.add(arm);
    });

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.095, 24, 24), porcelain);
    head.scale.set(0.88, 1.14, 0.94);
    head.position.y = 1.69;
    mannequin.add(head);
    scene.add(mannequin);

    setBanner({
      msg: `Avatar GLB missing (${AVATAR_GLB_URL}) — displaying procedural 3D female mannequin.`,
      tone: 'warn',
    });

    let rafId;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.autoRotate = autoRotRef.current;
      controls.autoRotateSpeed = 1.8;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    threeStateRef.current = { scene, camera, controls, renderer, loader: new GLTFLoader() };

    return () => {
      cancelAnimationFrame(rafId);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      threeStateRef.current = null;
    };
  }, [mode]);

  const setCameraView = (x, y, z) => {
    if (!threeStateRef.current) return;
    setAutoRotate(false);
    threeStateRef.current.camera.position.set(x, y, z);
    threeStateRef.current.controls.target.set(0, 0.96, 0);
    threeStateRef.current.controls.update();
  };

  const applyZoom = (pct) => {
    const clamped = Math.max(85, Math.min(150, pct));
    setZoomPct(clamped);
    if (mode === '3d' && threeStateRef.current) {
      threeStateRef.current.camera.position.setLength(3.15 / (clamped / 100));
      threeStateRef.current.controls.update();
    }
  };

  if (!current) return null;

  return (
    <section id="ixora-lineup" className="w-full py-24 px-margin-mobile md:px-margin-desktop bg-ixora-ivory text-ixora-ink border-t border-ixora-gold/25">
      <div className="max-w-container-max mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-outline-variant/40">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-[0.28em] uppercase text-ixora-gold">
              Virtual Fashion Studio · Sustainable Elegance Redefined
            </p>
            <h2 className="font-serif text-[clamp(32px,4.5vw,52px)] leading-tight text-ixora-emerald">
              The IXORA Fashion Experience
            </h2>
            <p className="text-sm md:text-base text-on-surface-variant">
              Explore our 2026 sustainable collection: inspect authentic on-model photography or launch the interactive Three.js 3D female mannequin studio.
            </p>
          </div>
          <span className="text-xs uppercase tracking-widest px-4 py-2 bg-[#fffdf8] border border-[#e4dccb] text-ixora-emerald">
            {mode === '3d' ? 'Three.js 3D Avatar Studio Active' : 'On-Model Preview · 3D Ready'}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 my-8">
          <div className="flex flex-wrap gap-2.5">
            {STUDIO_CATS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => { setActiveCat(cat); setActiveIdx(0); }}
                className={`px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] border transition-colors ${
                  activeCat === cat
                    ? 'bg-ixora-emerald border-ixora-emerald text-ixora-ivory'
                    : 'bg-[#fffdf8] border-[#e4dccb] text-on-surface-variant hover:border-ixora-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveIdx((i) => (i - 1 + list.length) % list.length)}
              className="px-4 py-2 text-xs uppercase tracking-widest border border-[#e4dccb] bg-[#fffdf8] hover:border-ixora-gold"
            >
              ← Prev Look
            </button>
            <span className="text-xs tabular-nums px-2 text-secondary">
              {activeIdx + 1} / {list.length}
            </span>
            <button
              type="button"
              onClick={() => setActiveIdx((i) => (i + 1) % list.length)}
              className="px-4 py-2 text-xs uppercase tracking-widest border border-[#e4dccb] bg-[#fffdf8] hover:border-ixora-gold"
            >
              Next Look →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-2 flex flex-col gap-2">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-secondary">Lineup Looks</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-2.5 lg:max-h-[540px] lg:overflow-y-auto lg:pr-1">
              {list.map((item, idx) => (
                <button
                  key={item.productId}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`p-2 text-left border transition-all flex lg:flex-col items-center lg:items-stretch gap-2 ${
                    idx === activeIdx
                      ? 'border-ixora-emerald bg-surface-container-low shadow-md'
                      : 'border-[#e4dccb] bg-[#fffdf8] hover:border-ixora-gold'
                  }`}
                >
                  <div className="w-12 lg:w-full aspect-[3/4] overflow-hidden bg-surface-variant flex-shrink-0">
                    <img
                      src={`/images/products/${item.image}`}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium truncate text-ixora-ink">{item.name}</p>
                    <p className="text-[11px] text-ixora-gold">{formatINR(item.price)}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div
              className="relative overflow-hidden min-h-[560px] flex-1 flex flex-col justify-between p-5 border border-ixora-gold/35"
              style={{ background: 'radial-gradient(circle at 50% 35%, #194d3b 0%, #0f3d2e 58%, #082018 100%)' }}
            >
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setMode('onmodel')}
                    className={`px-4 py-2 text-[11px] font-semibold uppercase tracking-widest border ${
                      mode === 'onmodel'
                        ? 'bg-ixora-gold border-ixora-gold text-ixora-emerald'
                        : 'bg-[#0a1c15]/70 border-ixora-gold/40 text-ixora-ivory/80'
                    }`}
                  >
                    On-Model Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('3d')}
                    className={`px-4 py-2 text-[11px] font-semibold uppercase tracking-widest border ${
                      mode === '3d'
                        ? 'bg-ixora-gold border-ixora-gold text-ixora-emerald'
                        : 'bg-[#0a1c15]/70 border-ixora-gold/40 text-ixora-ivory/80'
                    }`}
                  >
                    3D Avatar Studio (Three.js)
                  </button>
                </div>
                <span className="text-[11px] uppercase tracking-widest text-ixora-ivory/75 tabular-nums">
                  Zoom {zoomPct}%
                </span>
              </div>

              {mode === 'onmodel' ? (
                <div className="h-[440px] flex items-center justify-center overflow-hidden my-auto">
                  <div
                    className="w-[min(320px,82%)] h-[410px] bg-[#fffdf8] p-2.5 border border-ixora-gold/60 shadow-2xl transition-transform duration-300"
                    style={{ transform: `scale(${(zoomPct / 100).toFixed(2)}) rotateY(${tiltY}deg)` }}
                  >
                    {!imgError ? (
                      <img
                        src={`/images/products/${current.image}`}
                        alt={current.name}
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-surface-container-low text-ixora-emerald p-6 text-center">
                        <span className="material-symbols-outlined text-3xl text-ixora-gold mb-2">checkroom</span>
                        <p className="font-serif text-lg">IXORA Atelier</p>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="relative h-[440px] my-auto">
                  <div ref={threeMountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
                  {banner.msg && (
                    <div className="absolute bottom-2 left-2 right-2 px-3 py-2 text-[11px] bg-[#082018]/90 border border-ixora-gold/50 text-ixora-ivory">
                      {banner.msg}
                    </div>
                  )}
                </div>
              )}

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                <div className="flex gap-1.5">
                  <button type="button" disabled={mode !== '3d'} onClick={() => setCameraView(0, 1.18, 3.15)} className="px-3 py-1.5 text-[11px] uppercase border border-ixora-gold/45 text-ixora-ivory disabled:opacity-35">Front</button>
                  <button type="button" disabled={mode !== '3d'} onClick={() => setCameraView(3.15, 1.18, 0)} className="px-3 py-1.5 text-[11px] uppercase border border-ixora-gold/45 text-ixora-ivory disabled:opacity-35">Side</button>
                  <button type="button" disabled={mode !== '3d'} onClick={() => setCameraView(0, 1.18, -3.15)} className="px-3 py-1.5 text-[11px] uppercase border border-ixora-gold/45 text-ixora-ivory disabled:opacity-35">Back</button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button type="button" onClick={() => setTiltY((t) => Math.max(-18, t - 6))} className="p-1.5 border border-ixora-gold/45 text-ixora-ivory" aria-label="Rotate Left">
                    <span className="material-symbols-outlined text-[17px]">rotate_left</span>
                  </button>
                  <button type="button" onClick={() => { if (mode !== '3d') setMode('3d'); setAutoRotate((a) => !a); }} className={`p-1.5 border border-ixora-gold/45 ${autoRotate ? 'bg-ixora-gold text-ixora-emerald' : 'text-ixora-ivory'}`} aria-label="Auto Rotate">
                    <span className="material-symbols-outlined text-[17px]">360</span>
                  </button>
                  <button type="button" onClick={() => setTiltY((t) => Math.min(18, t + 6))} className="p-1.5 border border-ixora-gold/45 text-ixora-ivory" aria-label="Rotate Right">
                    <span className="material-symbols-outlined text-[17px]">rotate_right</span>
                  </button>
                  <button type="button" onClick={() => applyZoom(zoomPct - 10)} className="p-1.5 border border-ixora-gold/45 text-ixora-ivory" aria-label="Zoom Out">
                    <span className="material-symbols-outlined text-[17px]">zoom_out</span>
                  </button>
                  <input type="range" min="85" max="150" value={zoomPct} onChange={(e) => applyZoom(Number(e.target.value))} className="w-20 accent-[#b8975a]" aria-label="Zoom" />
                  <button type="button" onClick={() => applyZoom(zoomPct + 10)} className="p-1.5 border border-ixora-gold/45 text-ixora-ivory" aria-label="Zoom In">
                    <span className="material-symbols-outlined text-[17px]">zoom_in</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between gap-6 p-7 bg-[#fffdf8] border border-[#e4dccb]">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ixora-emerald">{current.category}</span>
                <span className="text-[10px] uppercase tracking-widest px-3 py-1 bg-surface-container-low border border-[#e4dccb] text-secondary">
                  Sustainable Craft
                </span>
              </div>
              <h3 className="font-serif text-3xl text-ixora-ink leading-tight">{current.name}</h3>
              <div className="text-2xl font-medium text-ixora-gold">{formatINR(current.price)}</div>
              <p className="text-sm leading-relaxed text-on-surface-variant">{current.desc}</p>

              <div className="p-4 bg-ixora-ivory border-l-2 border-ixora-gold">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-secondary mb-1">Material &amp; Craft</p>
                <p className="text-sm text-ixora-ink">{current.material}</p>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-secondary mb-2">Available Sizes</p>
                <div className="flex flex-wrap gap-2">
                  {current.sizes.map((s) => (
                    <span key={s} className="px-3 py-1 border border-[#e4dccb] bg-[#fffdf8] text-xs text-ixora-ink">{s}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#e4dccb] space-y-3">
              <Link
                to={`/shop?product=${current.productId}`}
                className="w-full inline-flex items-center justify-center gap-2 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] bg-ixora-emerald text-ixora-ivory hover:opacity-90"
              >
                Shop This Look
                <span className="material-symbols-outlined text-[17px]">arrow_forward</span>
              </Link>
              <Link
                to="/shop"
                className="w-full inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] border border-ixora-emerald text-ixora-emerald"
              >
                Browse Full Boutique
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
