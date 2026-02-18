import { ChevronUp, Plus } from 'lucide-react';

interface Task {
  id: string;
  name: string;
  status: 'todo' | 'in-progress' | 'review' | 'done';
  estimate: string;
  spent: string;
  assignee: { id: string; name: string; avatar: string };
  priority: 'low' | 'medium' | 'high';
}

interface Project {
  id: string;
  number: string;
  name: string;
  tasks: Task[];
}

interface TaskBoardProps {
  project: Project;
}

const getStatusLabel = (status: string) => {
  const labels: Record<string, string> = {
    'todo': 'To Do',
    'in-progress': 'In Progress',
    'review': 'In Review',
    'done': 'Done'
  };
  return labels[status] || status;
};

const TaskBoard = ({ project }: TaskBoardProps) => {
  const columns = ['todo', 'in-progress', 'review', 'done'];
  
  // Group tasks by status
  const tasksByStatus: Record<string, Task[]> = {
    'todo': [],
    'in-progress': [],
    'review': [],
    'done': []
  };

  project.tasks.forEach(task => {
    if (tasksByStatus[task.status]) {
      tasksByStatus[task.status].push(task);
    }
  });

  const TaskCard = ({ task }: { task: Task }) => (
    <div className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition border border-border">
      <div className="text-xs text-text-secondary mb-2">{task.id}</div>
      <h4 className="font-medium text-text-main text-sm mb-4">{task.name}</h4>
      
      <div className="space-y-3 pt-4 border-t border-border">
        <div className="flex justify-between items-center text-xs">
          <span className="text-text-secondary">{task.estimate}</span>
          <div className="w-5 h-5 rounded-full bg-linear-to-r from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs">
            {task.assignee.avatar}
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <ChevronUp className={`w-3 h-3 ${
            task.priority === 'high' ? 'text-red-500' :
            task.priority === 'medium' ? 'text-yellow-500' :
            'text-green-500'
          }`} />
          <span className="text-xs text-text-secondary capitalize">{task.priority}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-text-main mb-6">Active Tasks</h2>
      
      <div className="grid grid-cols-4 gap-4">
        {columns.map((status) => (
          <div key={status} className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-text-main text-sm">{getStatusLabel(status)}</h3>
              <span className="text-xs bg-gray-100 text-text-secondary px-2 py-1 rounded">
                {tasksByStatus[status].length}
              </span>
            </div>

            <div className="space-y-2 bg-gray-50 rounded-lg p-3 min-h-125">
              {tasksByStatus[status].map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
              
              <button className="w-full flex items-center justify-center gap-2 py-3 text-text-secondary hover:text-primary transition text-sm rounded-lg hover:bg-white">
                <Plus className="w-4 h-4" />
                Add Task
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskBoard;
