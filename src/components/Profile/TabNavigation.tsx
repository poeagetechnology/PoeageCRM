interface TabNavigationProps {
  activeTab: "projects" | "team" | "vacations";
  onTabChange: (tab: "projects" | "team" | "vacations") => void;
}

const TabNavigation = ({ activeTab, onTabChange }: TabNavigationProps) => {
  const tabs = [
    { id: "projects", label: "Projects" },
    { id: "team", label: "Team" },
    { id: "vacations", label: "My vacations" },
  ];

  return (
    <div className="flex gap-0 border-b border-border">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() =>
            onTabChange(tab.id as "projects" | "team" | "vacations")
          }
          className={`px-6 py-3 font-medium text-sm border-b-2 transition-all ${
            activeTab === tab.id
              ? "text-primary border-primary"
              : "text-text-secondary border-transparent hover:text-text-main"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default TabNavigation;
