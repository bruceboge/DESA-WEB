import React from "react";
import Image from "next/image";
import Link from "next/link";
import campusImage from "../../public/images/dekut-campus.webp";
import { ArrowRightIcon } from "./Icons";

const snowflakes = [
  { left: "7%", delay: "0s", duration: "9s", size: "1rem" },
  { left: "19%", delay: "2s", duration: "11s", size: "0.8rem" },
  { left: "34%", delay: "4s", duration: "10s", size: "1.1rem" },
  { left: "51%", delay: "1s", duration: "12s", size: "0.75rem" },
  { left: "68%", delay: "3s", duration: "9.5s", size: "1rem" },
  { left: "83%", delay: "5s", duration: "11.5s", size: "0.85rem" },
  { left: "94%", delay: "2.5s", duration: "10.5s", size: "1.1rem" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="christmas-home-hero relative flex flex-col justify-between overflow-hidden bg-[#071325] text-white min-h-[480px] sm:min-h-[540px] lg:min-h-[620px]"
    >
      <div className="absolute inset-0 z-0 bg-[#071325]">
        <Image
          src={campusImage}
          alt="Dedan Kimathi University of Technology (DeKUT) Main Campus Aerial View"
          fill
          sizes="100vw"
          priority
          placeholder="blur"
          className="scale-105 object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-[#071325]/75" />
        <div className="christmas-home-glow absolute inset-0" />
      </div>

      <div
        aria-hidden="true"
        className="christmas-home-decorations pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      >
        <div className="christmas-home-garland absolute left-0 right-0 top-0 flex justify-around text-xl sm:text-2xl">
          <span>🎄</span>
          <span>⭐</span>
          <span>🎀</span>
          <span>⭐</span>
          <span>🎄</span>
          <span>⭐</span>
          <span>🎀</span>
        </div>

        <Image
          src="/images/desa-santa-sleigh.png"
          alt=""
          width={560}
          height={320}
          sizes="(max-width: 640px) 170px, 290px"
          className="desa-santa-sleigh"
        />

        {snowflakes.map((flake, index) => (
          <span
            key={index}
            className="christmas-home-snowflake absolute top-[-2rem] text-white"
            style={{
              left: flake.left,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
              fontSize: flake.size,
            }}
          >
            ❄
          </span>
        ))}

        <span className="christmas-home-sticker christmas-home-sticker-left absolute bottom-5 left-3 text-3xl sm:bottom-8 sm:left-8 sm:text-5xl">
          🎁
        </span>
        <span className="christmas-home-sticker christmas-home-sticker-right absolute bottom-5 right-3 text-3xl sm:bottom-8 sm:right-8 sm:text-5xl">
          ☃️
        </span>
        <span className="christmas-home-star absolute right-[12%] top-[22%] text-2xl text-[#f6c867]">
          ✨
        </span>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-7 sm:px-6 sm:py-9 lg:px-8 lg:py-10">
        <div className="grid grid-cols-1 items-center gap-5 sm:gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-3 sm:col-span-10 sm:col-start-2 sm:space-y-4">
            <div className="inline-flex items-center gap-2 border-2 border-[#f6c867] bg-[#0a5c36] px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-white shadow-[3px_3px_0_0_#e5a93c]">
              <span aria-hidden="true">🎅</span>
              Official Students Body
              <span aria-hidden="true">🎄</span>
            </div>

            <div className="max-w-max border-l-4 border-[#e5a93c] bg-[#071325]/55 px-3 py-2 backdrop-blur-sm sm:px-4">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#f6c867] sm:text-sm">
                🎄 Merry Christmas &amp; a Happy New Year, DESA family! 🎁
              </p>
            </div>

            <h1 className="text-3xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Inspiring Engineering Minds.
              <span className="block text-[#e5a93c]">
                Shaping Kenya&apos;s Future.
              </span>
            </h1>

            <p className="text-sm leading-relaxed text-slate-200 sm:max-w-4xl sm:text-lg">
              Welcome to the official page of the{" "}
              <strong className="font-semibold text-white">
                DeKUT Engineering Students Association (DESA)
              </strong>{" "}
              at{" "}
              <strong className="font-semibold text-white">
                Dedan Kimathi University of Technology (DeKUT)
              </strong>
              . We bring together student engineers across Mechatronics,
              Mechanical, Electrical, Civil, and Chemical disciplines.
            </p>

            <div className="grid grid-cols-2 items-stretch gap-3 pt-1 sm:flex sm:items-center sm:gap-4">
              <Link
                href="/membership#register"
                className="flex min-h-12 items-center justify-center gap-2 border-2 border-[#f6c867] bg-[#0a5c36] px-3 py-3 text-center text-xs font-extrabold uppercase tracking-wide text-white shadow-[4px_4px_0_0_#e5a93c] transition-colors hover:bg-[#0d7343] sm:px-6 sm:text-sm"
              >
                Join DESA
                <span aria-hidden="true">🎁</span>
              </Link>

              <Link
                href="/news-events"
                className="flex min-h-12 items-center justify-center gap-1.5 border-2 border-white/80 bg-[#071325]/55 px-3 py-3 text-center text-xs font-bold uppercase tracking-wide text-white transition-colors hover:border-[#f6c867] hover:text-[#f6c867] sm:gap-2 sm:px-6 sm:text-sm"
              >
                Explore Events
                <ArrowRightIcon className="h-4 w-4 shrink-0" />
              </Link>
            </div>

            <div className="hidden border-t border-[#e5a93c]/70 pt-4 text-xs text-slate-200 sm:flex sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-2">
              <span>Official Student Body</span>
              <span>Engineering Centered</span>
              <span>Innovation &amp; Tech Hub</span>
              <span className="font-bold text-[#f6c867]">
                Season&apos;s greetings! ✨
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
