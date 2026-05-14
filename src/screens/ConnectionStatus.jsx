import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Plus,
  Search,
} from "lucide-react";
import {
  Toggle,
  StatusPill,
  ActionMenu,
  CardRow,
} from "../components/connectionStatus/helpers";

export default function ConnectionStatus({ rows, setRows, onAddConnection }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const visibleRows = useMemo(() => {
    return rows.filter((row) => {
      const q = search.trim().toLowerCase();

      const matchesSearch =
        !q ||
        [
          row.environment,
          row.provider,
          row.alias,
          row.tenantId,
          row.clientId,
          row.status,
          row.direction,
          row.refresh,
        ]
          .join(" ")
          .toLowerCase()
          .includes(q);

      const matchesStatus =
        statusFilter === "All" || row.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [rows, search, statusFilter]);

  const summary = useMemo(
    () => ({
      total: rows.length,
      healthy: rows.filter((r) => r.status === "Healthy").length,
      unhealthy: rows.filter((r) => r.status === "Unhealthy").length,
      warning: rows.filter((r) => r.status === "Warning").length,
    }),
    [rows]
  );

  const toggleEnabled = (id) => {
    setRows((current) =>
      current.map((row) =>
        row.id === id ? { ...row, enabled: !row.enabled } : row
      )
    );
  };

  return (
    <>
      <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-center">
        <div className="mr-auto">
          <h1 className="text-2xl font-bold tracking-tight sm:text-[28px]">
            Connection Status
          </h1>
          <p className="mt-1 text-sm text-slate-200 lg:hidden">
            {visibleRows.length} visible connections
          </p>
        </div>

        <div className="grid gap-2 sm:grid-cols-[1fr_auto_auto] xl:w-auto">
          <div className="relative min-w-0">
            <Search
              size={16}
              className="absolute left-3 top-2.5 text-slate-300"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search connections"
              className="h-9 w-full rounded-md border border-[#4b5a78] bg-[#18263b] pl-9 pr-3 text-sm outline-none focus:border-[#89a3ee] sm:w-72"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-9 rounded-md border border-[#4b5a78] bg-[#18263b] px-3 text-sm outline-none"
          >
            {[
              "All",
              "Healthy",
              "Unhealthy",
              "Warning",
              "PendingApproval",
              "Unknown",
            ].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>

          <button
            onClick={onAddConnection}
            className="flex h-9 items-center justify-center gap-2 rounded-md border border-[#63729b] bg-[#253753] px-4 text-sm font-bold text-[#b8c7ff] hover:bg-[#2c4164]"
          >
            <Plus size={17} />
            Add Connection
          </button>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-2 md:grid-cols-4">
        <div className="rounded-lg border border-[#4a5b7a] bg-[#18263b] p-3">
          <div className="text-xs text-slate-300">Total</div>
          <div className="text-xl font-bold">{summary.total}</div>
        </div>

        <div className="rounded-lg border border-[#4a5b7a] bg-[#18263b] p-3">
          <div className="text-xs text-slate-300">Healthy</div>
          <div className="text-xl font-bold text-emerald-200">
            {summary.healthy}
          </div>
        </div>

        <div className="rounded-lg border border-[#4a5b7a] bg-[#18263b] p-3">
          <div className="text-xs text-slate-300">Unhealthy</div>
          <div className="text-xl font-bold text-rose-200">
            {summary.unhealthy}
          </div>
        </div>

        <div className="rounded-lg border border-[#4a5b7a] bg-[#18263b] p-3">
          <div className="text-xs text-slate-300">Warning</div>
          <div className="text-xl font-bold text-yellow-200">
            {summary.warning}
          </div>
        </div>
      </div>

      <div className="hidden min-h-0 flex-1 flex-col overflow-hidden rounded border border-[#50617f] xl:flex">
        <div className="min-h-0 flex-1 overflow-auto">
          <table className="w-full min-w-[1180px] border-collapse text-left text-sm">
            <thead className="sticky top-0 z-10 bg-[#162237] text-xs font-bold text-white">
              <tr>
             {[
                "Enabled",
                "Environment(s)",
                "Provider",
                "Alias",
                "Tenant Id",
                "Client Id",
                "Status",
                "Direction",
                "Refresh",
                "Actions",
              ].map((head) => (
                  <th
                    key={head}
                    className="border-b border-[#50617f] px-4 py-2.5"
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {visibleRows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-[#4f6283] bg-[#18263b] text-white hover:bg-[#223452]"
                >
                  <td className="px-4 py-2.5">
                    <Toggle
                      checked={row.enabled}
                      onChange={() => toggleEnabled(row.id)}
                    />
                  </td>

                  <td className="px-4 py-2.5 font-medium text-slate-100">
                    {row.environment}
                  </td>

                  <td className="px-4 py-2.5 font-medium text-slate-100">
                    {row.provider}
                  </td>

                  <td className="px-4 py-2.5 font-semibold text-white">
                    {row.alias}
                  </td>

                  <td className="px-4 py-2.5 text-slate-100">
                    {row.tenantId || "-"}
                  </td>

                  <td className="px-4 py-2.5 text-slate-100">
                    {row.clientId || "-"}
                  </td>

                  <td className="px-4 py-2.5">
                    <StatusPill status={row.status} />
                  </td>

                  <td className="px-4 py-2.5 font-medium text-slate-100">
                    {row.direction}
                  </td>

                  <td className="px-4 py-2.5 text-slate-100">
                    {row.refresh}
                  </td>

                  <td className="relative px-4 py-1.5">
                    <button
                      onClick={() =>
                        setOpenMenu(openMenu === row.id ? null : row.id)
                      }
                      className="rounded-md border border-[#43506c] bg-[#17243a] p-2 hover:bg-[#223452]"
                    >
                      <MoreVertical size={18} />
                    </button>

                    <AnimatePresence>
                      {openMenu === row.id && (
                        <ActionMenu
                          row={row}
                          onClose={() => setOpenMenu(null)}
                        />
                      )}
                    </AnimatePresence>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-6 border-t border-[#40506b] bg-[#22324a] px-4 py-2 text-sm font-semibold text-slate-200">
          <div className="flex items-center gap-3">
            <span>Rows per page:</span>
            <button className="flex items-center gap-2 rounded px-2 py-1 text-white hover:bg-[#2a3a54]">
              <span>50</span>
              <ChevronDown size={17} />
            </button>
          </div>

          <div>
            1-{visibleRows.length} of {visibleRows.length}
          </div>

          <div className="flex items-center gap-0">
            <button
              className="flex h-10 w-11 items-center justify-center rounded-l-md border border-[#344563] text-slate-500"
              aria-label="Previous page"
              disabled
            >
              <ChevronLeft size={22} />
            </button>
            <button
              className="flex h-10 w-11 items-center justify-center rounded-r-md border border-l-0 border-[#344563] text-slate-500"
              aria-label="Next page"
              disabled
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </div>

      <div className="grid flex-1 content-start gap-3 overflow-auto xl:hidden">
        {visibleRows.map((row) => (
          <CardRow
            key={row.id}
            row={row}
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
            toggleEnabled={toggleEnabled}
          />
        ))}
      </div>
    </>
  );
}
