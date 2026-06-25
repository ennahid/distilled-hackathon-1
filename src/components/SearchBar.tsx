import { CaretDown, SearchIcon } from "@/components/icons";

export default function SearchBar() {
  return (
    <div className="w-full border-b border-[#dcdcdc] bg-[#ececec]">
      <div className="flex h-[52px] items-center gap-3 px-5">
        <button
          type="button"
          className="inline-flex shrink-0 items-center gap-2 rounded-[3px] border border-[#cfd3d7] bg-white px-3 py-[8px] text-[13px] text-[#4a4a4a] shadow-[0_1px_1px_rgba(0,0,0,0.03)]"
        >
          Browse categories
          <CaretDown className="text-[#8b949c]" />
        </button>

        <div className="flex flex-1 items-stretch overflow-hidden rounded-[3px] border border-[#c5cdd5] bg-white focus-within:border-[#8db3da]">
          <input
            type="text"
            placeholder="Search in Ads..."
            className="min-w-0 flex-1 bg-transparent px-3 text-[13px] text-[#333] outline-none placeholder:text-[#9aa4ad]"
          />
          <div className="flex shrink-0 items-center gap-1.5 border-l border-[#e0e4e8] px-3 text-[13px] text-[#7a8590]">
            All
            <CaretDown className="text-[#9aa4ad]" />
          </div>
          <button
            type="button"
            aria-label="Search"
            className="flex w-[46px] shrink-0 items-center justify-center bg-[#333333] text-white hover:bg-[#262626]"
          >
            <SearchIcon />
          </button>
        </div>
      </div>
    </div>
  );
}
