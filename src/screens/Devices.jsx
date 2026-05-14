import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import DeviceDetailsPopup, {
  DEVICE_DETAILS_POPUP_SIZE,
} from "../components/devices/DeviceDetailsPopup";
import { getAnchoredPopupPosition } from "../components/popupPosition";
import { deviceColumns, deviceRows } from "../data/devices";

export default function Devices() {
  const [search, setSearch] = useState("");
  const [openDetails, setOpenDetails] = useState(null);

  const visibleRows = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return deviceRows;
    }

    return deviceRows.filter((row) =>
      [
        row.displayName,
        row.managedBy,
        row.ownership,
        row.compliant,
        row.os,
        row.osVersion,
        row.emailAddress,
        row.lastCheckIn,
        row.managementCertExpirationDate,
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
      ...getAnchoredPopupPosition(event.currentTarget, DEVICE_DETAILS_POPUP_SIZE),
    });
  };

  return (
    <div className="space-y-4">
      <div className="rounded-md bg-[#22324a] p-5">
        <div className="text-sm text-slate-300">
          Mobile Device Management / Devices
        </div>

        <h1 className="mt-2 text-3xl font-bold text-white">Devices</h1>
      </div>

      <div className="overflow-hidden rounded-md border border-[#50617f] bg-[#22324a]">
        <div className="p-3">
          <input
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setOpenDetails(null);
            }}
            placeholder="Search"
            className="h-10 w-full max-w-xs rounded-md border border-[#4b5a78] bg-[#18263b] px-4 text-white outline-none"
          />
        </div>

        <div className="overflow-auto" onScroll={() => setOpenDetails(null)}>
          <table className="w-full min-w-[1600px] border-collapse text-left text-sm">
            <thead className="bg-[#162237] text-white">
              <tr>
                {deviceColumns.map((column) => (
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
                    <td className="px-4 py-3 font-medium">{row.managedBy}</td>
                    <td className="px-4 py-3 font-medium">{row.ownership}</td>
                    <td className="px-4 py-3 font-medium">{row.compliant}</td>
                    <td className="px-4 py-3 font-medium">{row.os}</td>
                    <td className="px-4 py-3 font-medium">{row.osVersion}</td>
                    <td className="px-4 py-3 font-medium">
                      {row.emailAddress}
                    </td>
                    <td className="px-4 py-3 font-medium">
                      {row.lastCheckIn}
                    </td>
                    <td className="px-4 py-3 font-medium">
                      {row.managementCertExpirationDate}
                    </td>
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
                        <DeviceDetailsPopup row={row} position={openDetails} />
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
