import type { ReactNode } from "react";

type PanelProps = {
  title: string;
  children: ReactNode;
  /** Override the body wrapper classes (e.g. remove padding for table layouts). */
  bodyClassName?: string;
};

export default function Panel({
  title,
  children,
  bodyClassName = "p-4",
}: PanelProps) {
  return (
    <section className="mx-auto mt-4 max-w-[680px] overflow-hidden rounded-[3px] border border-[#d3dbe2] bg-white shadow-[0_1px_1px_rgba(0,0,0,0.02)]">
      <header className="border-b border-[#cdd6dd] bg-gradient-to-b from-[#e7ecf0] to-[#d9e1e6] px-4 py-2.5 text-[13px] font-bold text-[#58656e]">
        {title}
      </header>
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}
