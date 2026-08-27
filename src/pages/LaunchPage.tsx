import { LoomLogo } from "../components/LoomLogo";

export function LaunchPage() {
  return (
    <main className="min-h-screen bg-brand-cream flex flex-col items-center justify-center px-6 pt-24 pb-16 text-center">
      <LoomLogo />
      <p className="mt-10 text-xs tracking-[0.25em] uppercase text-brand-dark/45">Est. 2026</p>
      <h1 className="mt-6 text-4xl md:text-6xl text-brand-dark tracking-tight">Launching soon</h1>
      <p className="mt-5 max-w-md text-brand-dark/70 leading-relaxed">
        Loom is an AI coding agent for the terminal. The site is live. The product is being prepared
        for launch.
      </p>
    </main>
  );
}
