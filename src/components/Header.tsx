import { Search, Bell, ChevronDown } from "lucide-react";

interface HeaderProps {
  onNavigate?: (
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
}

const Header = ({ onNavigate }: HeaderProps) => {
  return (
    <header className="h-[72px] flex items-center justify-between px-8 bg-transparent w-full">
      {/* Search Bar */}
      <div className="flex items-center bg-white py-2.5 px-4 rounded-lg w-[320px] border border-[#e9ecef] focus-within:border-primary/30 transition-all">
        <Search size={18} className="text-[#a3aed0]" />
        <input
          type="text"
          placeholder="Search"
          className="border-none outline-none pl-3 text-sm text-text-main w-full placeholder:text-[#a3aed0] bg-transparent"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">
        {/* Notification Bell */}
        <button className="text-[#a3aed0] flex items-center justify-center p-2 rounded-lg transition-colors hover:bg-white hover:text-primary">
          <Bell size={20} />
        </button>

        {/* User Profile */}
        <button
          onClick={() => onNavigate?.("profile")}
          className="flex items-center gap-2.5 cursor-pointer hover:opacity-75 transition-opacity"
        >
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
            alt="User"
            className="w-8 h-8 rounded-full object-cover"
          />
          <div className="flex items-center gap-1">
            <span className="text-sm font-semibold text-text-main">
              Evan Yates
            </span>
            <ChevronDown size={16} className="text-[#a3aed0]" />
          </div>
        </button>
      </div>
    </header>
  );
};

export default Header;
