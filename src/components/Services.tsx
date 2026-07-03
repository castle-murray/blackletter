import Image from "next/image";

const services = [
  {
    title: "Banners & Signage",
    description:
      "Indoor and outdoor banners, building wraps, and wayfinding systems built to withstand the elements.",
    specs: "Up to 54″ · TR3 eco-solvent",
    image: "/images/service-banners.jpg",
  },
  {
    title: "Vehicle Wraps",
    description:
      "Full and partial wraps with premium cast vinyl. Your fleet becomes a moving billboard.",
    specs: "Cast vinyl · Print & contour cut",
    image: "/images/service-wraps.jpg",
  },
  {
    title: "Trade Show Graphics",
    description:
      "Backdrops, pop-up displays, and booth panels that command attention on the show floor.",
    specs: "Banners & stands · Up to 54″",
    image: "/images/service-tradeshow-v3.jpg",
  },
  {
    title: "Fine Art Reproduction",
    description:
      "High-resolution reproduction on canvas and vinyl for artists, galleries, and interior display.",
    specs: "Up to 1,800 dpi · Color-managed",
    image: "/images/service-fineart.jpg",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-xl">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-accent">
            What We Print
          </p>
          <h2 className="font-[family-name:var(--font-cormorant)] text-4xl font-light leading-tight text-foreground md:text-5xl">
            Wide format,{" "}
            <span className="italic text-muted">narrow focus</span>
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            We don&apos;t do business cards. We do the work that fills rooms,
            covers buildings, and turns heads at 60 mph.
          </p>
        </div>

        <div className="grid gap-px bg-border md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.title}
              className="group relative overflow-hidden bg-surface transition-colors hover:bg-surface-elevated"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
              </div>

              <div className="p-8">
                <div className="mb-6 h-px w-8 bg-accent transition-all group-hover:w-16" />
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-foreground">
                  {service.title}
                </h3>
                <p className="mb-6 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-accent-dim">
                  {service.specs}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}