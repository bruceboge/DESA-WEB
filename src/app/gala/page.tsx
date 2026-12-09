import Image from "next/image";
import Link from "next/link";

const eventPoster = "/images/events/masquerade-dinner-2026.png";
const partnersPoster = "/images/events/masquerade-dinner-partners-2026.png";

export default function GalaPage() {
  return (
    <main className="min-h-screen bg-[#050914] text-white">
      <header className="border-b border-[#e5bd4a]/25 bg-[#071325]">
      </header>
      <section className="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#e5bd4a]">
            Dekut Engineering Students Association
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
            Masquerade Dinner
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
            Structures That Stand, Standards That Endure
          </p>
          <div
            role="status"
            className="mx-auto mt-6 max-w-2xl rounded-2xl border border-[#e5bd4a]/40 bg-[#101a31] px-5 py-4 text-sm leading-6 text-slate-200"
          >
            <strong className="text-[#f0ca57]">The gala is sold out.</strong>{" "}
            Reservations are closed.
          </div>
        </div>

        <figure className="mx-auto max-w-2xl overflow-hidden rounded-2xl border border-[#e5bd4a]/50 bg-black shadow-[0_24px_80px_rgba(0,0,0,0.5)]">
          <Image
            src={eventPoster}
            alt="DESA Masquerade Dinner poster: 4 December 2026, 6:00 PM till late at Mpeta House, Nyeri. Theme: Structures That Stand, Standards That Endure."
            width={768}
            height={960}
            priority
            sizes="(max-width: 640px) 100vw, 672px"
            className="h-auto w-full"
          />
        </figure>

        <section aria-labelledby="partners-heading" className="mx-auto mt-12 max-w-5xl">
          <h2
            id="partners-heading"
            className="mb-4 text-center text-sm font-bold uppercase tracking-[0.24em] text-[#e5bd4a]"
          >
            Sponsors &amp; partners
          </h2>
          <figure className="overflow-hidden rounded-2xl border border-[#e5bd4a]/50 bg-black shadow-xl">
            <Image
              src={partnersPoster}
              alt="DESA Masquerade Dinner sponsors and partners poster, featuring Kenya Power, the Institution of Engineers of Kenya, and partner engineering student associations."
              width={1152}
              height={768}
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="h-auto w-full"
            />
          </figure>
        </section>

        <p className="mt-8 text-center text-xs tracking-[0.18em] text-slate-400">
          SAME PASSION <span className="px-2 text-[#e5bd4a]">|</span> BRIGHTER
          POSSIBILITIES
        </p>
      </section>
    </main>
  );
}
