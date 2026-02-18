import React from "react";
import { MoreVertical } from "lucide-react";

interface VacationEmployee {
  id: string;
  name: string;
  email: string;
  avatar: string;
  vacations: number;
  sickLeave: number;
  workRemotely: number;
}

interface VacationsListProps {
  employees: VacationEmployee[];
}

const VacationsList: React.FC<VacationsListProps> = ({ employees }) => {
  return (
    <div className="bg-white rounded-lg border border-border overflow-hidden">
      {/* Table Header */}
      <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-border font-semibold text-sm text-text-main">
        <div className="col-span-5">Employee</div>
        <div className="col-span-2 text-center">Vacations</div>
        <div className="col-span-2 text-center">Sick Leave</div>
        <div className="col-span-2 text-center">Work remotely</div>
        <div className="col-span-1"></div>
      </div>

      {/* Table Rows */}
      <div className="divide-y divide-border">
        {employees.map((employee) => (
          <div
            key={employee.id}
            className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-gray-50 transition-colors"
          >
            {/* Employee Info */}
            <div className="col-span-5 flex items-center gap-3">
              <img
                src={employee.avatar}
                alt={employee.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="font-medium text-text-main">{employee.name}</p>
                <p className="text-xs text-text-secondary">{employee.email}</p>
              </div>
            </div>

            {/* Vacations */}
            <div className="col-span-2 text-center">
              <p className="text-lg font-bold text-text-main">
                {employee.vacations}
              </p>
            </div>

            {/* Sick Leave */}
            <div className="col-span-2 text-center">
              <p className="text-lg font-bold text-text-main">
                {employee.sickLeave}
              </p>
            </div>

            {/* Work Remotely */}
            <div className="col-span-2 text-center">
              <p className="text-lg font-bold text-text-main">
                {employee.workRemotely}
              </p>
            </div>

            {/* Menu */}
            <div className="col-span-1 flex justify-end">
              <button className="text-text-secondary hover:text-text-main">
                <MoreVertical size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VacationsList;
