import { ChevronDown, } from 'lucide-react';

interface Task {
  id: string;
  name: string;
  status: 'todo' | 'in-progress' | 'review' | 'done';
  estimate: string;
  spent: string;
  assignee: { id: string; name: string; avatar: string };
  priority: 'low' | 'medium' | 'high';
  description?: string;
}

interface Project {
  id: string;
  number: string;
  name: string;
  tasks: Task[];
}

interface ProjectsListProps {
  project: Project;
  onTaskClick?: (taskId: string) => void;
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high':
      return 'text-red-500';
    case 'medium':
      return 'text-yellow-500';
    case 'low':
      return 'text-green-500';
    default:
      return 'text-gray-500';
  }
};

const getPriorityIcon = (priority: string) => {
  if (priority === 'high') return '↑';
  if (priority === 'low') return '↓';
  return '→';
};

const ProjectsList = ({ project, onTaskClick }: ProjectsListProps) => {
  // Separate tasks into active tasks and backlog
  const activeTasks = project.tasks.filter(t => t.status !== 'done');
  const backlogTasks = project.tasks.filter(t => t.status === 'done');

  return (
    <div className="space-y-8">
      {/* Active Tasks Section */}
      <div>
        <h2 className="text-lg font-semibold text-text-main mb-4">Active Tasks</h2>
        <div className="bg-bg-sidebar rounded-xl shadow-card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-gray-50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-text-main">Task Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-text-main">Estimate</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-text-main">Spent Time</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-text-main">Assignee</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-text-main">Priority</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-text-main"></th>
              </tr>
            </thead>
            <tbody>
              {activeTasks.map((task, idx) => (
                <tr
                  key={task.id}
                  onClick={() => onTaskClick?.(task.id)}
                  className={`border-b border-border hover:bg-gray-50 transition cursor-pointer ${
                    idx === activeTasks.length - 1 ? 'border-b-0' : ''
                  }`}
                >
                  <td className="px-6 py-4">
                    <div className="text-sm text-text-secondary mb-1">{task.id}</div>
                    <div className="font-medium text-text-main">{task.name}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-text-main">{task.estimate}</td>
                  <td className="px-6 py-4 text-sm text-text-main">{task.spent}</td>
                  <td className="px-6 py-4">
                    <div className="w-8 h-8 rounded-full bg-linear-to-r from-blue-400 to-blue-600 flex items-center justify-center text-white text-sm font-semibold">
                      {task.assignee.avatar}
                    </div>
                  </td>
                  <td className={`px-6 py-4 text-sm font-medium flex items-center gap-1 ${getPriorityColor(task.priority)}`}>
                    {getPriorityIcon(task.priority)} {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-text-secondary hover:text-primary transition text-sm">
                      Done
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Backlog Section */}
      {backlogTasks.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-text-main mb-4">Backlog</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {backlogTasks.map((task) => (
              <div
                key={task.id}
                className="bg-bg-sidebar rounded-lg shadow-card p-4 hover:shadow-lg transition"
              >
                <div className="text-xs text-text-secondary mb-2">{task.id}</div>
                <h3 className="font-semibold text-text-main mb-3">{task.name}</h3>
                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <div className="text-xs text-text-secondary">{task.estimate}</div>
                  <div className="flex items-center gap-2">
                    <ChevronDown className="w-4 h-4 text-text-secondary" />
                      <div className="w-6 h-6 rounded-full bg-linear-to-r from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs">
                      {task.assignee.avatar}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsList;
