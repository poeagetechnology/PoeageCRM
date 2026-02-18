import { FileText, TrendingUp } from "lucide-react";

interface ProjectCardProps {
  id: string;
  name: string;
  date: string;
  tasks: number;
  activeTasks: number;
  assignees?: string[];
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  id,
  name,
  date,
  tasks,
  activeTasks,
  assignees = [],
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-bg-main rounded-lg">
            <FileText size={20} className="text-text-secondary" />
          </div>
          <div>
            <p className="text-xs text-text-secondary font-medium">{id}</p>
            <h3 className="font-semibold text-text-main text-sm">{name}</h3>
          </div>
        </div>
        <TrendingUp size={16} className="text-yellow-500" />
      </div>

      <p className="text-xs text-text-secondary mb-4">Created {date}</p>

      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-xs text-text-secondary">All tasks</span>
          <span className="text-sm font-semibold text-text-main">{tasks}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-xs text-text-secondary">Active tasks</span>
          <span className="text-sm font-semibold text-text-main">
            {activeTasks}
          </span>
        </div>
      </div>

      {assignees.length > 0 && (
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-xs text-text-secondary mb-2">Assignees</p>
          <div className="flex -space-x-2">
            {assignees.map((assignee, idx) => (
              <img
                key={idx}
                src={assignee}
                alt="assignee"
                className="w-6 h-6 rounded-full border-2 border-white object-cover"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectCard;
