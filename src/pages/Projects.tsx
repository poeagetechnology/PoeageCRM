import { useState } from 'react';
import { Filter, Settings, Eye, LayoutGrid, ChevronDown } from 'lucide-react';
import ProjectsList from '../components/Projects/ProjectsList';
import TaskBoard from '../components/Projects/TaskBoard';
import ProjectDetailsModal from '../components/Projects/ProjectDetailsModal';
import TaskDetailsModal from '../components/Projects/TaskDetailsModal';
import TimeTrackingModal from '../components/Projects/TimeTrackingModal';
import FiltersModal from '../components/Projects/FiltersModal';

type ViewMode = 'list' | 'kanban' | 'calendar';

interface Project {
  id: string;
  number: string;
  name: string;
  description: string;
  status: 'active' | 'completed' | 'archived';
  tasks: Task[];
  team: TeamMember[];
  progress: number;
  dueDate: string;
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

// Mock data
const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    number: 'PN0001245',
    name: 'Medical App (iOS native)',
    description: 'App for maintaining your medical record, making appointments with a doctor, storing prescriptions',
    status: 'active',
    progress: 65,
    dueDate: 'Feb 23, 2020',
    team: [
      { id: 't1', name: 'Blake Silva', avatar: '👨‍💼' },
      { id: 't2', name: 'Oscar Holloway', avatar: '👨‍💼' },
      { id: 't3', name: 'Emily Tyler', avatar: '👩‍💼' }
    ],
    tasks: [
      {
        id: 'task1',
        name: 'Research',
        status: 'in-progress',
        estimate: '2d 4h',
        spent: '1d 2h',
        assignee: { id: 't1', name: 'Blake Silva', avatar: '👨‍💼' },
        priority: 'medium'
      },
      {
        id: 'task2',
        name: 'Mind Map',
        status: 'in-progress',
        estimate: '1d 2h',
        spent: '4h 25m',
        assignee: { id: 't2', name: 'Oscar Holloway', avatar: '👨‍💼' },
        priority: 'medium'
      },
      {
        id: 'task3',
        name: 'UX sketches',
        status: 'todo',
        estimate: '4d',
        spent: '2d 2h 20m',
        assignee: { id: 't1', name: 'Blake Silva', avatar: '👨‍💼' },
        priority: 'low'
      },
      {
        id: 'task4',
        name: 'UX Login + Registration',
        status: 'todo',
        estimate: '2d',
        spent: '3h 15m',
        assignee: { id: 't1', name: 'Blake Silva', avatar: '👨‍💼' },
        priority: 'low'
      },
      {
        id: 'task5',
        name: 'UI Login + Registration',
        status: 'todo',
        estimate: '1d 2h',
        spent: '4h',
        assignee: { id: 't3', name: 'Emily Tyler', avatar: '👩‍💼' },
        priority: 'medium'
      },
      {
        id: 'task6',
        name: 'UI for other screens',
        status: 'todo',
        estimate: '4d',
        spent: '2d 2h 20m',
        assignee: { id: 't1', name: 'Blake Silva', avatar: '👨‍💼' },
        priority: 'low'
      }
    ]
  },
  {
    id: 'p2',
    number: 'PN0001246',
    name: 'Food Delivery Service',
    description: 'Mobile app for food delivery services',
    status: 'active',
    progress: 45,
    dueDate: 'Mar 15, 2020',
    team: [
      { id: 't1', name: 'Blake Silva', avatar: '👨‍💼' },
      { id: 't2', name: 'Oscar Holloway', avatar: '👨‍💼' }
    ],
    tasks: []
  },
  {
    id: 'p3',
    number: 'PN0001247',
    name: 'Fortune website',
    description: 'Website for fortune telling services',
    status: 'active',
    progress: 30,
    dueDate: 'Apr 20, 2020',
    team: [
      { id: 't2', name: 'Oscar Holloway', avatar: '👨‍💼' },
      { id: 't3', name: 'Emily Tyler', avatar: '👩‍💼' }
    ],
    tasks: []
  }
];

const CalendarView = ({ project }: { project: Project }) => {
  const [selectedMonth] = useState('September');
  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div className="space-y-6">
      <div className="flex gap-6">
        {/* Calendar */}
        <div className="flex-1 bg-bg-sidebar rounded-xl p-6 shadow-card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-text-main">
              First month ({selectedMonth})
            </h3>
          </div>
          <div className="grid grid-cols-7 gap-2 text-center">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day) => (
              <div key={day} className="p-2 font-semibold text-text-secondary text-sm">
                {day}
              </div>
            ))}
            {days.map((day) => (
              <div
                key={day}
                className="p-2 rounded-lg border border-border text-sm cursor-pointer hover:bg-primary-light transition"
              >
                {day}
              </div>
            ))}
          </div>
        </div>

        {/* Task List */}
        <div className="flex-1 bg-bg-sidebar rounded-xl p-6 shadow-card">
          <h3 className="font-semibold text-text-main mb-4">All Tasks</h3>
          <div className="space-y-3">
            {project.tasks.map((task) => (
              <div
                key={task.id}
                className="p-3 border border-border rounded-lg hover:bg-gray-50 transition cursor-pointer"
              >
                <p className="font-medium text-sm text-text-main">{task.name}</p>
                <p className="text-xs text-text-secondary mt-1">{task.id}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedProject, setSelectedProject] = useState<Project | null>(MOCK_PROJECTS[0]);
  const [showProjectDetailsModal, setShowProjectDetailsModal] = useState(false);
  const [showTaskDetailsModal, setShowTaskDetailsModal] = useState(false);
  const [showTimeTrackingModal, setShowTimeTrackingModal] = useState(false);
  const [showFiltersModal, setShowFiltersModal] = useState(false);

  return (
    <div className="min-h-screen">
      {selectedProject && (
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-text-main mb-2">{selectedProject.name}</h1>
          </div>

          {/* Main Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left Panel - Project Details */}
            <div className="lg:col-span-1">
              <div className="bg-bg-sidebar rounded-xl p-6 shadow-card space-y-6">
                {/* Project Number */}
                <div>
                  <p className="text-xs text-text-secondary mb-1">Project Number</p>
                  <p className="font-semibold text-text-main">{selectedProject.number}</p>
                </div>

                {/* Description */}
                <div>
                  <h3 className="font-semibold text-text-main mb-2">Description</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Reporter */}
                <div>
                  <h3 className="font-semibold text-text-main mb-2">Reporter</h3>
                  <div className="text-sm text-text-secondary">{selectedProject.team[0]?.name}</div>
                </div>

                {/* Assignees */}
                <div>
                  <h3 className="font-semibold text-text-main mb-2">Assignees</h3>
                  <div className="flex gap-2">
                    {selectedProject.team.map((member) => (
                      <div
                        key={member.id}
                        className="w-8 h-8 rounded-full bg-linear-to-r from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs"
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
                    <ChevronDown className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm text-text-secondary">Medium</span>
                  </div>
                </div>

                {/* Dead Line */}
                <div>
                  <h3 className="font-semibold text-text-main mb-2">Dead Line</h3>
                  <p className="text-sm text-text-secondary">{selectedProject.dueDate}</p>
                </div>

                {/* Created Date */}
                <div>
                  <p className="text-xs text-text-secondary">📅 Created May 28, 2020</p>
                </div>

                {/* Other Projects */}
                <div className="pt-4 border-t border-border">
                  <h3 className="font-semibold text-text-main mb-3">Current Projects</h3>
                  <div className="space-y-2">
                    {MOCK_PROJECTS.map((project) => (
                      <button
                        key={project.id}
                        onClick={() => setSelectedProject(project)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition text-sm ${
                          selectedProject?.id === project.id
                            ? 'bg-primary-light text-primary'
                            : 'text-text-main hover:bg-gray-50'
                        }`}
                      >
                        <div className="text-xs text-text-secondary mb-1">{project.number}</div>
                        <div className="font-medium">{project.name}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Panel - Tasks */}
            <div className="lg:col-span-3">
              {/* Header with Controls */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
                <h2 className="text-xl font-semibold text-text-main">Tasks</h2>
                
                <div className="flex gap-3">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition" title="List view">
                    <LayoutGrid className="w-5 h-5 text-text-secondary" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition" title="Board view">
                    <Settings className="w-5 h-5 text-text-secondary" />
                  </button>
                  <button
                    onClick={() => setShowProjectDetailsModal(true)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition"
                    title="View details"
                  >
                    <Eye className="w-5 h-5 text-text-secondary" />
                  </button>
                  <button
                    onClick={() => setShowFiltersModal(true)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition"
                    title="Filters"
                  >
                    <Filter className="w-5 h-5 text-text-secondary" />
                  </button>
                </div>
              </div>

              {/* View Mode Selection */}
              <div className="flex gap-2 mb-6">
                {(['list', 'kanban', 'calendar'] as ViewMode[]).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setViewMode(mode)}
                    className={`px-4 py-2 rounded-lg font-medium text-sm transition ${
                      viewMode === mode
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-text-secondary hover:text-text-main'
                    }`}
                  >
                    {mode === 'list' && 'List'}
                    {mode === 'kanban' && 'Board'}
                    {mode === 'calendar' && 'Calendar'}
                  </button>
                ))}
              </div>

              {/* Content */}
              {viewMode === 'list' && (
                <ProjectsList 
                  project={selectedProject} 
                  onTaskClick={() => setShowTaskDetailsModal(true)}
                />
              )}

              {viewMode === 'kanban' && (
                <TaskBoard project={selectedProject} />
              )}

              {viewMode === 'calendar' && (
                <CalendarView project={selectedProject} />
              )}
            </div>
          </div>
        </div>
      )}

      {/* Project Details Modal */}
      {showProjectDetailsModal && selectedProject && (
        <ProjectDetailsModal
          project={selectedProject}
          onClose={() => setShowProjectDetailsModal(false)}
        />
      )}

      {/* Task Details Modal */}
      {showTaskDetailsModal && (
        <TaskDetailsModal
          taskName="UX Login + Registration"
          taskId="TS0001245"
          description="Think over UX for Login and Registration, create a flow using wireframes. Upon completion, show the team and discuss. Attach the source to the task."
          onClose={() => setShowTaskDetailsModal(false)}
          onTimeTrackingClick={() => {
            setShowTaskDetailsModal(false);
            setShowTimeTrackingModal(true);
          }}
        />
      )}

      {/* Time Tracking Modal */}
      {showTimeTrackingModal && (
        <TimeTrackingModal
          onClose={() => setShowTimeTrackingModal(false)}
        />
      )}

      {/* Filters Modal */}
      {showFiltersModal && (
        <FiltersModal
          onClose={() => setShowFiltersModal(false)}
        />
      )}
    </div>
  );
};

export default Projects;
