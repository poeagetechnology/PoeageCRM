import React, { useState } from "react";
import { Sliders, Grid3x3, Plus } from "lucide-react";
import {
  EmployeeCard,
  EmployeeListItem,
  AddEmployeeModal,
} from "../components/Employees";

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
  backlog?: number;
  inProgress?: number;
  inReview?: number;
  isOffline?: boolean;
}

const employeesData: Employee[] = [
  {
    id: "1",
    name: "Evan Yates",
    email: "evanyates@gmail.com",
    gender: "Male",
    birthday: "Apr 12, 1995",
    age: 25,
    position: "UI/UX Designer",
    level: "Middle",
    avatar: "https://i.pravatar.cc/150?u=evan",
    backlog: 0,
    inProgress: 16,
    inReview: 6,
  },
  {
    id: "2",
    name: "Lenora Fowler",
    email: "erav@cc.gov",
    gender: "Female",
    birthday: "Apr 28, 1998",
    age: 23,
    position: "UI/UX Designer",
    level: "Junior",
    avatar: "https://i.pravatar.cc/150?u=lenora",
    backlog: 0,
    inProgress: 16,
    inReview: 6,
  },
  {
    id: "3",
    name: "Winnie McGuire",
    email: "winnie3498@gmail.com",
    gender: "Female",
    birthday: "Apr 12, 1995",
    age: 25,
    position: "Copywriter",
    level: "Senior",
    avatar: "https://i.pravatar.cc/150?u=winnie",
    backlog: 0,
    inProgress: 16,
    inReview: 6,
  },
  {
    id: "4",
    name: "James Williamson",
    email: "williamson@gmail.com",
    gender: "Male",
    birthday: "Sep 23, 1992",
    age: 28,
    position: "iOS Developer",
    level: "Middle",
    avatar: "https://i.pravatar.cc/150?u=james",
    backlog: 1,
    inProgress: 20,
    inReview: 2,
  },
  {
    id: "5",
    name: "Emily Tyler",
    email: "tyleremily24@gmail.com",
    gender: "Female",
    birthday: "May 16, 1996",
    age: 24,
    position: "UI/UX Designer",
    level: "Junior",
    avatar: "https://i.pravatar.cc/150?u=emily",
    backlog: 0,
    inProgress: 20,
    inReview: 2,
  },
  {
    id: "6",
    name: "Thomas Schneider",
    email: "thomas.s@gmail.com",
    gender: "Male",
    birthday: "Apr 28, 1998",
    age: 23,
    position: "Sales Manager",
    level: "Junior",
    avatar: "https://i.pravatar.cc/150?u=thomas",
    backlog: 0,
    inProgress: 16,
    inReview: 6,
  },
  {
    id: "7",
    name: "Sallie Long",
    email: "sallie@gmail.com",
    gender: "Female",
    birthday: "Apr 12, 1995",
    age: 25,
    position: "Copywriter",
    level: "Middle",
    avatar: "https://i.pravatar.cc/150?u=sallie",
    backlog: 0,
    inProgress: 16,
    inReview: 6,
  },
  {
    id: "8",
    name: "Kathryn Guerrero",
    email: "kathryn.1502@gmail.com",
    gender: "Female",
    birthday: "Sep 23, 1992",
    age: 28,
    position: "iOS Developer",
    level: "Senior",
    avatar: "https://i.pravatar.cc/150?u=kathryn",
    backlog: 1,
    inProgress: 14,
    inReview: 3,
  },
  {
    id: "9",
    name: "Shawn Stone",
    email: "shawn@gmail.com",
    gender: "Male",
    birthday: "Mar 10, 1994",
    age: 25,
    position: "UI/UX Designer",
    level: "Middle",
    avatar: "https://i.pravatar.cc/150?u=shawn",
    backlog: 0,
    inProgress: 16,
    inReview: 6,
  },
  {
    id: "10",
    name: "Randy Delgado",
    email: "randy@gmail.com",
    gender: "Male",
    birthday: "Feb 20, 1993",
    age: 26,
    position: "UI/UX Designer",
    level: "Junior",
    avatar: "https://i.pravatar.cc/150?u=randy",
    backlog: 1,
    inProgress: 20,
    inReview: 2,
  },
  {
    id: "11",
    name: "Louis Castro",
    email: "louis@gmail.com",
    gender: "Male",
    birthday: "Jun 15, 1997",
    age: 22,
    position: "Copywriter",
    level: "Senior",
    avatar: "https://i.pravatar.cc/150?u=louis",
    backlog: 1,
    inProgress: 20,
    inReview: 2,
  },
  {
    id: "12",
    name: "Millie Harvey",
    email: "millie@gmail.com",
    gender: "Female",
    birthday: "Aug 8, 1996",
    age: 23,
    position: "Android Developer",
    level: "Junior",
    avatar: "https://i.pravatar.cc/150?u=millie",
    backlog: 1,
    inProgress: 14,
    inReview: 3,
  },
  {
    id: "13",
    name: "Ethel Weber",
    email: "ethel@gmail.com",
    gender: "Female",
    birthday: "Dec 3, 1998",
    age: 21,
    position: "Copywriter",
    level: "Junior",
    avatar: "https://i.pravatar.cc/150?u=ethel",
    backlog: 0,
    inProgress: 8,
    inReview: 6,
    isOffline: true,
  },
  {
    id: "14",
    name: "Charlie Palmer",
    email: "charlie@gmail.com",
    gender: "Male",
    birthday: "Jul 22, 1995",
    age: 24,
    position: "Copywriter",
    level: "Senior",
    avatar: "https://i.pravatar.cc/150?u=charlie",
    backlog: 1,
    inProgress: 20,
    inReview: 2,
  },
  {
    id: "15",
    name: "Pearl Sims",
    email: "pearl@gmail.com",
    gender: "Female",
    birthday: "Nov 11, 1997",
    age: 23,
    position: "Project Manager",
    level: "Middle",
    avatar: "https://i.pravatar.cc/150?u=pearl",
    backlog: 0,
    inProgress: 4,
    inReview: 6,
  },
];

type ViewType = "activity" | "list";

interface EmployeesPageProps {
  onSelectEmployee: (employeeId: string) => void;
}

const Employees: React.FC<EmployeesPageProps> = ({ onSelectEmployee }) => {
  const [view, setView] = useState<ViewType>("activity");
  const [showAddModal, setShowAddModal] = useState(false);
  const [allEmployees, setAllEmployees] = useState<Employee[]>(employeesData);

  const handleAddEmployee = (email: string) => {
    const newEmployee: Employee = {
      id: (allEmployees.length + 1).toString(),
      name: email.split("@")[0],
      email,
      gender: "Male",
      birthday: "Jan 1, 2000",
      age: 24,
      position: "New Position",
      level: "Junior",
      avatar: `https://i.pravatar.cc/150?u=${email}`,
      backlog: 0,
      inProgress: 0,
      inReview: 0,
    };
    setAllEmployees([...allEmployees, newEmployee]);
  };

  return (
    <div className="flex flex-col h-screen bg-main">
      {/* Header */}
      <div className="bg-white border-b border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold text-text-main">
            Employees ({allEmployees.length})
          </h1>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2 font-medium"
          >
            <Plus size={20} />
            Add Employee
          </button>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setView("activity")}
              className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                view === "activity"
                  ? "bg-primary/10 text-primary"
                  : "text-text-secondary hover:bg-gray-50"
              }`}
            >
              <Sliders size={18} />
              Activity
            </button>
            <button
              onClick={() => setView("list")}
              className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                view === "list"
                  ? "bg-primary/10 text-primary"
                  : "text-text-secondary hover:bg-gray-50"
              }`}
            >
              <Grid3x3 size={18} />
              List
            </button>
          </div>

          {/* Filter Button */}
          <button className="px-4 py-2 text-text-secondary hover:text-text-main flex items-center gap-2">
            <Sliders size={18} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {view === "activity" ? (
          // Table View
          <div className="bg-white rounded-lg border border-border overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-border">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-text-main">
                    Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-text-main">
                    Gender
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-text-main">
                    Birthday
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-text-main">
                    Full age
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-text-main">
                    Position
                  </th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody>
                {allEmployees.map((employee) => (
                  <EmployeeListItem
                    key={employee.id}
                    employee={employee}
                    onClick={() => onSelectEmployee(employee.id)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          // Card/Grid View
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {allEmployees.map((employee) => (
              <EmployeeCard
                key={employee.id}
                employee={employee}
                onClick={() => onSelectEmployee(employee.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Add Employee Modal */}
      <AddEmployeeModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddEmployee}
      />
    </div>
  );
};

export default Employees;
