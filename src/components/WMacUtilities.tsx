import { ArrowLeft, ArrowRight, Monitor } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from './SEO';

const title = 'W Mac Utilities';
const description = 'A native macOS utility for capturing and annotating screenshots, extracting and translating text, and recording walkthroughs.';

const projectDetails = [
  { label: 'Company', value: 'Wynn Solutions Myanmar' },
  { label: 'Role', value: 'Founder / Software Architect / Developer' },
  { label: 'Platform', value: 'macOS 15+' },
  { label: 'Development status', value: 'Completed' },
  { label: 'Category', value: 'Desktop Application Development / System Utilities' },
];

function ProjectDetails() {
  return (
    <dl className="grid gap-4 sm:grid-cols-2">
      {projectDetails.map(({ label, value }) => (
        <div key={label}>
          <dt className="text-xs font-semibold text-muted-foreground">{label}</dt>
          <dd className="mt-1 text-sm font-medium text-foreground">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function WMacUtilitiesPortfolio() {
  return (
    <section id="product-portfolio" aria-labelledby="product-portfolio-title" className="py-16 sm:py-20 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="product-portfolio-title" className="mb-6 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Product Portfolio
        </h2>
        <article className="studio-card grid gap-8 p-6 sm:p-8 lg:grid-cols-2">
          <div>
            <Monitor aria-hidden="true" className="mb-4 h-7 w-7 text-neutral-700 dark:text-champagne" />
            <h3 className="text-2xl font-bold text-foreground">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
            <Link to="/case-studies/w-mac-utilities" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-neutral-700 hover:underline dark:text-neutral-300">
              Read the W Mac Utilities case study <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <ProjectDetails />
        </article>
      </div>
    </section>
  );
}

export function WMacUtilitiesCaseStudy() {
  return (
    <main className="relative mx-auto max-w-4xl px-4 pb-20 pt-28 sm:px-6 sm:pt-36 lg:px-8">
      <SEO title={`${title} Case Study | Wynn Solutions Myanmar`} description={description} />
      <Link to="/#product-portfolio" className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-700 hover:underline dark:text-neutral-300">
        <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to Product Portfolio
      </Link>
      <header className="mb-8 mt-6">
        <p className="mb-2 text-sm font-semibold text-muted-foreground">macOS Desktop Application Case Study</p>
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">{title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{description}</p>
      </header>

      <div className="studio-card p-6 sm:p-8">
        <ProjectDetails />
      </div>

      <div className="mt-10 space-y-9 text-base leading-relaxed text-muted-foreground">
        <section>
          <h2 className="mb-3 text-2xl font-bold text-foreground">Project goal</h2>
          <p>Bring common screen documentation tasks into one Mac app so users can prepare an annotated bug report, translate text from a screenshot, or record a walkthrough.</p>
        </section>
        <section>
          <h2 className="mb-3 text-2xl font-bold text-foreground">Product workflows</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Capture part of a screen or open an image, add markup or obscure sensitive details, and copy or export the result.</li>
            <li>Extract text from an image with Vision OCR, edit it, and translate it with Apple Translation.</li>
            <li>Record a window or display with optional narration and a webcam overlay, then review and trim the MP4.</li>
          </ul>
        </section>
        <section>
          <h2 className="mb-3 text-2xl font-bold text-foreground">Engineering decisions</h2>
          <p>SwiftUI and AppKit provide the native interface, while ScreenCaptureKit and AVFoundation handle recording and media processing. The markup editor uses the same renderer for preview, clipboard, and export so annotations remain consistent. Recording review retains unsaved media so users can retry a failed export.</p>
        </section>
        <section>
          <h2 className="mb-3 text-2xl font-bold text-foreground">Outcome and verification</h2>
          <p>W Mac Utilities expanded Wynn Solutions Myanmar’s portfolio into native macOS desktop development. Version 0.2.0 passed local build and automated behavior checks on Apple silicon. Interactive capture and export QA, Developer ID signing, and notarization remain pending for that build.</p>
        </section>
      </div>
    </main>
  );
}
