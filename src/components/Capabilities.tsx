import Image from "next/image";

const capabilities = [
  {
    label: "Print Width",
    value: "Up to 54 inches",
    detail: "11.7″–54″ printable width on roll media up to 52.9″",
  },
  {
    label: "Resolution",
    value: "Up to 1,800 dpi",
    detail: "Piezo inkjet with ultra-fine droplet control",
  },
  {
    label: "Ink Technology",
    value: "TR3 Eco-Solvent",
    detail: "Expanded gamut up to 8 colors including Red, Orange, Green & White",
  },
  {
    label: "Workflow",
    value: "VersaWorks 7",
    detail: "ICC-profiled RIP with True Rich Color and Direct Print",
  },
  {
    label: "Finishing",
    value: "Print & Cut",
    detail: "Integrated contour cutting with perforation cut for decals and labels",
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="relative border-y border-border bg-surface px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-accent">
              Capabilities
            </p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-4xl font-light leading-tight text-foreground md:text-5xl">
              Built for scale,
              <br />
              <span className="italic">refined in detail</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
              TR3 eco-solvent inks, ICC-profiled color management, and
              integrated print-and-cut finishing. Every job is proofed and
              color-calibrated before production.
            </p>

            <div className="relative mt-12 hidden aspect-[4/3] overflow-hidden border border-border lg:block">
              <Image
                src="/images/capabilities-artistic.jpg"
                alt="Wide format printer in dramatic low light"
                fill
                className="object-cover brightness-[0.85] contrast-[1.05] saturate-[0.85]"
                sizes="(max-width: 1024px) 0px, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-transparent" />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse at center, transparent 50%, rgba(8,8,8,0.35) 100%)",
                }}
              />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-[family-name:var(--font-blackletter)] text-5xl text-accent/80">
                  54″
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-muted">
                  Maximum Print Width
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-0">
            {capabilities.map((cap, i) => (
              <div
                key={cap.label}
                className={`flex items-start justify-between gap-8 border-border py-6 ${
                  i !== capabilities.length - 1 ? "border-b" : ""
                }`}
              >
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-muted">
                    {cap.label}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-cormorant)] text-xl text-foreground">
                    {cap.value}
                  </p>
                  <p className="mt-1 text-xs text-muted">{cap.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}