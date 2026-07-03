const steps = [
  {
    number: "01",
    title: "Consult",
    description:
      "Tell us about your project — dimensions, substrate, timeline, and vision. We advise on the best approach.",
  },
  {
    number: "02",
    title: "Proof",
    description:
      "Receive a color-calibrated proof for approval. We don't print until you're satisfied with every detail.",
  },
  {
    number: "03",
    title: "Produce",
    description:
      "Your job runs through wide-format print-and-cut production with quality checks throughout.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Finished, packaged, and ready to install. Local pickup or shipped flat and protected to your door.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-accent">
            How It Works
          </p>
          <h2 className="font-[family-name:var(--font-cormorant)] text-4xl font-light text-foreground md:text-5xl">
            From file to finished
          </h2>
        </div>

        <div className="relative">
          <div
            className="absolute top-8 right-0 left-0 hidden h-px bg-border lg:block"
            aria-hidden
          />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                <span className="font-[family-name:var(--font-blackletter)] text-5xl text-accent/15">
                  {step.number}
                </span>
                <h3 className="mt-4 text-sm font-semibold uppercase tracking-[0.15em] text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}