import { AnimatePresence } from "framer-motion";
import { MoreVertical } from "lucide-react";
import { statusStyles } from "../../data/connectionStatus";

export function Toggle({ checked, onChange }) {
  return (
    <button
      onClick={onChange}
      className={`relative h-[18px] w-[36px] shrink-0 rounded-full transition ${
        checked ? "bg-[#50608a]" : "bg-[#5b6570]"
      }`}
    >
      <span
        className={`absolute top-[-1px] h-[20px] w-[20px] rounded-full transition ${
          checked ? "left-[16px] bg-[#9cb3ff]" : "left-0 bg-[#d9d9d9]"
        }`}
      />
    </button>
  );
}

export function StatusPill({ status }) {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}

export function ActionMenu({ row, onClose }) {
  return (
    <div className="absolute right-2 top-10 z-30 w-40 overflow-hidden rounded-lg border border-slate-600 bg-[#111e30] shadow-2xl">
      {["View details", "Edit", row.enabled ? "Disable" : "Enable", "Delete"].map(
        (label) => (
          <button
            key={label}
            onClick={onClose}
            className="block w-full px-3 py-2 text-left text-sm text-slate-100 hover:bg-[#203657]"
          >
            {label}
          </button>
        )
      )}
    </div>
  );
}

export function CardRow({
  row,
  openMenu,
  setOpenMenu,
  toggleEnabled,
}) {
  return (
    <div className="relative rounded-lg border border-[#4a5b7a] bg-[#18263b] p-4 shadow-lg">
      <div className="mb-3 flex items-start gap-3">
        <Toggle checked={row.enabled} onChange={() => toggleEnabled(row.id)} />

        <div className="min-w-0 flex-1">
          <div className="truncate font-semibold text-white">
            {row.alias}
          </div>

          <div className="mt-1 text-xs text-slate-100">
            {row.provider} · {row.environment}
          </div>
        </div>

        <StatusPill status={row.status} />

        <button
          onClick={() =>
            setOpenMenu(openMenu === row.id ? null : row.id)
          }
          className="rounded-md border border-[#43506c] bg-[#17243a] p-2 hover:bg-[#223452]"
        >
          <MoreVertical size={18} />
        </button>
      </div>

      <div className="grid gap-2 text-sm text-white sm:grid-cols-2">
        <div>
          <span className="text-slate-300">Location:</span>{" "}
          <span className="break-all">{row.location}</span>
        </div>

        <div>
          <span className="text-slate-300">Direction:</span>{" "}
          {row.direction}
        </div>

        <div>
          <span className="text-slate-300">Refresh:</span>{" "}
          {row.refresh}
        </div>
      </div>

      <AnimatePresence>
        {openMenu === row.id && (
          <ActionMenu
            row={row}
            onClose={() => setOpenMenu(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
