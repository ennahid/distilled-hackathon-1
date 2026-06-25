import type { ReactNode } from "react";

type FormRowProps = {
  label: string;
  children: ReactNode;
};

/** Open label/field row used inside the "Describe your item" panel. */
export default function FormRow({ label, children }: FormRowProps) {
  return (
    <div className="flex items-start py-2.5">
      <div className="w-[150px] shrink-0 pr-4 pt-[6px] text-right text-[13px] text-[#6e7b88]">
        {label}
      </div>
      <div className="flex-1 pt-[2px] text-[13px] text-[#333]">{children}</div>
    </div>
  );
}
