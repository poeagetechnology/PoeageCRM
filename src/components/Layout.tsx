import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import HelpModal from "./HelpModal";

interface LayoutProps {
  children: React.ReactNode;
  onNavigate: (
    page:
      | "dashboard"
      | "projects"
      | "messenger"
      | "calendar"
      | "profile"
      | "info-portal"
      | "employees"
      | "employee-profile"
      | "vacations",
  ) => void;
  currentPage?:
    | "dashboard"
    | "projects"
    | "messenger"
    | "calendar"
    | "profile"
    | "info-portal"
    | "employees"
    | "employee-profile"
    | "vacations";
}

const Layout: React.FC<LayoutProps> = ({
  children,
  onNavigate,
  currentPage = "dashboard",
}) => {
  const [showHelp, setShowHelp] = useState(false);
  const isMessenger = currentPage === "messenger";

  return (
    <>
      <div className="flex min-h-screen bg-bg-main">
        <Sidebar onNavigate={onNavigate} onOpenHelp={() => setShowHelp(true)} />
        <div className="flex-1 ml-65 flex flex-col h-screen">
          {!isMessenger && <Header onNavigate={onNavigate} />}
          <main
            className={`flex-1 overflow-auto ${!isMessenger ? "px-8 py-8" : ""}`}
          >
            {children}
          </main>
        </div>
      </div>
      {showHelp && <HelpModal onClose={() => setShowHelp(false)} />}
    </>
  );
};

export default Layout;
