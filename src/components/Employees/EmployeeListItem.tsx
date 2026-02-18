import React from "react";
import { MoreVertical } from "lucide-react";

interface Employee {
  id: string;
  name: string;
  email: string;
  gender: "Male" | "Female";
  birthday: string;
  age: number;
  position: string;
  level: "Senior" | "Middle" | "Junior";
  avatar: string;
}

interface EmployeeListItemProps {
  employee: Employee;
  onClick: () => void;
}

const EmployeeListItem: React.FC<EmployeeListItemProps> = ({
  employee,
  onClick,
}) => {
  return (
    <tr
      onClick={onClick}
      className="border-b border-border hover:bg-gray-50 transition-colors cursor-pointer"
    >
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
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
      </td>
      <td className="px-6 py-4 text-sm text-text-secondary">
        {employee.gender}
      </td>
      <td className="px-6 py-4 text-sm text-text-secondary">
        {employee.birthday}
      </td>
      <td className="px-6 py-4 text-sm text-text-secondary">{employee.age}</td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-text-main">
            {employee.position}
          </span>
          <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-gray-100 text-text-secondary">
            {employee.level}
          </span>
        </div>
      </td>
      <td className="px-6 py-4">
        <button className="text-text-secondary hover:text-text-main">
          <MoreVertical size={20} />
        </button>
      </td>
    </tr>
  );
};

export default EmployeeListItem;
