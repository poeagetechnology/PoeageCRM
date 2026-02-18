import {
  User,
  Bell,
  Building2,
  Share2,
  CreditCard,
  Lock,
  Shield,
} from "lucide-react";
import { useState } from "react";

interface SettingsPanelProps {
  onClose: () => void;
}

const SettingsPanel = ({ onClose }: SettingsPanelProps) => {
  const [activeSection, setActiveSection] = useState<string>("account");

  const sections = [
    { id: "account", label: "Account", icon: <User size={20} /> },
    { id: "notifications", label: "Notifications", icon: <Bell size={20} /> },
    { id: "company", label: "My Company", icon: <Building2 size={20} /> },
    { id: "apps", label: "Connected Apps", icon: <Share2 size={20} /> },
    { id: "payments", label: "Payments", icon: <CreditCard size={20} /> },
    {
      id: "confidentiality",
      label: "Confidentiality",
      icon: <Lock size={20} />,
    },
    { id: "safety", label: "Safety", icon: <Shield size={20} /> },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case "account":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-text-main mb-4">
                Account Settings
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-text-secondary">
                    Email
                  </label>
                  <p className="text-sm text-text-main mt-1">
                    evanyates@gmail.com
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-text-secondary">
                    Password
                  </label>
                  <button className="text-sm text-primary hover:underline mt-1">
                    Change Password
                  </button>
                </div>
                <div>
                  <label className="text-sm font-medium text-text-secondary">
                    Two-Factor Authentication
                  </label>
                  <button className="text-sm text-primary hover:underline mt-1">
                    Enable 2FA
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      case "notifications":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-text-main mb-4">
                Notification Preferences
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-main">
                    Email Notifications
                  </span>
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-main">Task Reminders</span>
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-main">
                    Project Updates
                  </span>
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        );
      case "company":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-text-main mb-4">
                Company Information
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-text-secondary">
                    Company Name
                  </label>
                  <p className="text-sm text-text-main mt-1">Cadabra</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-text-secondary">
                    Company Website
                  </label>
                  <p className="text-sm text-primary mt-1">www.cadabra.com</p>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-text-main">Settings</h3>
            <p className="text-sm text-text-secondary">
              Select an option from the left menu
            </p>
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white w-full h-screen max-w-5xl flex rounded-lg shadow-2xl overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 border-r border-border p-6 overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-text-main">Settings</h2>
            <button
              onClick={onClose}
              className="text-text-secondary hover:text-text-main text-xl"
            >
              ✕
            </button>
          </div>

          <nav className="space-y-2">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeSection === section.id
                    ? "bg-primary/10 text-primary"
                    : "text-text-secondary hover:bg-gray-50"
                }`}
              >
                {section.icon}
                <span className="text-sm font-medium">{section.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 p-8 overflow-y-auto">{renderContent()}</div>
      </div>
    </div>
  );
};

export default SettingsPanel;
