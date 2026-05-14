import { motion, AnimatePresence } from "framer-motion";
import {
  BadgeCheck,
  Boxes,
  Cable,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Database,
  FileBadge,
  Globe2,
  LayoutDashboard,
  LockKeyhole,
  Network,
  ServerCog,
  Shield,
  ShieldCheck,
  Sparkles,
  Tag,
  X,
} from "lucide-react";

const navTop = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Agents", icon: ServerCog, chevron: true },
  { label: "Roles", icon: Tag, chevron: true },
  { label: "Active Directory Forests", icon: Network, chevron: true },
  { label: "Topology", icon: Boxes },
  { label: "PKI Certificate Status", icon: BadgeCheck },
  { label: "Certificate Template Status", icon: ShieldCheck },
  { label: "End Entity Certificate Status", icon: ShieldCheck },
  { label: "CRL Status", icon: FileBadge },
  { label: "Validation Location Status", icon: Globe2 },
];

const authItems = [
  { label: "Certificates" },
  { label: "Domains" },
  { label: "Subscriptions" },
  { label: "Organizations" },
  { label: "Users" },
  { label: "Settings" },
];

export default function Sidebar({
  collapsed,
  setCollapsed,
  authOpen,
  setAuthOpen,
  mobileOpen,
  setMobileOpen,
  mdmOpen,
  setMdmOpen,
  activeScreen,
  setActiveScreen,
}) {
  const content = (
    <>
      <div className="flex items-center justify-between border-b border-[#2d3b56] px-3 py-3 lg:hidden">
        <div className="flex items-center gap-2 text-sm font-bold text-[#d7e3ff]">
          <Cable size={18} />
          Navigation
        </div>

        <button
          onClick={() => setMobileOpen(false)}
          className="rounded p-1 hover:bg-white/10"
        >
          <X size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-3">
        {navTop.map((item) => (
          <SidebarItem key={item.label} item={item} collapsed={collapsed} />
        ))}

        <div className="mt-3 rounded-md px-2 py-2">
          <button
            onClick={() => setAuthOpen(!authOpen)}
            className="flex w-full items-center gap-3 text-left text-sm font-bold text-slate-200"
          >
            <Shield size={19} />

            {!collapsed && (
              <span className="flex-1">Public Certificate Authorities</span>
            )}

            {!collapsed &&
              (authOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />)}
          </button>

          <AnimatePresence>
            {authOpen && !collapsed && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="ml-7 mt-2 space-y-1 overflow-hidden"
              >
                {authItems.map((item) => (
                  <div
                    key={item.label}
                    onClick={() =>
                      item.screen && setActiveScreen(item.screen)
                    }
                    className={`rounded px-2 py-2 text-sm font-semibold transition ${
                      item.screen
                        ? "cursor-pointer"
                        : ""
                    } ${
                      item.screen && activeScreen === item.screen
                        ? "bg-[#203657] text-[#d7e3ff]"
                        : "text-slate-200 hover:bg-[#17263d]"
                    }`}
                  >
                    {item.label}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-2 rounded-md px-2 py-2">
          <button
  onClick={() => setMdmOpen(!mdmOpen)}
  className="flex w-full items-center gap-3 text-left text-sm font-bold text-slate-200"
>
  <Database size={19} />

  {!collapsed && (
    <span className="flex-1">
      Mobile Device Management
    </span>
  )}

  {!collapsed &&
    (mdmOpen ? (
      <ChevronUp size={16} />
    ) : (
      <ChevronDown size={16} />
    ))}
</button>

          <AnimatePresence>
  {mdmOpen && !collapsed && (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      className="ml-7 mt-2 space-y-1 overflow-hidden"
    >
      {[
        { label: "Certificate Authorities", screen: "mdmCertificateAuthorities" },
        { label: "Certificates", screen: "certificates" },
        { label: "Devices", screen: "devices" },
        { label: "Profiles" },
      ].map((item) => (
        <div
          key={item.label}
          onClick={() =>
            item.screen && setActiveScreen(item.screen)
          }
          className={`cursor-pointer rounded px-2 py-2 text-sm font-semibold transition ${
            item.screen && activeScreen === item.screen
              ? "bg-[#203657] text-[#d7e3ff]"
              : "text-slate-200 hover:bg-[#17263d]"
          }`}
        >
          {item.label}
        </div>
      ))}
    </motion.div>
  )}
</AnimatePresence>
        </div>

        <div
          onClick={() => setActiveScreen("connections")}
          className="cursor-pointer"
        >
          <SidebarItem
            item={{ label: "Connection Status", icon: Cable }}
            active={activeScreen === "connections"}
            collapsed={collapsed}
          />
        </div>

        <SidebarItem
          item={{ label: "Service Status", icon: ServerCog }}
          collapsed={collapsed}
        />

        <div className="my-3 border-t border-slate-600/60" />

        <SidebarItem
          item={{ label: "Threats and Best Practices", icon: LockKeyhole }}
          collapsed={collapsed}
        />

        <SidebarItem
          item={{ label: "Events", icon: Sparkles }}
          collapsed={collapsed}
        />
      </div>

      <div className="hidden border-t border-[#2d3b56] p-2 text-right lg:block">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="rounded border border-[#46546e] p-2 text-slate-200"
        >
          <ChevronLeft className={collapsed ? "rotate-180" : ""} size={18} />
        </button>
      </div>
    </>
  );

  return (
    <>
      <motion.aside
        animate={{ width: collapsed ? 58 : 270 }}
        className="m-2 mr-3 hidden shrink-0 flex-col overflow-hidden rounded border border-[#2d3b56] bg-[#152236] shadow-xl lg:flex"
      >
        {content}
      </motion.aside>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/60 lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-[285px] flex-col border-r border-[#2d3b56] bg-[#152236] shadow-2xl"
            >
              {content}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function SidebarItem({ item, active, collapsed }) {
  const Icon = item.icon;

  return (
    <div
      className={`flex h-9 items-center gap-3 rounded-md px-3 text-sm font-semibold ${
        active
          ? "bg-[#203657] text-[#d6e2ff]"
          : "text-slate-200 hover:bg-[#17263d]"
      }`}
    >
      <Icon size={18} className="shrink-0 text-slate-200" />

      {!collapsed && <span className="truncate">{item.label}</span>}

      {!collapsed && item.chevron && <ChevronDown size={16} className="ml-auto" />}
    </div>
  );
}
