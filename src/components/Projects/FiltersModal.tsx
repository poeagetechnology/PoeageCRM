import { X, Search } from 'lucide-react';
import { useState } from 'react';

interface FiltersModalProps {
  onClose: () => void;
}

const FiltersModal = ({ onClose }: FiltersModalProps) => {
  const [selectedGroups, setSelectedGroups] = useState<string[]>([]);
  const [selectedReporters, setSelectedReporters] = useState<string[]>([]);
  const [selectedAssignees, setSelectedAssignees] = useState<string[]>([]);
  const [searchAssignee, setSearchAssignee] = useState('');
  const [selectedEstimate, setSelectedEstimate] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('');

  const taskGroups = ['Design', 'Development', 'Testing', 'Marketing', 'Project Management'];
  
  const reporters = [
    { id: 'oscar', name: 'Oscar Holloway', avatar: '👨‍💼' },
    { id: 'leonard', name: 'Leonard Rodriguez', avatar: '👨‍💼' },
    { id: 'dwayne', name: 'Dwayne Chambers', avatar: '👨‍💼' },
    { id: 'gerald', name: 'Gerald Flowers', avatar: '👨‍💼' },
    { id: 'violet', name: 'Violet Robbins', avatar: '👩‍💼' }
  ];

  const assignees = [
    { id: 'violet', name: 'Violet Robbins', avatar: '👩‍💼' },
    { id: 'ronald', name: 'Ronald Robins', avatar: '👨‍💼' },
    { id: 'birdie', name: 'Birdie Garner', avatar: '👎' },
    { id: 'marvin', name: 'Marvin Cooper', avatar: '👨‍💼' }
  ];

  const toggleGroup = (group: string) => {
    setSelectedGroups(prev =>
      prev.includes(group) ? prev.filter(g => g !== group) : [...prev, group]
    );
  };

  const toggleReporter = (reporterId: string) => {
    setSelectedReporters(prev =>
      prev.includes(reporterId) ? prev.filter(r => r !== reporterId) : [...prev, reporterId]
    );
  };

  const toggleAssignee = (assigneeId: string) => {
    setSelectedAssignees(prev =>
      prev.includes(assigneeId) ? prev.filter(a => a !== assigneeId) : [...prev, assigneeId]
    );
  };

  const handleClearAssignee = (assigneeId: string) => {
    toggleAssignee(assigneeId);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-start z-50 pt-20 pl-65">
      <div className="bg-bg-sidebar max-w-md w-full max-h-[calc(100vh-80px)] overflow-y-auto shadow-lg">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border sticky top-0 bg-bg-sidebar">
          <h2 className="text-lg font-bold text-text-main">Filters</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Period */}
          <div>
            <label className="block text-sm font-semibold text-text-main mb-3">Period</label>
            <select className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:border-primary text-text-main">
              <option>Select Period</option>
              <option>This Week</option>
              <option>This Month</option>
              <option>This Year</option>
            </select>
          </div>

          {/* Task Group */}
          <div>
            <label className="block text-sm font-semibold text-text-main mb-3">Task Group</label>
            <div className="space-y-2">
              {taskGroups.map((group) => (
                <label key={group} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedGroups.includes(group)}
                    onChange={() => toggleGroup(group)}
                    className="w-4 h-4 rounded border-border text-primary focus:outline-none"
                  />
                  <span className="text-sm text-text-secondary">{group}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Reporter */}
          <div>
            <label className="block text-sm font-semibold text-text-main mb-3">Reporter</label>
            <div className="space-y-2">
              {reporters.map((reporter) => (
                <label key={reporter.id} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedReporters.includes(reporter.id)}
                    onChange={() => toggleReporter(reporter.id)}
                    className="w-4 h-4 rounded border-border text-primary focus:outline-none"
                  />
                  <span className="text-xl">{reporter.avatar}</span>
                  <span className="text-sm text-text-secondary">{reporter.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Assignees */}
          <div>
            <label className="block text-sm font-semibold text-text-main mb-3">Assignees</label>
            
            {/* Search Box */}
            <div className="relative mb-3">
              <Search className="absolute left-3 top-3 w-4 h-4 text-text-secondary" />
              <input
                type="text"
                placeholder="Search"
                value={searchAssignee}
                onChange={(e) => setSearchAssignee(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-border rounded-lg focus:outline-none focus:border-primary text-sm"
              />
            </div>

            {/* Selected Assignees */}
            {selectedAssignees.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-2">
                {selectedAssignees.map((assigneeId) => {
                  const assignee = assignees.find(a => a.id === assigneeId);
                  return (
                    <div
                      key={assigneeId}
                      className="inline-flex items-center gap-2 bg-primary-light px-3 py-1 rounded-full"
                    >
                      <span className="text-xs font-medium text-primary">{assignee?.name}</span>
                      <button
                        onClick={() => handleClearAssignee(assigneeId)}
                        className="text-primary hover:text-primary-dark"
                      >
                        ×
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Assignee List */}
            <div className="space-y-2">
              {assignees.map((assignee) => (
                <label key={assignee.id} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedAssignees.includes(assignee.id)}
                    onChange={() => toggleAssignee(assignee.id)}
                    className="w-4 h-4 rounded border-border text-primary focus:outline-none"
                  />
                  <span className="text-lg">{assignee.avatar}</span>
                  <span className="text-sm text-text-secondary">{assignee.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Estimate */}
          <div>
            <label className="block text-sm font-semibold text-text-main mb-3">Estimate</label>
            <select
              value={selectedEstimate}
              onChange={(e) => setSelectedEstimate(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:border-primary text-text-main"
            >
              <option value="">Select duration</option>
              <option value="1d">1 Day</option>
              <option value="3d">3 Days</option>
              <option value="1w">1 Week</option>
              <option value="2w">2 Weeks</option>
            </select>
          </div>

          {/* Priority */}
          <div>
            <label className="block text-sm font-semibold text-text-main mb-3">Priority</label>
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:border-primary text-text-main"
            >
              <option value="">Medium</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          {/* Match Count */}
          <div className="pt-4 border-t border-border">
            <p className="text-sm font-medium text-text-secondary text-center">10 matches found</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FiltersModal;
