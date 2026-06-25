"use client";

import { useMemo, useState } from "react";
import { categories, topCategories } from "@/lib/categories";
import { TagIcon, ClipboardIcon, CloseIcon, SparkleIcon } from "@/components/icons";
import dynamic from "next/dynamic";

// dotLottie player is a browser-only (WASM) component — load it client-side only.
const DotLottieReact = dynamic(
  () => import("@lottiefiles/dotlottie-react").then((m) => m.DotLottieReact),
  { ssr: false },
);

type CategoryStepProps = {
  onSelect: (top: string, sub: string) => void;
  onOpenAi: () => void;
};

type Match = { top: string; sub: string | null };

function CategoryButton({
  label,
  hint,
  onClick,
}: {
  label: string;
  hint?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mb-4 block w-full break-inside-avoid rounded-[8px] bg-[#f3f5f8] px-4 py-[17px] text-center transition-colors hover:bg-[#e8edf3]"
    >
      <span className="block text-[15px] font-bold text-[#5e8fd6]">{label}</span>
      {hint ? (
        <span className="mt-0.5 block text-[12px] font-normal text-[#9aa4ad]">
          {hint}
        </span>
      ) : null}
    </button>
  );
}

export default function CategoryStep({ onSelect, onOpenAi }: CategoryStepProps) {
  // Pre-filled to match the reference flow (item being listed is a "sofa").
  const [query, setQuery] = useState("");
  const [drillTop, setDrillTop] = useState<string | null>(null);

  const q = query.trim().toLowerCase();
  const searching = q.length > 0;

  const matches = useMemo<Match[]>(() => {
    if (!q) return [];
    const found: Match[] = [];
    for (const top of topCategories) {
      if (top.toLowerCase().includes(q)) found.push({ top, sub: null });
      for (const sub of categories[top]) {
        if (sub.toLowerCase().includes(q)) found.push({ top, sub });
      }
    }
    return found;
  }, [q]);

  const hasResults = matches.length > 0;

  function pickTop(top: string) {
    if (categories[top].length === 0) {
      onSelect(top, "");
      return;
    }
    setQuery("");
    setDrillTop(top);
  }

  function renderAllCategories() {
    if (drillTop) {
      const subs = categories[drillTop];
      return (
        <div>
          <button
            type="button"
            onClick={() => setDrillTop(null)}
            className="mb-4 text-[13px] font-bold text-[#2f6fb0] hover:underline"
          >
            &lsaquo; All Categories
          </button>
          <h2 className="mb-4 text-[18px] font-bold text-[#333]">{drillTop}</h2>
          {subs.length === 0 ? (
            <CategoryButton label={`Select ${drillTop}`} onClick={() => onSelect(drillTop, "")} />
          ) : (
            <div className="columns-1 [column-gap:20px] sm:columns-2 md:columns-3">
              {subs.map((sub) => (
                <CategoryButton key={sub} label={sub} onClick={() => onSelect(drillTop, sub)} />
              ))}
            </div>
          )}
        </div>
      );
    }

    return (
      <div>
        <h2 className="mb-4 text-[18px] font-bold text-[#333]">All Categories</h2>
        <div className="columns-1 [column-gap:20px] sm:columns-2 md:columns-3">
          {topCategories.map((top) => (
            <CategoryButton key={top} label={top} onClick={() => pickTop(top)} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[960px] px-6 pb-12 pt-2">
      {/* Search box */}
      <div className="mx-auto mb-7 flex max-w-[760px] items-center gap-3 rounded-[10px] border border-[#e0e4e8] bg-white px-5 py-4 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
        <TagIcon className="h-6 w-6 shrink-0 text-[#e6007e]" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setDrillTop(null);
          }}
          placeholder="Start typing to find a category…"
          className="min-w-0 flex-1 bg-transparent text-[20px] text-[#333] outline-none placeholder:text-[#b8c0c7]"
        />
        {query ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              setDrillTop(null);
            }}
            className="shrink-0 text-[#aab3bb] hover:text-[#555]"
          >
            <CloseIcon />
          </button>
        ) : null}
      </div>

      {/* AI auto-fill promo */}
      <div className="mx-auto mb-8 flex max-w-[760px] flex-wrap items-center gap-4 rounded-[10px] border border-[#f0dcb4] bg-gradient-to-r from-[#fff9f0] to-[#fdf2e1] px-5 py-4">
        {/* <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#f9a23c] to-[#f4901e] text-white">
          <SparkleIcon className="h-6 w-6" />
        </div> */}
        <div className="mx-auto mb-3 flex h-4 w-16 items-center justify-center rounded-full text-white">
              {/* <SparkleIcon className="h-6 w-6" /> */}
              <DotLottieReact
                src="/lotties/claude.lottie"
                autoplay
                loop
                className="mb-3 scale-200"
              />
            </div>
        <div className="min-w-[180px] flex-1">
          <h3 className="text-[15px] font-bold text-[#2b2b2b]">
            Hi, let me fill in your ad
          </h3>
          <p className="mt-0.5 text-[13px] text-[#6e7b88]">
            Upload a photo of your item and I&apos;ll choose the category and
            write your title &amp; description.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenAi}
          className="inline-flex shrink-0 items-center gap-2 rounded-[6px] border border-[#e08612] bg-gradient-to-b from-[#f9a23c] to-[#f4901e] px-4 py-2.5 text-[13px] font-bold text-white shadow-[0_1px_1px_rgba(0,0,0,0.06)] hover:to-[#ef8a16] cursor-pointer"
        >
          <SparkleIcon className="h-4 w-4" />
          Auto-fill with AI
        </button>
      </div>

      {/* Results when there is a query with matches */}
      {searching && hasResults ? (
        <div>
          <h2 className="mb-4 text-[18px] font-bold text-[#333]">Matching categories</h2>
          <div className="columns-1 [column-gap:20px] sm:columns-2 md:columns-3">
            {matches.map((m) => (
              <CategoryButton
                key={`${m.top}/${m.sub ?? ""}`}
                label={m.sub ?? m.top}
                hint={m.sub ? `in ${m.top}` : "Browse category"}
                onClick={() => (m.sub ? onSelect(m.top, m.sub) : pickTop(m.top))}
              />
            ))}
          </div>
        </div>
      ) : null}

      {/* No-match notice */}
      {searching && !hasResults ? (
        <div className="mb-7 flex items-center justify-center gap-2.5 text-[16px] font-bold text-[#333]">
          <ClipboardIcon className="text-[#e6007e]" />
          No matching categories? Try from list below
        </div>
      ) : null}

      {/* Full category list (shown when not searching, or as a fallback on no match) */}
      {!searching || !hasResults ? renderAllCategories() : null}
    </div>
  );
}
