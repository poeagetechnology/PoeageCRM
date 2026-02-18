import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface EmployeeProfileProps {
  employeeId: string;
  onBack: () => void;
}

const EmployeeProfile: React.FC<EmployeeProfileProps> = ({
  employeeId,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState<
    "projects" | "achievements" | "performance"
  >("projects");

  // Sample employee data
  const employee = {
    id: employeeId,
    name: "Allen Perkins",
    position: "UI/UX Designer",
    location: "NYC, New York, USA",
    birthday: "May 10, 1996",
    email: "evanyates@gmail.com",
    phone: "+1 675 346 23 10",
    skype: "Evan 2256",
    avatar: "https://i.pravatar.cc/150?u=allen",
    company: "Cadabra",
  };

  const projects = [
    {
      id: "PRJ001265",
      name: "Medical App (iOS native)",
      priority: "Medium",
      created: "Sep 12, 2020",
      allTasks: 34,
      activeTasks: 13,
      assignees: [
        "https://i.pravatar.cc/40?u=user1",
        "https://i.pravatar.cc/40?u=user2",
        "https://i.pravatar.cc/40?u=user3",
      ],
    },
    {
      id: "PRJ001221",
      name: "Food Delivery Service",
      priority: "Medium",
      created: "Sep 10, 2020",
      allTasks: 50,
      activeTasks: 24,
      assignees: [
        "https://i.pravatar.cc/40?u=user4",
        "https://i.pravatar.cc/40?u=user5",
        "https://i.pravatar.cc/40?u=user6",
      ],
    },
    {
      id: "PRJ001233",
      name: "Internal Project",
      priority: "Low",
      created: "May 28, 2020",
      allTasks: 23,
      activeTasks: 20,
      assignees: [
        "https://i.pravatar.cc/40?u=user7",
        "https://i.pravatar.cc/40?u=user8",
        "https://i.pravatar.cc/40?u=user9",
      ],
    },
  ];

  return (
    <div className="flex flex-col h-screen bg-main">
      {/* Header */}
      <div className="bg-white border-b border-border p-6">
        <div className="flex items-center justify-between">
          <div>
            <button
              onClick={onBack}
              className="text-primary hover:text-primary/80 mb-2 text-sm font-medium"
            >
              ← Back to Employees
            </button>
            <h1 className="text-3xl font-bold text-text-main">
              Employee's Profile
            </h1>
          </div>
          <button className="px-4 py-2 text-text-secondary hover:text-text-main">
            <ChevronDown size={24} />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-6">
        <div className="grid grid-cols-3 gap-6">
          {/* Left Sidebar - Profile Info */}
          <div className="bg-white rounded-lg border border-border p-6 h-fit">
            {/* Avatar */}
            <div className="text-center mb-6">
              <img
                src={employee.avatar}
                alt={employee.name}
                className="w-20 h-20 rounded-full mx-auto mb-4"
              />
              <h2 className="text-xl font-bold text-text-main">
                {employee.name}
              </h2>
              <p className="text-sm text-text-secondary">{employee.position}</p>
            </div>

            {/* Main Info */}
            <div className="space-y-4 pb-4 border-b border-border">
              <div>
                <p className="text-xs text-text-secondary uppercase">
                  Position
                </p>
                <p className="text-sm text-text-main font-medium">
                  {employee.position}
                </p>
              </div>
              <div>
                <p className="text-xs text-text-secondary uppercase">Company</p>
                <p className="text-sm text-text-main font-medium">
                  {employee.company}
                </p>
              </div>
              <div>
                <p className="text-xs text-text-secondary uppercase">
                  Location
                </p>
                <p className="text-sm text-text-main font-medium">
                  {employee.location}
                </p>
              </div>
              <div>
                <p className="text-xs text-text-secondary uppercase">
                  Birthday Date
                </p>
                <p className="text-sm text-text-main font-medium">
                  {employee.birthday}
                </p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="mt-4 space-y-4">
              <h3 className="font-bold text-text-main text-sm">Contact Info</h3>
              <div>
                <p className="text-xs text-text-secondary uppercase">Email</p>
                <p className="text-sm text-text-main font-medium">
                  {employee.email}
                </p>
              </div>
              <div>
                <p className="text-xs text-text-secondary uppercase">
                  Mobile Number
                </p>
                <p className="text-sm text-text-main font-medium">
                  {employee.phone}
                </p>
              </div>
              <div>
                <p className="text-xs text-text-secondary uppercase">Skype</p>
                <p className="text-sm text-text-main font-medium">
                  {employee.skype}
                </p>
              </div>
            </div>
          </div>

          {/* Right Content - Projects and Tabs */}
          <div className="col-span-2 space-y-6">
            {/* Tab Navigation */}
            <div className="bg-white rounded-lg border border-border">
              <div className="flex border-b border-border">
                {[
                  { id: "projects", label: "Projects" },
                  { id: "achievements", label: "Team" },
                  { id: "performance", label: "Performance" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() =>
                      setActiveTab(
                        tab.id as "projects" | "achievements" | "performance",
                      )
                    }
                    className={`px-6 py-4 font-medium transition-colors flex-1 text-center ${
                      activeTab === tab.id
                        ? "text-primary border-b-2 border-primary"
                        : "text-text-secondary hover:text-text-main"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {activeTab === "projects" && (
                  <div className="space-y-6">
                    {projects.map((project) => (
                      <div
                        key={project.id}
                        className="border border-border rounded-lg p-4"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-xs text-text-secondary mb-1">
                              {project.id}
                            </p>
                            <h4 className="font-bold text-text-main text-lg mb-2">
                              {project.name}
                            </h4>
                            <div className="flex items-center gap-4">
                              <span className="text-xs text-text-secondary">
                                Created {project.created}
                              </span>
                              <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-yellow-100 text-yellow-700">
                                {project.priority}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex -space-x-2 mb-2">
                              {project.assignees.map((avatar, idx) => (
                                <img
                                  key={idx}
                                  src={avatar}
                                  alt="assignee"
                                  className="w-8 h-8 rounded-full border-2 border-white"
                                />
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Project Stats */}
                        <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-border">
                          <div>
                            <p className="text-xs text-text-secondary">
                              All tasks
                            </p>
                            <p className="text-2xl font-bold text-text-main">
                              {project.allTasks}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-text-secondary">
                              Active tasks
                            </p>
                            <p className="text-2xl font-bold text-text-main">
                              {project.activeTasks}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-text-secondary">
                              Assignees
                            </p>
                            <p className="text-2xl font-bold text-text-main">
                              {project.assignees.length}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "achievements" && (
                  <div className="text-center py-8">
                    <p className="text-text-secondary">
                      Team information coming soon
                    </p>
                  </div>
                )}

                {activeTab === "performance" && (
                  <div className="text-center py-8">
                    <p className="text-text-secondary">
                      Performance metrics coming soon
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;
