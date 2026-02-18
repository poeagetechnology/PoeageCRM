import { useState } from "react";
import { Settings, Bell } from "lucide-react";
import {
  ProfileInfo,
  VacationRequestModal,
  TabNavigation,
  ProjectsTab,
  TeamTab,
  VacationsTab,
  SettingsPanel,
  NotificationsPanel,
} from "../components/Profile";

export interface VacationRequest {
  id: string;
  type: "Vacation" | "Sick Leave" | "Work remotely";
  duration: string;
  startDate: string;
  endDate: string;
  status: "Pending" | "Approved";
}

const Profile = () => {
  const [activeTab, setActiveTab] = useState<"projects" | "team" | "vacations">(
    "projects",
  );
  const [showVacationModal, setShowVacationModal] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [vacationRequests, setVacationRequests] = useState<VacationRequest[]>([
    {
      id: "1",
      type: "Sick Leave",
      duration: "3 days",
      startDate: "Sep 13, 2020",
      endDate: "Sep 16, 2020",
      status: "Pending",
    },
    {
      id: "2",
      type: "Work remotely",
      duration: "1 day",
      startDate: "Sep 1, 2020",
      endDate: "Sep 2, 2020",
      status: "Approved",
    },
    {
      id: "3",
      type: "Vacation",
      duration: "1 day",
      startDate: "Sep 1, 2020",
      endDate: "Sep 2, 2020",
      status: "Approved",
    },
  ]);

  const handleAddVacationRequest = (request: Omit<VacationRequest, "id">) => {
    const newRequest: VacationRequest = {
      ...request,
      id: String(vacationRequests.length + 1),
    };
    setVacationRequests([...vacationRequests, newRequest]);
    setShowVacationModal(false);
  };

  return (
    <div className="w-full relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-text-main">My Profile</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowNotifications(true)}
              className="p-2 hover:bg-white rounded-lg transition-colors"
            >
              <Bell size={24} className="text-text-secondary" />
            </button>
            <button
              onClick={() => setShowSettings(true)}
              className="p-2 hover:bg-white rounded-lg transition-colors"
            >
              <Settings size={24} className="text-text-secondary" />
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-3 gap-8">
          {/* Left Sidebar - Profile Info */}
          <div className="col-span-1">
            <ProfileInfo />
          </div>

          {/* Right Content - Tabs */}
          <div className="col-span-2">
            {/* Tab Navigation */}
            <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

            {/* Tab Content Container */}
            <div className="bg-white rounded-lg p-6 mt-6 shadow-sm">
              {activeTab === "projects" && <ProjectsTab />}
              {activeTab === "team" && <TeamTab />}
              {activeTab === "vacations" && (
                <VacationsTab
                  requests={vacationRequests}
                  onAddRequest={() => setShowVacationModal(true)}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && <SettingsPanel onClose={() => setShowSettings(false)} />}

      {/* Notifications Panel */}
      <NotificationsPanel
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
      />

      {/* Vacation Request Modal */}
      {showVacationModal && (
        <VacationRequestModal
          onClose={() => setShowVacationModal(false)}
          onSubmit={handleAddVacationRequest}
        />
      )}
    </div>
  );
};

export default Profile;
