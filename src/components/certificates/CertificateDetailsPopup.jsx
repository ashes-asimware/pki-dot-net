import { certificateDetailFields } from "../../data/certificates";

export const CERTIFICATE_DETAILS_POPUP_SIZE = {
  width: 384,
  height: 248,
};

export default function CertificateDetailsPopup({ row, position }) {
  return (
    <div
      className="fixed z-50 max-h-[calc(100vh-1rem)] w-96 max-w-[calc(100vw-1rem)] overflow-auto rounded-md border border-[#50617f] bg-[#18263b] p-3 text-sm shadow-2xl"
      style={{
        left: position.left,
        top: position.top,
      }}
    >
      <div className="mb-2 border-b border-[#4f6283] pb-2 font-bold text-white">
        Certificate Details
      </div>

      <div className="space-y-2">
        {certificateDetailFields.map((field) => (
          <div key={field.key} className="grid grid-cols-[112px_1fr] gap-3">
            <span className="font-semibold text-slate-300">
              {field.label}
            </span>
            <span className="break-words font-medium text-white">
              {row[field.key]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
