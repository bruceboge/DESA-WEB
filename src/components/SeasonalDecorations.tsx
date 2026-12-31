"use client";

export default function SeasonalDecorations() {
  return (
    <div
      aria-hidden="true"
      className="seasonal-decorations pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    >
      <span className="seasonal-star absolute left-[8%] top-[20%] text-lg text-[#f6c867]">✦</span>
      <span className="seasonal-star absolute right-[10%] top-[26%] text-2xl text-[#f6c867]">✨</span>
    </div>
  );
}
