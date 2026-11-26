import { useEffect, useRef, useState } from 'react';

const TOTAL = 240;
const SRC_W = 1280;
const SRC_H = 720;

const frameSrc = (n) => `/images/ixora-frames/ezgif-frame-${String(n).padStart(3, '0')}.jpg`;

export default function ScrollCanvas() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const currentFrameRef = useRef(0);

  const [loadedCount, setLoadedCount] = useState(0);
  const [showPreloader, setShowPreloader] = useState(true);
  const [frameIndex, setFrameIndex] = useState(0);
  const [hintHidden, setHintHidden] = useState(false);

  useEffect(() => {
    let loaded = 0;
    const imgs = new Array(TOTAL);
    let mounted = true;

    const drawContain = (img) => {
      const canvas = canvasRef.current;
      if (!canvas || !img || !img.complete || !img.naturalWidth) return;
      const ctx = canvas.getContext('2d');
      const cssW = canvas.offsetWidth;
      const cssH = canvas.offsetHeight;
      ctx.clearRect(0, 0, cssW, cssH);
      const scale = Math.min(cssW / SRC_W, cssH / SRC_H);
      const drawW = SRC_W * scale;
      const drawH = SRC_H * scale;
      ctx.drawImage(img, (cssW - drawW) / 2, (cssH - drawH) / 2, drawW, drawH);
    };

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      const cssW = canvas.offsetWidth;
      const cssH = canvas.offsetHeight;
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      drawContain(imgs[currentFrameRef.current]);
    };

    const onLoad = () => {
      if (!mounted) return;
      loaded += 1;
      setLoadedCount(loaded);
      if (loaded === TOTAL) {
        resizeCanvas();
        drawContain(imgs[0]);
        setTimeout(() => mounted && setShowPreloader(false), 350);
      }
    };

    for (let i = 0; i < TOTAL; i++) {
      const img = new Image();
      img.onload = onLoad;
      img.onerror = onLoad;
      img.src = frameSrc(i + 1);
      imgs[i] = img;
    }
    imagesRef.current = imgs;

    let rafId = null;
    const onScroll = () => {
      if (loaded < TOTAL || !sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const travel = sectionRef.current.offsetHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, -rect.top / travel));
      const idx = Math.round(progress * (TOTAL - 1));
      if (idx > 0) setHintHidden(true);

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        currentFrameRef.current = idx;
        setFrameIndex(idx);
        drawContain(imgs[idx]);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resizeCanvas);
    return () => {
      mounted = false;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <>
      {showPreloader && (
        <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-8 bg-[#0a0905]">
          <div className="text-center space-y-2">
            <p className="text-xs tracking-[0.3em] text-white/40 uppercase">Sustainable Elegance</p>
            <h1 className="font-serif text-4xl text-white">IXORA</h1>
          </div>
          <div className="w-64 h-px bg-white/10 relative overflow-hidden rounded-full">
            <div
              className="absolute left-0 top-0 h-full bg-white/70 transition-all duration-100"
              style={{ width: `${(loadedCount / TOTAL) * 100}%` }}
            />
          </div>
          <p className="text-xs text-white/40 tracking-widest tabular-nums">
            {loadedCount} / {TOTAL}
          </p>
        </div>
      )}

      <section ref={sectionRef} style={{ height: 'calc(100vh + 2880px)' }}>
        <div className="sticky top-0 w-full h-screen overflow-hidden bg-[#0a0905]">
          <canvas ref={canvasRef} className="block absolute inset-0 w-full h-full" aria-label="IXORA animation frame" />

          <div
            className="pointer-events-none absolute inset-0 flex flex-col justify-end p-8 md:p-16"
            style={{ background: 'linear-gradient(to top, rgba(10,9,5,0.65) 0%, rgba(10,9,5,0.18) 40%, transparent 100%)' }}
          >
            <div className="space-y-2 max-w-xl">
              <p className="text-xs tracking-[0.25em] uppercase text-white/55">Sustainable Elegance</p>
              <h2 className="font-serif text-[clamp(28px,4vw,40px)] leading-tight text-white/95">
                The Living Collection
              </h2>
            </div>
            <div className="mt-6 flex items-center gap-4">
              <div className="flex-1 max-w-[200px] h-px bg-white/15 relative overflow-hidden">
                <div
                  className="absolute left-0 top-0 h-full bg-white/60 transition-all duration-100"
                  style={{ width: `${(frameIndex / (TOTAL - 1)) * 100}%` }}
                />
              </div>
              <span className="text-xs text-white/45 tabular-nums tracking-widest">
                {String(frameIndex + 1).padStart(3, '0')} / {TOTAL}
              </span>
            </div>
          </div>

          <div
            className={`absolute bottom-10 right-10 md:right-16 flex flex-col items-center gap-2 text-white/35 transition-opacity duration-500 ${
              hintHidden ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <span className="text-[10px] tracking-widest uppercase">scroll</span>
            <div className="bounce-y">
              <span className="material-symbols-outlined text-[22px]">keyboard_arrow_down</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
