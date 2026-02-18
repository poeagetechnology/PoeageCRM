import {
  LayoutDashboard,
  Briefcase,
  Calendar,
  Plane,
  Users,
  MessageSquare,
  Info,
  LogOut,
  Zap,
} from "lucide-react";

interface SidebarProps {
  onOpenHelp: () => void;
  onNavigate: (
    page:
      | "dashboard"
      | "projects"
      | "messenger"
      | "calendar"
      | "profile"
      | "info-portal"
      | "employees"
      | "vacations",
  ) => void;
}

const Sidebar = ({ onOpenHelp, onNavigate }: SidebarProps) => {
  const navItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      page: "dashboard" as const,
    },
    {
      id: "projects",
      label: "Projects",
      icon: <Briefcase size={20} />,
      page: "projects" as const,
    },
    {
      id: "calendar",
      label: "Calendar",
      icon: <Calendar size={20} />,
      page: "calendar" as const,
    },
    {
      id: "vacations",
      label: "Vacations",
      icon: <Plane size={20} />,
      page: "vacations" as const,
    },
    {
      id: "employees",
      label: "Employees",
      icon: <Users size={20} />,
      page: "employees" as const,
    },
    {
      id: "messenger",
      label: "Messenger",
      icon: <MessageSquare size={20} />,
      page: "messenger" as const,
    },
    {
      id: "info",
      label: "Info Portal",
      icon: <Info size={20} />,
      page: "info-portal" as const,
    },
  ];

  const handleNavClick = (item: (typeof navItems)[0]) => {
    if (item.page) {
      onNavigate(item.page);
    }
  };

  return (
    <div className="w-65 h-screen bg-white flex flex-col py-6 px-4 fixed left-0 top-0 border-r border-border">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center text-white">
          <Zap size={20} fill="currentColor" />
        </div>
        <span className="text-lg font-semibold text-text-main">Dashboard</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavClick(item)}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-[15px] transition-all duration-200 text-left
              ${
                item.page
                  ? "text-primary bg-primary/5"
                  : "text-[#8f9bba] hover:bg-gray-50 hover:text-text-main"
              }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Support Section */}
      <div className="mt-auto mb-4 p-5 rounded-2xl bg-linear-to-br from-primary to-[#3577ff] text-white text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
        <div className="relative z-10">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
            <Zap size={24} className="text-white" />
          </div>
          <h4 className="text-sm font-semibold mb-1">Need Help?</h4>
          <p className="text-xs opacity-90 mb-3">Check our documentation</p>
          <button
            onClick={onOpenHelp}
            className="w-full py-2 bg-white text-primary rounded-lg text-sm font-semibold hover:shadow-lg transition-shadow"
          >
            Support
          </button>
        </div>
      </div>

      {/* Logout */}
      <button className="flex items-center gap-3 px-4 py-3 text-[#8f9bba] font-medium text-[15px] transition-colors hover:text-red-500 rounded-lg hover:bg-red-50">
        <LogOut size={20} />
        <span>Logout</span>
      </button>
    </div>
  );
};

export default Sidebar;
