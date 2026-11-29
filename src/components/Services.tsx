import { SERVICES } from '../data';

export function Services() {
  return (
    <section id="services" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-sm font-bold tracking-[0.2em] text-(--muted) uppercase mb-4">
            Our Services
          </h2>
          <h3 className="text-4xl font-black tracking-tighter text-(--fg)">
            Strategic Solutions for Modern Brands
          </h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index} 
                className="p-8 border border-(--border) hover:border-(--fg) transition-colors group"
              >
                <div className="mb-6 text-(--fg) group-hover:scale-110 transition-transform duration-300">
                  <Icon size={32} strokeWidth={1.5} />
                </div>
                <h4 className="text-xl font-bold text-(--fg) mb-3 tracking-tight">
                  {service.title}
                </h4>
                <p className="text-(--muted) leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
