import { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import ConnectionStatus from "./screens/ConnectionStatus";
import CertificateAuthorities from "./screens/CertificateAuthorities";
import Certificates from "./screens/Certificates";
import Devices from "./screens/Devices";
import AddConnectionModal from "./modals/AddConnectionModal";
import { seedRows } from "./data/connectionStatus";

export default function App() {
  const [rows, setRows] = useState(seedRows);
  const [activeScreen, setActiveScreen] = useState("connections");
  const [connectOpen, setConnectOpen] = useState(false);

  const [collapsed, setCollapsed] = useState(false);
  const [authOpen, setAuthOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(true);
  const [mdmOpen, setMdmOpen] = useState(true);

  return (
    <div className="min-h-screen bg-[#0b1221] text-white">
      <Header onMenuClick={() => setMobileOpen(true)} />

      <div className="flex min-h-[calc(100vh-53px)] overflow-hidden border-t border-[#18233a]">
        <Sidebar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          authOpen={authOpen}
          setAuthOpen={setAuthOpen}
          mobileOpen={mobileOpen}
	        mdmOpen={mdmOpen}
	        setMdmOpen={setMdmOpen}
          setMobileOpen={setMobileOpen}
          activeScreen={activeScreen}
          setActiveScreen={setActiveScreen}
        />

        <main className="m-2 ml-2 flex min-w-0 flex-1 flex-col rounded-md border border-[#2d3b56] bg-[#22324a] p-3 shadow-xl sm:p-4 lg:ml-0">
          {["certificateAuthorities", "mdmCertificateAuthorities"].includes(
            activeScreen
          ) ? (
            <CertificateAuthorities />
          ) : activeScreen === "certificates" ? (
            <Certificates />
          ) : activeScreen === "devices" ? (
            <Devices />
          ) : (
            <ConnectionStatus
              rows={rows}
              setRows={setRows}
              onAddConnection={() => setConnectOpen(true)}
            />
          )}
        </main>
      </div>

      {connectOpen && (
        <AddConnectionModal
          setRows={setRows}
          onClose={() => setConnectOpen(false)}
        />
      )}
    </div>
  );
}
