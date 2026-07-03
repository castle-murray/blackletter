import Image from "next/image";


export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-end overflow-hidden px-6 pb-24 pt-32">
      <div className="registration-mark top-8 left-8 z-10 opacity-40" />
      <div className="registration-mark top-8 right-8 z-10 opacity-40" />

      <div className="absolute inset-0" aria-hidden>
        <Image
          src="/images/hero-roland-vg4.jpg"
          alt=""
          fill
          priority
          className="animate-slow-zoom object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl">
        <p className="animate-fade-up mb-6 text-xs font-medium uppercase tracking-[0.35em] text-accent">
          Wide Format Specialists
        </p>

        <h1
          className="animate-fade-up font-[family-name:var(--font-logo)] uppercase leading-none text-foreground"
          style={{ animationDelay: "0.1s", opacity: 0 }}
        >
          <span className="block text-[clamp(2.75rem,9vw,6.5rem)] font-bold tracking-[0.06em]">
            Blackletter
          </span>
          <span className="mt-3 block text-[clamp(1.25rem,4vw,2.5rem)] font-semibold tracking-[0.14em] text-accent">
            Print
          </span>
        </h1>

        <div
          className="animate-fade-up mt-10 flex max-w-2xl flex-col gap-6"
          style={{ animationDelay: "0.25s", opacity: 0 }}
        >
          <div className="h-px w-24 animate-line-grow bg-accent" />
          <p className="font-[family-name:var(--font-cormorant)] text-xl font-light leading-relaxed text-muted md:text-2xl">
            Large-scale printing for brands that demand presence.
            From towering banners to precision vehicle wraps — we
            print at the scale of your ambition.
          </p>
        </div>

        <div
          className="animate-fade-up mt-12 flex flex-wrap gap-4"
          style={{ animationDelay: "0.4s", opacity: 0 }}
        >
          <a
            href="#contact"
            className="bg-accent px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-background transition-colors hover:bg-accent-dim"
          >
            Start a Project
          </a>
          <a
            href="#services"
            className="border border-border px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-foreground transition-colors hover:border-muted hover:text-accent"
          >
            View Services
          </a>
        </div>

        <div
          className="animate-fade-up mt-24 grid grid-cols-3 gap-8 border-t border-border pt-8 md:max-w-lg"
          style={{ animationDelay: "0.55s", opacity: 0 }}
        >
          {[
            { value: "54″", label: "Max Width" },
            { value: "1,800", label: "DPI Max" },
            { value: "Print & Cut", label: "Integrated" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-[family-name:var(--font-cormorant)] text-2xl font-light text-foreground md:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}