import { HERO_CONTENT } from '../data';

export function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 md:pt-48 md:pb-32 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-(--fg) mb-8 leading-[1.1]">
          {HERO_CONTENT.headline}
        </h1>
        <p className="text-xl md:text-2xl text-(--muted) mb-12 max-w-3xl mx-auto">
          {HERO_CONTENT.subheadline}
        </p>
        <div className="flex justify-center">
          <a
            href={HERO_CONTENT.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 bg-(--accent) text-(--accent-foreground) font-bold tracking-widest uppercase hover:opacity-90 transition-opacity"
          >
            {HERO_CONTENT.ctaText}
          </a>
        </div>
      </div>
    </section>
  );
}
