import { X, Paperclip } from 'lucide-react';
import { useState } from 'react';

interface TeamMember {
  id: string;
  name: string;
  avatar: string;
  role?: string;
}

interface Attachment {
  id: string;
  name: string;
  type: string;
  uploadedDate: string;
}

interface Task {
  id: string;
  name: string;
  status: 'todo' | 'in-progress' | 'review' | 'done';
  estimate: string;
  spent: string;
  assignee: TeamMember;
  priority: 'low' | 'medium' | 'high';
  description?: string;
  attachments?: Attachment[];
}

interface Project {
  id: string;
  number: string;
  name: string;
  description: string;
  team: TeamMember[];
  dueDate: string;
  progress: number;
  tasks: Task[];
}

interface ProjectDetailsModalProps {
  project: Project;
  onClose: () => void;
}

const ProjectDetailsModal = ({ project, onClose }: ProjectDetailsModalProps) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'tasks' | 'attachments'>('overview');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-bg-sidebar rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-lg">
        {/* Header */}
        <div className="flex items-start justify-between p-8 border-b border-border sticky top-0 bg-bg-sidebar">
          <div>
            <div className="text-sm text-text-secondary mb-2">Project Number</div>
            <h2 className="text-2xl font-bold text-text-main">{project.name}</h2>
            <p className="text-sm text-text-secondary mt-1">{project.number}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border px-8">
          {(['overview', 'tasks', 'attachments'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-4 font-medium text-sm transition border-b-2 ${
                activeTab === tab
                  ? 'text-primary border-primary'
                  : 'text-text-secondary border-transparent hover:text-text-main'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-8">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Description */}
              <div>
                <h3 className="font-semibold text-text-main mb-2">Description</h3>
                <p className="text-text-secondary leading-relaxed">{project.description}</p>
              </div>

              {/* Grid Layout */}
              <div className="grid grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Team */}
                  <div>
                    <h3 className="font-semibold text-text-main mb-3">Team Members</h3>
                    <div className="flex gap-2">
                      {project.team.map((member) => (
                        <div
                          key={member.id}
                          className="w-10 h-10 rounded-full bg-linear-to-r from-blue-400 to-blue-600 flex items-center justify-center text-white"
                          title={member.name}
                        >
                          {member.avatar}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Priority */}
                  <div>
                    <h3 className="font-semibold text-text-main mb-2">Priority</h3>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                      <span className="text-text-secondary">Medium</span>
                    </div>
                  </div>

                  {/* Due Date */}
                  <div>
                    <h3 className="font-semibold text-text-main mb-2">Dead Line</h3>
                    <p className="text-text-secondary">{project.dueDate}</p>
                  </div>

                  {/* Created Date */}
                  <div>
                    <p className="text-sm text-text-secondary">📅 Created May 28, 2020</p>
                  </div>
                </div>

                {/* Right Column - Progress */}
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-text-main mb-3">Progress</h3>
                    <div className="relative">
                      <div className="w-32 h-32 rounded-full flex items-center justify-center">
                        <svg className="w-32 h-32" viewBox="0 0 120 120">
                          <circle cx="60" cy="60" r="50" fill="none" stroke="#e9ecef" strokeWidth="8" />
                          <circle
                            cx="60"
                            cy="60"
                            r="50"
                            fill="none"
                            stroke="#4f8aff"
                            strokeWidth="8"
                            strokeDasharray={`${(project.progress / 100) * 314.159} 314.159`}
                            transform="rotate(-90 60 60)"
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="absolute text-center">
                          <div className="text-2xl font-bold text-text-main">{project.progress}%</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tasks' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-text-main mb-4">Project Tasks ({project.tasks.length})</h3>
              <div className="space-y-3">
                {project.tasks.map((task) => (
                  <div key={task.id} className="bg-gray-50 rounded-lg p-4 flex items-center justify-between hover:bg-gray-100 transition">
                    <div className="flex-1">
                      <p className="font-medium text-text-main">{task.name}</p>
                      <p className="text-sm text-text-secondary mt-1">{task.id}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-text-secondary">{task.estimate}</span>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        task.status === 'done' ? 'bg-green-100 text-green-700' :
                        task.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                        task.status === 'review' ? 'bg-orange-100 text-orange-700' :
                        'bg-gray-300 text-gray-700'
                      }`}>
                        {task.status.replace('-', ' ')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'attachments' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-text-main mb-4">Task Attachments</h3>
              <div className="grid grid-cols-2 gap-4">
                {project.tasks[0]?.attachments?.length ? (
                  project.tasks[0].attachments.map((attachment) => (
                    <div key={attachment.id} className="border-2 border-dashed border-border rounded-lg p-4 flex items-center gap-3 hover:bg-gray-50 transition">
                      <Paperclip className="w-6 h-6 text-text-secondary" />
                      <div>
                        <p className="font-medium text-sm text-text-main">{attachment.name}</p>
                        <p className="text-xs text-text-secondary">{attachment.uploadedDate}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-text-secondary col-span-2">No attachments yet</p>
                )}
              </div>
            </div>
          )}

          {/* Recent Activity */}
          <div className="mt-8 pt-8 border-t border-border">
            <h3 className="font-semibold text-text-main mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-linear-to-r from-orange-400 to-orange-600 flex items-center justify-center text-white"></div>
                <div>
                  <p className="font-medium text-text-main">Oscar Holloway</p>
                  <p className="text-sm text-text-secondary">Updated the status of Mind Map task to in-progress</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsModal;
