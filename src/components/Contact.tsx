export default function Contact() {
  return (
    <section id="contact" className="relative border-t border-border px-6 py-32">
      <div className="registration-mark bottom-8 left-8 opacity-40" />
      <div className="registration-mark bottom-8 right-8 opacity-40" />

      <div className="mx-auto max-w-6xl">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-accent">
              Contact
            </p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-4xl font-light leading-tight text-foreground md:text-5xl">
              Let&apos;s print
              <br />
              <span className="italic">something big</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
              Ready to start? Send us your project details and we&apos;ll
              respond with a quote within one business day.
            </p>

            <div className="mt-12 space-y-4 text-sm">
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-muted">
                  Email
                </p>
                <a
                  href="mailto:hello@blackletterprint.com"
                  className="text-foreground transition-colors hover:text-accent"
                >
                  hello@blackletterprint.com
                </a>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-muted">
                  Phone
                </p>
                <a
                  href="tel:+15551234567"
                  className="text-foreground transition-colors hover:text-accent"
                >
                  (555) 123-4567
                </a>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-muted">
                  Hours
                </p>
                <p className="text-foreground">Mon–Fri, 8am–6pm</p>
              </div>
            </div>
          </div>

          <form className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-muted">
                  Name
                </span>
                <input
                  type="text"
                  name="name"
                  className="w-full border-b border-border bg-transparent py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-accent"
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-muted">
                  Email
                </span>
                <input
                  type="email"
                  name="email"
                  className="w-full border-b border-border bg-transparent py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-accent"
                  placeholder="you@company.com"
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-muted">
                Project Details
              </span>
              <textarea
                name="details"
                rows={4}
                className="w-full resize-none border-b border-border bg-transparent py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-accent"
                placeholder="Dimensions, quantity, timeline, substrate preferences..."
              />
            </label>

            <button
              type="submit"
              className="w-full bg-accent py-4 text-xs font-semibold uppercase tracking-[0.2em] text-background transition-colors hover:bg-accent-dim sm:w-auto sm:px-12"
            >
              Request Quote
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}