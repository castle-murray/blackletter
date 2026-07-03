import ContactForm from "@/components/ContactForm";

const CONTACT_EMAIL = "sean@thehappyprinters.com";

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
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-foreground transition-colors hover:text-accent"
                >
                  {CONTACT_EMAIL}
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

          <ContactForm />
        </div>
      </div>
    </section>
  );
}