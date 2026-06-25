"use client";

import { useCallback, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  // SparkleIcon, // kept for the Lottie fallback — see hero icon below
  CloseIcon,
  ImageIcon,
} from "@/components/icons";
import { categories, topCategories } from "@/lib/categories";

// dotLottie player is a browser-only (WASM) component — load it client-side only.
const DotLottieReact = dynamic(
  () => import("@lottiefiles/dotlottie-react").then((m) => m.DotLottieReact),
  { ssr: false },
);

export type AnalyzeResult = {
  category: string;
  subcategory: string;
  title: string;
  description: string;
};

type Phase = "prompt" | "analyzing" | "review" | "error";

type AiAutofillModalProps = {
  open: boolean;
  onClose: () => void;
  onResult: (result: AnalyzeResult, photoUrl: string | null) => void;
};

export default function AiAutofillModal({
  open,
  onClose,
  onResult,
}: AiAutofillModalProps) {
  const [phase, setPhase] = useState<Phase>("prompt");
  const [preview, setPreview] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Editable AI suggestions shown in the review step.
  const [top, setTop] = useState("");
  const [sub, setSub] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const analyze = useCallback(async (file: File) => {
    setPreview(URL.createObjectURL(file));
    setPhase("analyzing");
    try {
      const form = new FormData();
      form.append("image", file);
      const res = await fetch("/api/analyze-image", {
        method: "POST",
        body: form,
      });
      if (!res.ok) throw new Error("Request failed");
      const data = (await res.json()) as AnalyzeResult;
      setTop(data.category);
      setSub(data.subcategory);
      setTitle(data.title);
      setDescription(data.description);
      setPhase("review");
    } catch {
      setPhase("error");
    }
  }, []);

  function resetState() {
    setPhase("prompt");
    setPreview(null);
    setDragActive(false);
  }

  // Close + reset so the next open starts fresh on the upload step.
  function handleClose() {
    resetState();
    onClose();
  }

  // Use the (possibly edited) suggestions and advance to the details step.
  function handleProceed() {
    onResult({ category: top, subcategory: sub, title, description }, preview);
    resetState();
  }

  function changeTop(newTop: string) {
    setTop(newTop);
    setSub(categories[newTop]?.[0] ?? "");
  }

  if (!open) return null;

  const reviewSubs = top ? (categories[top] ?? []) : [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="AI auto-fill"
      onClick={handleClose}
    >
      <div
        className="relative w-[500px] max-w-full rounded-[12px] bg-white p-7 shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={handleClose}
          className="absolute right-3.5 top-3.5 text-[#aab3bb] transition-colors hover:text-[#555]"
        >
          <CloseIcon />
        </button>

        {phase === "prompt" && (
          <div className="text-center">
            <div className="mx-auto mb-3 flex h-20 w-28 items-center justify-center rounded-full text-white">
              {/* <SparkleIcon className="h-6 w-6" /> */}
              <DotLottieReact
                src="/lotties/claude.lottie"
                autoplay
                loop
                className="h-28 w-28"
              />
            </div>
            <h2 className="text-[20px] font-bold text-[#2b2b2b]">
              Try AI auto-fill
            </h2>
            <p className="mx-auto mt-2 max-w-[350px] text-[13px] leading-relaxed text-[#6e7b88]">
              Upload a photo of your item and our AI will pick the category and
              write your title &amp; description, then take you straight to the
              details.
            </p>

            <label
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                const file = e.dataTransfer.files?.[0];
                if (file) analyze(file);
              }}
              className={`mt-5 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[8px] border-2 border-dashed px-6 py-8 transition-colors ${
                dragActive
                  ? "border-[#4187cf] bg-[#eef6fd]"
                  : "border-[#c3d0db] bg-[#fbfcfd] hover:border-[#9fb6c9]"
              }`}
            >
              <ImageIcon className="h-7 w-7 text-[#9fb1bf]" />
              <span className="text-[13px] text-[#6e7b88]">
                <span className="font-bold text-[#4187cf]">Upload a photo</span>{" "}
                or drag it here
              </span>
              <span className="text-[11px] text-[#9aa4ad]">PNG or JPG</span>
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) analyze(file);
                }}
              />
            </label>

            <p className="mt-4 text-[11px] text-[#9aa4ad]">
              ✨ Beta. you can edit everything afterwards.
            </p>
          </div>
        )}

        {phase === "analyzing" && (
          <div className="py-2 text-center">
            {preview ? (
              <div className="relative mx-auto mb-4 aspect-[4/3] w-full max-w-[360px] overflow-hidden rounded-[10px] bg-[#f4f6f9]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={preview}
                  alt="Your upload"
                  className="h-full w-full object-contain"
                />
                {/* Scanning effect overlaid on the photo */}
                <DotLottieReact
                  src="/lotties/scanner.lottie"
                  autoplay
                  loop
                  className="pointer-events-none absolute inset-0 h-full w-full"
                />
              </div>
            ) : null}
            <span className="mx-auto block h-8 w-8 animate-spin rounded-full border-[3px] border-[#e3e8ec] border-t-[#4187cf]" />
            <p className="mt-3 text-[14px] font-bold text-[#2b2b2b]">
              Analyzing your photo…
            </p>
            <p className="mt-1 text-[12px] text-[#9aa4ad]">
              Detecting category, title &amp; description
            </p>
          </div>
        )}

        {phase === "review" && (
          <div>
            <h2 className="text-center text-[19px] font-bold text-[#2b2b2b]">
              Here&apos;s what our AI found
            </h2>
            <p className="mx-auto mt-1 max-w-[360px] text-center text-[12px] text-[#9aa4ad]">
              Review and tweak the details, then continue.
            </p>

            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={preview}
                alt="Your upload"
                className="mx-auto mb-4 mt-4 h-[72px] w-[72px] rounded-[8px] object-contain"
              />
            ) : null}

            <div className="space-y-3 text-left">
              <div>
                <label className="mb-1 block text-[12px] font-bold text-[#6e7b88]">
                  Category
                </label>
                <div className="space-y-2">
                  <select
                    value={top}
                    onChange={(e) => changeTop(e.target.value)}
                    className="adv-select w-full"
                  >
                    {topCategories.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <select
                    value={sub}
                    onChange={(e) => setSub(e.target.value)}
                    disabled={reviewSubs.length === 0}
                    className="adv-select w-full disabled:opacity-50"
                  >
                    {reviewSubs.length === 0 ? (
                      <option value="">— No subcategories —</option>
                    ) : (
                      reviewSubs.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))
                    )}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[12px] font-bold text-[#6e7b88]">
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="adv-input w-full"
                />
              </div>

              <div>
                <label className="mb-1 block text-[12px] font-bold text-[#6e7b88]">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="adv-input h-[90px] w-full resize-none"
                />
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleClose}
                className="cursor-pointer text-[13px] font-bold text-[#6e7b88] transition-colors hover:text-[#333] hover:underline"
              >
                Fill manually
              </button>
              <button
                type="button"
                onClick={handleProceed}
                className="inline-flex cursor-pointer items-center gap-2 rounded-[6px] border border-[#e08612] bg-gradient-to-b from-[#f9a23c] to-[#f4901e] px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_1px_1px_rgba(0,0,0,0.06)] transition-colors hover:to-[#ef8a16]"
              >
                Proceed
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        )}

        {phase === "error" && (
          <div className="py-3 text-center">
            <p className="text-[14px] font-bold text-[#cf3b3b]">
              Couldn&apos;t analyze that photo
            </p>
            <p className="mx-auto mt-1 max-w-[320px] text-[12px] text-[#6e7b88]">
              The AI service is still under construction. Please try again in a
              moment.
            </p>
            <button
              type="button"
              onClick={() => {
                setPreview(null);
                setPhase("prompt");
              }}
              className="upload-btn mt-4"
            >
              Try again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
