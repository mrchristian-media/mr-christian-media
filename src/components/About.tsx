import { SITE_NAME } from '../data';

export function About() {
  return (
    <section id="about" className="py-20 bg-(--surface)">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-sm font-bold tracking-[0.2em] text-(--muted) uppercase mb-4">
              About Us
            </h2>
            <h3 className="text-4xl font-black tracking-tighter text-(--fg) mb-6">
              Redefining Digital Excellence
            </h3>
            <div className="space-y-6 text-(--muted) text-lg">
              <p>
                At <span className="font-bold text-(--fg)">{SITE_NAME}</span>, we believe that every business has a unique story waiting to be told. We bridge the gap between your brand and your target audience through data-driven strategies and creative storytelling.
              </p>
              <p>
                Our mission is simple: to empower small business owners with the same high-level marketing tools and strategies used by global brands. We don't just manage accounts; we build digital ecosystems that foster growth, trust, and long-term success.
              </p>
            </div>
          </div>
          <div className="bg-(--fg) p-8 md:p-12">
            <div className="border border-(--bg) p-8">
              <p className="text-(--bg) text-2xl font-light italic leading-relaxed">
                "In a world of noise, we provide the clarity and strategy your business needs to stand out, scale, and succeed."
              </p>
              <div className="mt-8 text-(--bg) font-bold tracking-widest uppercase text-sm">
                — The {SITE_NAME} Team
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
