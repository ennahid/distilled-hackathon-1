import type { ReactNode } from "react";

type TableRowProps = {
  label: string;
  children: ReactNode;
  /** Drop the bottom divider on the final row. */
  last?: boolean;
};

/** Bordered table-style row used in "Price and payment" and "Location". */
export default function TableRow({ label, children, last = false }: TableRowProps) {
  return (
    <div className={`flex ${last ? "" : "border-b border-[#e6eaee]"}`}>
      <div className="w-[215px] shrink-0 border-r border-[#e6eaee] bg-[#fafbfc] px-4 py-3 text-right text-[13px] text-[#6e7b88]">
        {label}
      </div>
      <div className="flex flex-1 items-center px-4 py-3 text-[13px] text-[#333]">
        {children}
      </div>
    </div>
  );
}
