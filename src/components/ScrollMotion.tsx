import { useEffect } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { useLocation } from 'react-router-dom';

export default function ScrollMotion() {
  const { pathname } = useLocation();
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (reduced || !window.IntersectionObserver) return;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.classList.toggle('scroll-enter', entry.isIntersecting);
      }
    });
    // Animate individual blocks so a long section never hides its visible content.
    const blocks = document.querySelectorAll(
      'main :is(h1, h2, .studio-feature, .studio-card, .browser-window, .reveal-row), #contact form'
    );
    blocks.forEach(block => observer.observe(block));
    return () => {
      observer.disconnect();
      blocks.forEach(block => block.classList.remove('scroll-enter'));
    };
  }, [pathname, reduced]);

  return reduced ? null : (
    <motion.div aria-hidden="true" style={{ scaleX: scrollYProgress }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-leaf" />
  );
}
