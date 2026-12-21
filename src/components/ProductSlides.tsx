import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { useInView, useReducedMotion } from 'framer-motion';

const products = [
  { name: 'GuanOra', detail: 'Telegram Mini App', image: 'guanora/mobile-home.webp', shape: 'phone', href: '#guanora' },
  { name: 'SaveTheDate', detail: 'Digital invitations', image: 'savethedate/mobile-envelope.webp', shape: 'invitation-phone', href: '#savethedate' },
  { name: 'PMPprep', detail: 'PMP study companion', image: 'pmp-home.png', secondImage: 'pmp-practice.png', shape: 'study-phone', href: 'https://pmp-prep.pmpstudyprepapp.workers.dev/' },
  { name: 'WMacUtilities', detail: 'Native macOS tools', image: 'w-mac-utilities.webp', shape: 'icon', href: '#product-portfolio' },
  { name: 'Wormie', detail: 'Interactive picture books', image: 'wormie.webp', shape: 'rounded-xl', href: '#wormie' },
];

export default function ProductSlides() {
  const container = useRef<HTMLDivElement>(null);
  const visible = useInView(container, { amount: 0.25 });
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(!reduced);
  const [hovered, setHovered] = useState(false);
  const active = playing && visible && !hovered;
  const product = products[index];

  useEffect(() => {
    if (!active) return;
    const timer = window.setTimeout(() => setIndex(i => (i + 1) % products.length), 5000);
    return () => window.clearTimeout(timer);
  }, [active, index]);

  function step(direction: number) {
    setPlaying(false);
    setIndex(i => (i + direction + products.length) % products.length);
  }

  return (
    <div ref={container} className="studio-feature min-w-0" role="region" aria-label="Featured products"
      aria-roledescription="carousel"
      onFocus={event => { if (event.target.matches(':focus-visible')) setPlaying(false); }}>
      <a href={product.href} onPointerEnter={e => setHovered(e.pointerType === 'mouse')}
        onPointerLeave={() => setHovered(false)} className="studio-stage" aria-label={`View ${product.name}`}>
        {products.flatMap((item, i) => [item.image, item.secondImage].map((image, side) => image && (
          <img key={image} src={`/projects/${image}`} alt="" className={item.shape} data-side={side}
            data-current={i === index} fetchPriority={i === 0 ? 'high' : 'low'} />
        )))}
      </a>
      <div className="flex items-center justify-between gap-1 pt-3">
        <a href={product.href} aria-live={active ? 'off' : 'polite'} className="text-sm">
          <strong className="flex items-center gap-1">{product.name} <ArrowUpRight size={15} /></strong>
          <span className="text-xs text-muted-foreground">{product.detail}</span>
        </a>
        <div className="slide-controls flex items-center">
          <span className="font-mono text-xs mr-2 hidden sm:inline">0{index + 1} / 0{products.length}</span>
          <button aria-label="Previous product" onClick={() => step(-1)}><ArrowLeft size={18} /></button>
          <button aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} onClick={() => setPlaying(!playing)}>
            {playing ? <Pause size={15} /> : <Play size={15} />}
          </button>
          <button aria-label="Next product" onClick={() => step(1)}><ArrowRight size={18} /></button>
        </div>
      </div>
    </div>
  );
}
