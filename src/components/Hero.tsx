import ProductSlides from './ProductSlides';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="studio-intro max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
      <div>
        <p className="studio-label">Wynn Solutions Myanmar</p>
        <h1>Product design<br />and <em>engineering.</em></h1>
        <p className="mt-7 max-w-md text-base lg:text-lg leading-relaxed text-muted-foreground">
          Led by Hein Thura Wynn, we design and build mobile apps, web platforms and native tools for macOS.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 text-sm font-semibold">
          <a href="#work" className="studio-action">View our work <ArrowDown size={16} /></a>
          <a href="#contact" className="inline-flex items-center gap-2 hover:underline underline-offset-4">
            Get in touch <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      <ProductSlides />
    </section>
  );
}
