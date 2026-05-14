import {
  Cable,
  CircleHelp,
  Menu,
  Sun,
  UserCircle,
} from "lucide-react";

export default function Header({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex h-[53px] items-center border-b border-[#29344b] bg-[#121d2d] px-2 shadow-lg">
      <button
        onClick={onMenuClick}
        className="mr-2 rounded border border-[#43506c] p-2 text-slate-200 lg:hidden"
      >
        <Menu size={18} />
      </button>

      <div className="hidden w-[270px] items-center gap-3 px-3 lg:flex">
        <div className="h-7 w-20 rounded bg-[linear-gradient(90deg,rgba(255,255,255,.09),rgba(255,255,255,.02))]" />
        <span className="text-slate-200">|</span>
      </div>

      <div className="flex min-w-0 items-center gap-2 text-base font-bold text-[#d7e3ff] sm:text-lg">
        <Cable size={20} />
        Agents
      </div>

      <div className="ml-auto flex items-center gap-1">
        <button className="rounded border border-[#43506c] p-2 text-[#d6e2ff]">
          <Sun size={17} />
        </button>

        <button className="rounded border border-[#43506c] p-2 text-[#d6e2ff]">
          <CircleHelp size={17} />
        </button>

        <button className="rounded border border-[#43506c] p-2 text-slate-100">
          <UserCircle size={17} />
        </button>
      </div>
    </header>
  );
}