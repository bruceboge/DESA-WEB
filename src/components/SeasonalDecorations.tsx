"use client";

import Image from "next/image";

const snowflakes = [
  { left: "7%", delay: "0s", duration: "9s", size: "1rem" },
  { left: "19%", delay: "2s", duration: "11s", size: "0.8rem" },
  { left: "34%", delay: "4s", duration: "10s", size: "1.1rem" },
  { left: "51%", delay: "1s", duration: "12s", size: "0.75rem" },
  { left: "68%", delay: "3s", duration: "9.5s", size: "1rem" },
  { left: "83%", delay: "5s", duration: "11.5s", size: "0.85rem" },
  { left: "94%", delay: "2.5s", duration: "10.5s", size: "1.1rem" },
];

export default function SeasonalDecorations() {
  return (
    <div
      aria-hidden="true"
      className="seasonal-decorations pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    >
      <div className="seasonal-garland absolute left-0 right-0 top-0 flex justify-around text-xl sm:text-2xl">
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
        className="seasonal-sleigh"
      />

      {snowflakes.map((flake, index) => (
        <span
          key={index}
          className="seasonal-snowflake absolute top-[-2rem] text-white"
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

      <span className="seasonal-sticker seasonal-sticker-left absolute bottom-3 left-3 text-3xl sm:bottom-5 sm:left-8 sm:text-4xl">
        🎁
      </span>
      <span className="seasonal-sticker seasonal-sticker-right absolute bottom-3 right-3 text-3xl sm:bottom-5 sm:right-8 sm:text-4xl">
        ☃️
      </span>
      <span className="seasonal-star absolute right-[12%] top-[22%] text-2xl text-[#f6c867]">
        ✨
      </span>
    </div>
  );
}
