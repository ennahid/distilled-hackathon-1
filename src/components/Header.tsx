import Logo from "@/components/Logo";
import { TagIcon } from "@/components/icons";

function Tabs() {
  return (
    <div className="ml-3 inline-flex items-center rounded-[4px] border border-[#d5d9dd] bg-[#f1f3f4] p-[3px] text-[13px]">
      <span className="rounded-[3px] border border-[#d6dadd] bg-white px-3.5 py-[5px] font-bold text-[#3a3a3a] shadow-[0_1px_1px_rgba(0,0,0,0.04)]">
        Ads
      </span>
      <span className="px-3.5 py-[5px] text-[#8b949c]">Jobs</span>
      <span className="px-3.5 py-[5px] text-[#8b949c]">Motors</span>
    </div>
  );
}

function Divider() {
  return <span className="text-[#d2d7db]">|</span>;
}

function UserNav() {
  return (
    <div className="ml-auto flex items-center gap-2.5 text-[12px] text-[#7a8590]">
      <span className="flex items-center gap-1.5">
        <span className="font-bold text-[#4a4a4a]">mysql8</span>
        <span className="inline-flex h-[15px] min-w-[20px] items-center justify-center rounded-[3px] bg-[#de3a2f] px-1 text-[10px] font-bold leading-none text-white">
          89
        </span>
      </span>
      <Divider />
      <a href="#" className="hover:underline">
        Inbox (3)
      </a>
      <Divider />
      <a href="#" className="hover:underline">
        My ads
      </a>
      <Divider />
      <a href="#" className="hover:underline">
        Watchlist
      </a>
      <button
        type="button"
        className="ml-2 inline-flex items-center gap-1.5 rounded-[4px] border border-[#e08612] bg-gradient-to-b from-[#f9a23c] to-[#f4901e] px-3.5 py-[7px] text-[13px] font-bold text-white shadow-[0_1px_1px_rgba(0,0,0,0.06)] hover:to-[#ef8a16]"
      >
        <TagIcon />
        Place ad
      </button>
    </div>
  );
}

export default function Header() {
  return (
    <header className="w-full border-b border-[#e4e4e4] bg-white">
      <div className="flex h-[52px] items-center px-5">
        <Logo />
        <Tabs />
        <UserNav />
      </div>
    </header>
  );
}
