import React from "react";
import { MoreVertical } from "lucide-react";

interface Employee {
  id: string;
  name: string;
  position: string;
  level: "Senior" | "Middle" | "Junior";
  avatar: string;
  backlog?: number;
  inProgress?: number;
  inReview?: number;
  isOffline?: boolean;
}

interface EmployeeCardProps {
  employee: Employee;
  onClick: () => void;
}

const EmployeeCard: React.FC<EmployeeCardProps> = ({ employee, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg p-6 border border-border hover:shadow-md transition-all cursor-pointer relative"
    >
      {/* Offline Badge */}
      {employee.isOffline && (
        <div className="absolute top-4 right-4 w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
          💤
        </div>
      )}

      {/* Header with Avatar and Menu */}
      <div className="flex items-start justify-between mb-4">
        <img
          src={employee.avatar}
          alt={employee.name}
          className="w-16 h-16 rounded-full object-cover"
        />
        <button className="text-text-secondary hover:text-text-main">
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Employee Info */}
      <h3 className="text-lg font-semibold text-text-main mb-1">
        {employee.name}
      </h3>
      <p className="text-sm text-text-secondary mb-2">{employee.position}</p>

      {/* Level Badge */}
      <div className="mb-4">
        <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-gray-100 text-text-secondary">
          {employee.level}
        </span>
      </div>

      {/* Task Stats */}
      {(employee.backlog !== undefined ||
        employee.inProgress !== undefined ||
        employee.inReview !== undefined) && (
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
          <div className="text-center">
            <p className="text-2xl font-bold text-text-main">
              {employee.backlog ?? 0}
            </p>
            <p className="text-xs text-text-secondary mt-1">Backlog</p>
            <p className="text-xs text-text-secondary">tasks</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-text-main">
              {employee.inProgress ?? 0}
            </p>
            <p className="text-xs text-text-secondary mt-1">In Progress</p>
            <p className="text-xs text-text-secondary">tasks</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-text-main">
              {employee.inReview ?? 0}
            </p>
            <p className="text-xs text-text-secondary mt-1">In Review</p>
            <p className="text-xs text-text-secondary">tasks</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeCard;
