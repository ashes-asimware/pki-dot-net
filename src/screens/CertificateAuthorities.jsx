import { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Filter,
  RefreshCw,
  RotateCcw,
} from "lucide-react";
import CertificateAuthorityDetailsPopup, {
  CERTIFICATE_AUTHORITY_DETAILS_POPUP_SIZE,
} from "../components/certificateAuthorities/CertificateAuthorityDetailsPopup";
import { getAnchoredPopupPosition } from "../components/popupPosition";
import {
  certificateAuthorityColumns,
  certificateAuthorityExpiryStats,
  certificateAuthorityRows,
} from "../data/certificateAuthorities";

export default function CertificateAuthorities() {
  const [search, setSearch] = useState("");
  const [openDetails, setOpenDetails] = useState(null);

  const visibleRows = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return certificateAuthorityRows;
    }

    return certificateAuthorityRows.filter((row) =>
      [
        row.displayName,
        row.validTo,
        row.caType,
        row.publicKeyAlgorithm,
        row.publicKeySize,
        row.hashAlgorithm,
        row.version,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [search]);

  const toggleDetails = (event, rowId) => {
    if (openDetails?.id === rowId) {
      setOpenDetails(null);
      return;
    }

    setOpenDetails({
      id: rowId,
      ...getAnchoredPopupPosition(
        event.currentTarget,
        CERTIFICATE_AUTHORITY_DETAILS_POPUP_SIZE
      ),
    });
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4 text-slate-50">
      <section className="rounded-md border border-[#2d3b56] bg-[#22324a] px-4 py-5 shadow-sm">
        <div className="flex flex-wrap items-center gap-2 text-base font-semibold text-slate-300">
          <span>Mobile Device Management</span>
          <span className="text-[#aebbd2]">/</span>
          <span className="text-white">Certificate Authorities</span>
        </div>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-[28px]">
          Certificate Authorities
        </h1>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4 xl:max-w-[830px]">
        {certificateAuthorityExpiryStats.map((stat) => (
          <div
            key={`${stat.eyebrow}-${stat.label}`}
            className="min-h-[116px] rounded-md border border-[#344563] bg-[#18263b] p-5 shadow-sm"
          >
            <div className="text-sm font-medium text-slate-300">
              {stat.eyebrow}
            </div>
            <div className="text-base font-bold leading-tight text-white">
              {stat.label}
            </div>
            <div className="mt-4 text-[28px] font-bold leading-none text-slate-100">
              {stat.value}
            </div>
          </div>
        ))}
      </section>

      <section className="flex items-center justify-between gap-3 rounded-md border border-[#2d3b56] bg-[#22324a] p-3">
        <div className="flex items-center gap-2">
          <ToolbarButton active>
            <Download size={17} />
            <span>Export</span>
          </ToolbarButton>

          <IconButton label="Refresh">
            <RefreshCw size={19} />
          </IconButton>
        </div>

        <div className="flex items-center">
          <ToolbarButton active className="rounded-r-none">
            <Filter size={18} />
            <span>Filter</span>
          </ToolbarButton>

          <ToolbarButton
            className="rounded-l-none border-l-0 text-slate-500"
            disabled
          >
            <RotateCcw size={17} />
            <span>Clear</span>
          </ToolbarButton>
        </div>
      </section>

      <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-md border border-[#2d3b56] bg-[#22324a]">
        <div className="p-4">
          <input
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setOpenDetails(null);
            }}
            placeholder="Search"
            className="h-[54px] w-full max-w-sm rounded-md border border-[#4b5a78] bg-[#22324a] px-5 text-lg font-medium text-white outline-none placeholder:text-slate-300 focus:border-[#89a3ee]"
          />
        </div>

        <div
          className="min-h-0 flex-1 overflow-auto"
          onScroll={() => setOpenDetails(null)}
        >
          <table className="w-full min-w-[1180px] border-collapse text-left text-base">
            <thead className="sticky top-0 z-10 bg-[#22324a] text-sm font-bold text-white">
              <tr>
                {certificateAuthorityColumns.map((column) => (
                  <th
                    key={column.key}
                    className={`border-b border-[#50617f] px-4 py-3 ${
                      column.key === "details" ? "w-16" : ""
                    }`}
                  >
                    {column.label.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {visibleRows.map((row) => {
                const isDetailsOpen = openDetails?.id === row.id;

                return (
                  <tr
                    key={row.id}
                    className="border-b border-[#4f6283] bg-[#18263b] text-white hover:bg-[#223452]"
                  >
                    <td className="px-4 py-3 font-medium">
                      {row.displayName}
                    </td>
                    <td className="px-4 py-3 font-medium">{row.validTo}</td>
                    <td className="px-4 py-3 font-medium">{row.caType}</td>
                    <td className="px-4 py-3 font-medium">
                      {row.publicKeyAlgorithm}, {row.publicKeySize}
                    </td>
                    <td className="px-4 py-3 font-medium">
                      {row.hashAlgorithm}
                    </td>
                    <td className="px-4 py-3 font-medium">{row.version}</td>
                    <td className="relative px-4 py-2">
                      <button
                        onClick={(event) => toggleDetails(event, row.id)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#344563] bg-[#22324a] text-white transition hover:bg-[#2d405d]"
                        aria-label={`Show details for ${row.displayName}`}
                        aria-expanded={isDetailsOpen}
                      >
                        <ChevronDown
                          size={21}
                          className={`transition ${
                            isDetailsOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isDetailsOpen && (
                        <CertificateAuthorityDetailsPopup
                          row={row}
                          position={openDetails}
                        />
                      )}
                    </td>
                  </tr>
                );
              })}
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
      </section>
    </div>
  );
}

function ToolbarButton({ active, className = "", disabled, children }) {
  return (
    <button
      disabled={disabled}
      className={`inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[#50638a] bg-[#22324a] px-3 text-sm font-bold transition ${
        active
          ? "text-[#b8c7ff] hover:bg-[#2c4164]"
          : "text-slate-300 hover:bg-[#2c4164]"
      } ${disabled ? "cursor-not-allowed opacity-60 hover:bg-[#22324a]" : ""} ${className}`}
    >
      {children}
    </button>
  );
}

function IconButton({ label, children }) {
  return (
    <button
      className="inline-flex h-10 w-11 items-center justify-center rounded-md border border-[#344563] bg-[#22324a] text-white transition hover:bg-[#2c4164]"
      aria-label={label}
      title={label}
    >
      {children}
    </button>
  );
}
