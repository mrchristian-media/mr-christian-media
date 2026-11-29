import { PROJECTS } from '../data';

export function Portfolio() {
  return (
    <section id="work" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-sm font-bold tracking-[0.2em] text-(--muted) uppercase mb-4">
            Our Work
          </h2>
          <h3 className="text-4xl font-black tracking-tighter text-(--fg)">
            Proven Results & Success Stories
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <div 
              key={index} 
              className="group border border-(--border) p-8 hover:bg-(--surface) transition-colors"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold tracking-widest uppercase text-(--muted) border border-(--border) px-3 py-1">
                  {project.category}
                </span>
              </div>
              <h4 className="text-2xl font-bold text-(--fg) mb-3 tracking-tight">
                {project.title}
              </h4>
              <p className="text-(--muted) leading-relaxed">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
