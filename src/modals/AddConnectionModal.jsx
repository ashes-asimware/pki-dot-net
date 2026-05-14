import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";

export default function AddConnectionModal({ setRows, onClose }) {
  const [newConnection, setNewConnection] = useState({
  provider: "Intune",
  alias: "Seed: Test Connection 17",
  location: "Microsoft Intune",
  tenantId: "Azure Tenant Id",
  clientId: "Client Id",
  clientCert: "",
  clientSecret: "**********",
  environments: "Dev, QA",
  refresh: "Every 15 mins",
});

  const canSaveConnection = Boolean(
    newConnection.provider &&
      newConnection.alias.trim() &&
      newConnection.tenantId.trim() &&
      newConnection.clientId.trim() &&
      newConnection.clientCert.trim() &&
      newConnection.clientSecret.trim() &&
      newConnection.environments.trim() &&
      newConnection.refresh
  );

  const handleAddConnection = () => {
    if (!canSaveConnection) return;

    setRows((current) => [
      {
        id: Math.max(...current.map((row) => row.id)) + 1,
        enabled: true,
        environment: newConnection.environments.trim(),
        provider: newConnection.provider,
        alias: newConnection.alias.trim(),
        location: "Microsoft Intune",
        tenantId: newConnection.tenantId.trim(),
        clientId: newConnection.clientId.trim(),
        clientCert: newConnection.clientCert.trim(),
        clientSecret: newConnection.clientSecret.trim(),
        status: "Unknown",
        direction: "Ingress",
        refresh: newConnection.refresh,
      },
      ...current,
    ]);

    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.97, y: 16 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.97, y: 16 }}
        transition={{ type: "spring", damping: 26, stiffness: 260 }}
        onClick={(event) => event.stopPropagation()}
        className="max-h-[90vh] w-full max-w-[600px] overflow-y-auto rounded-md border border-[#5b6b84] bg-[#3b4859] text-slate-100 shadow-2xl"
      >
        <div className="flex h-16 items-center border-b border-[#556579] px-6">
          <h2 className="text-xl font-bold text-white">Add Connection</h2>
          <button
            onClick={onClose}
            className="ml-auto rounded-md border border-[#66758a] bg-[#344153] p-2 text-slate-100 transition hover:bg-[#445269]"
          >
            <X size={22} />
          </button>
        </div>

        <div className="px-6 py-7">
          <p className="mb-5 text-sm font-medium text-slate-200">
            Configure a new data integration.
          </p>

          <div className="space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-slate-100">
                Provider *
              </span>

              <div className="relative">
                <select
                  value={newConnection.provider}
                  onChange={(event) =>
                    setNewConnection((current) => ({
                      ...current,
                      provider: event.target.value,
                    }))
                  }
                  className="h-10 w-full appearance-none rounded-md border border-[#748196] bg-[#3b4859] px-3 pr-10 text-sm font-medium text-slate-100 outline-none transition focus:border-[#9cb3ff] focus:ring-2 focus:ring-[#9cb3ff]/20"
                >
                  <option value="EJBCA">EJBCA</option>
                  <option value="DigiCert">DigiCert</option>
                  <option value="Splunk">Splunk</option>
                  <option value="HashiCorp">HashiCorp</option>
                  <option value="Intune">Intune</option>
                </select>

                <ChevronDown
                  size={18}
                  className="pointer-events-none absolute right-3 top-2.5 text-white"
                />
              </div>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-slate-100">
                Alias *
              </span>

              <input
                value={newConnection.alias}
                onChange={(event) =>
                  setNewConnection((current) => ({
                    ...current,
                    alias: event.target.value,
                  }))
                }
                placeholder="Alias"
                className="h-10 w-full rounded-md border border-[#748196] bg-[#3b4859] px-3 text-sm font-medium text-white outline-none transition placeholder:text-slate-300 focus:border-[#9cb3ff] focus:ring-2 focus:ring-[#9cb3ff]/20"
              />
            </label>

<label className="block">
  <span className="mb-1.5 block text-sm font-semibold text-slate-100">
    Tenant Id *
  </span>
  <input
    value={newConnection.tenantId}
    onChange={(event) =>
      setNewConnection((current) => ({
        ...current,
        tenantId: event.target.value,
      }))
    }
    placeholder="Tenant Id"
    className="h-10 w-full rounded-md border border-[#748196] bg-[#3b4859] px-3 text-sm font-medium text-white outline-none transition placeholder:text-slate-300 focus:border-[#9cb3ff] focus:ring-2 focus:ring-[#9cb3ff]/20"
  />
</label>

<label className="block">
  <span className="mb-1.5 block text-sm font-semibold text-slate-100">
    Client Id *
  </span>
  <input
    value={newConnection.clientId}
    onChange={(event) =>
      setNewConnection((current) => ({
        ...current,
        clientId: event.target.value,
      }))
    }
    placeholder="Client Id"
    className="h-10 w-full rounded-md border border-[#748196] bg-[#3b4859] px-3 text-sm font-medium text-white outline-none transition placeholder:text-slate-300 focus:border-[#9cb3ff] focus:ring-2 focus:ring-[#9cb3ff]/20"
  />
</label>

<label className="block">
  <span className="mb-1.5 block text-sm font-semibold text-slate-100">
    Client Certificate *
  </span>

  <div className="flex gap-2">
    <input
      value={newConnection.clientCert}
      onChange={(event) =>
        setNewConnection((current) => ({
          ...current,
          clientCert: event.target.value,
        }))
      }
      placeholder="Select .pfx certificate"
      className="h-10 flex-1 rounded-md border border-[#748196] bg-[#3b4859] px-3 text-sm font-medium text-white outline-none transition placeholder:text-slate-300 focus:border-[#9cb3ff] focus:ring-2 focus:ring-[#9cb3ff]/20"
    />

    <label className="flex h-10 cursor-pointer items-center rounded-md border border-[#748196] bg-[#46556b] px-4 text-sm font-semibold text-white transition hover:bg-[#55657d]">
      Browse

      <input
        type="file"
        accept=".pfx"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];

          if (file) {
            setNewConnection((current) => ({
              ...current,
              clientCert: file.name,
            }));
          }
        }}
      />
    </label>
  </div>

  <p className="mt-1.5 text-xs font-medium text-slate-300">
    Upload a PKCS#12 (.pfx) client certificate.
  </p>
</label>

<label className="block">
  <span className="mb-1.5 block text-sm font-semibold text-slate-100">
    Client Secret *
  </span>
  <input
    type="password"
    value={newConnection.clientSecret}
    onChange={(event) =>
      setNewConnection((current) => ({
        ...current,
        clientSecret: event.target.value,
      }))
    }
    placeholder="Client Secret"
    className="h-10 w-full rounded-md border border-[#748196] bg-[#3b4859] px-3 text-sm font-medium text-white outline-none transition placeholder:text-slate-300 focus:border-[#9cb3ff] focus:ring-2 focus:ring-[#9cb3ff]/20"
  />
</label>
<label className="block">
  <span className="mb-1.5 block text-sm font-semibold text-slate-100">
    Environments *
  </span>

  <input
    value={newConnection.environments}
    onChange={(event) =>
      setNewConnection((current) => ({
        ...current,
        environments: event.target.value,
      }))
    }
    placeholder="Dev, QA"
    className="h-10 w-full rounded-md border border-[#748196] bg-[#3b4859] px-3 text-sm font-medium text-white outline-none transition placeholder:text-slate-300 focus:border-[#9cb3ff] focus:ring-2 focus:ring-[#9cb3ff]/20"
  />

  <p className="mt-1.5 text-xs font-medium text-slate-300">
    Comma-separated environment names.
  </p>
</label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-slate-100">
                Refresh Cadence *
              </span>

              <div className="relative">
                <select
                  value={newConnection.refresh}
                  onChange={(event) =>
                    setNewConnection((current) => ({
                      ...current,
                      refresh: event.target.value,
                    }))
                  }
                  className="h-10 w-full appearance-none rounded-md border border-[#748196] bg-[#3b4859] px-3 pr-10 text-sm font-medium text-slate-100 outline-none transition focus:border-[#9cb3ff] focus:ring-2 focus:ring-[#9cb3ff]/20"
                >
                  <option value="Every 5 mins">Every 5 mins</option>
                  <option value="Every 15 mins">Every 15 mins</option>
                  <option value="Every 30 mins">Every 30 mins</option>
                  <option value="Every 1 hour">Every 1 hour</option>
                  <option value="Every 6 hours">Every 6 hours</option>
                  <option value="Every 12 hours">Every 12 hours</option>
                  <option value="Every 24 Hours">Every 24 Hours</option>
                </select>

                <ChevronDown
                  size={18}
                  className="pointer-events-none absolute right-3 top-2.5 text-white"
                />
              </div>
            </label>
          </div>
        </div>

        <div className="flex items-center justify-end gap-5 border-t border-[#556579] bg-[#3b4859] px-6 py-3">
          <button
            onClick={onClose}
            className="text-sm font-bold text-[#a9bcff] transition hover:text-white"
          >
            Cancel
          </button>

          <button
            onClick={handleAddConnection}
            disabled={!canSaveConnection}
            className="rounded-md px-5 py-2 text-sm font-bold transition disabled:cursor-not-allowed disabled:bg-[#657184] disabled:text-slate-300 enabled:bg-[#89a3ee] enabled:text-[#0b1221] enabled:hover:bg-[#a7baff]"
          >
            Save
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}