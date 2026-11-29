import { BENEFITS } from '../data';

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-20 bg-(--fg) text-(--bg)">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase mb-4 opacity-70">
            Why Choose Us
          </h2>
          <h3 className="text-4xl font-black tracking-tighter">
            Excellence in Every Campaign
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {BENEFITS.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="mb-6 p-4 border border-(--bg) rounded-full">
                  <Icon size={32} strokeWidth={1.5} />
                </div>
                <h4 className="text-xl font-bold mb-4 tracking-tight">
                  {benefit.title}
                </h4>
                <p className="text-(--bg) opacity-80 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
