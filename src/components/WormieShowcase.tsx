import { ArrowUpRight } from 'lucide-react';

export default function WormieShowcase() {
  return (
    <section id="wormie" aria-labelledby="wormie-title" className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8">
      <div className="studio-card grid items-center gap-7 p-6 sm:p-10 md:grid-cols-2">
        <div>
          <p className="studio-label">Interactive picture books</p>
          <h2 id="wormie-title" className="studio-title">Wormie &amp; Friends Adventures</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Children ages 3–7 can follow Wormie, Farshae and Pip through illustrated English stories by Thomaz.
          </p>
          <a href="https://wormiebooks.wynnsolutionsmyanmar.com/" target="_blank" rel="noopener noreferrer"
            className="studio-action mt-6 text-sm font-semibold">
            Explore the books <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
        <div className="flex justify-center rounded-2xl bg-gradient-to-br from-mist/40 to-brand/20 py-8">
          <img src="/projects/wormie.webp" alt="Wormie and the Moon That Lost Its Light" width="900" height="675" loading="lazy" className="w-4/5 rounded-xl shadow-lg" />
        </div>
      </div>
    </section>
  );
}
