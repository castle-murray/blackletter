import Banner from "@/components/Banner";

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <Banner className="h-7 w-auto max-w-[200px] opacity-70 sm:max-w-none" />
        <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
          &copy; {new Date().getFullYear()} Blackletter Print. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}