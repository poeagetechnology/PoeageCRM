import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";

interface VacationPeriod {
  startDate: number;
  endDate: number;
  type: "vacation" | "sick-leave" | "work-remotely";
  status: "approved" | "pending";
}

interface CalendarEmployee {
  id: string;
  name: string;
  avatar: string;
  vacations: VacationPeriod[];
}

interface VacationsCalendarProps {
  employees: CalendarEmployee[];
  month?: number;
  year?: number;
}

const VacationsCalendar: React.FC<VacationsCalendarProps> = ({
  employees,
  month = 8,
  year = 2025,
}) => {
  const [currentMonth, setCurrentMonth] = useState(month);
  const [currentYear, setCurrentYear] = useState(year);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState<string | null>(
    employees[0]?.id || null,
  );

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  const getDayColor = (dayNum: number, employeeId: string): string => {
    const employee = employees.find((e) => e.id === employeeId);
    if (!employee) return "";

    for (const vacation of employee.vacations) {
      if (dayNum >= vacation.startDate && dayNum <= vacation.endDate) {
        if (vacation.type === "vacation") {
          return vacation.status === "approved" ? "bg-gray-700" : "bg-gray-300";
        } else if (vacation.type === "sick-leave") {
          return vacation.status === "approved" ? "bg-gray-600" : "bg-gray-200";
        } else if (vacation.type === "work-remotely") {
          return vacation.status === "approved" ? "bg-gray-500" : "bg-gray-100";
        }
      }
    }
    return "bg-gray-50";
  };

  return (
    <div className="flex gap-6">
      {/* Left Sidebar */}
      <div className="w-64 bg-white rounded-lg border border-border p-6 h-fit">
        <h3 className="font-bold text-text-main mb-4">Employees' vacations</h3>

        {/* Search */}
        <div className="flex items-center bg-gray-50 px-3 py-2 rounded-lg mb-4 border border-gray-200">
          <Search size={18} className="text-text-secondary" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border-none bg-transparent pl-2 text-sm w-full placeholder-text-secondary outline-none"
          />
        </div>

        {/* Employee List */}
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {filteredEmployees.map((employee) => (
            <button
              key={employee.id}
              onClick={() => setSelectedEmployee(employee.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left ${
                selectedEmployee === employee.id
                  ? "bg-primary/10"
                  : "hover:bg-gray-50"
              }`}
            >
              <img
                src={employee.avatar}
                alt={employee.name}
                className="w-8 h-8 rounded-full object-cover"
              />
              <span className="text-sm font-medium text-text-main truncate">
                {employee.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Calendar */}
      <div className="flex-1 bg-white rounded-lg border border-border p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-text-main">
            First month ({monthNames[currentMonth]})
          </h3>
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                if (currentMonth === 0) {
                  setCurrentMonth(11);
                  setCurrentYear(currentYear - 1);
                } else {
                  setCurrentMonth(currentMonth - 1);
                }
              }}
              className="text-text-secondary hover:text-text-main"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => {
                if (currentMonth === 11) {
                  setCurrentMonth(0);
                  setCurrentYear(currentYear + 1);
                } else {
                  setCurrentMonth(currentMonth + 1);
                }
              }}
              className="text-text-secondary hover:text-text-main"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Calendar Grid */}
        {selectedEmployee && (
          <div>
            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-2 mb-4">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div
                  key={day}
                  className="text-center text-xs font-semibold text-text-secondary uppercase"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-2">
              {/* Empty cells for days before month starts */}
              {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square"></div>
              ))}

              {/* Day cells */}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const dayNum = i + 1;
                const colorClass = getDayColor(dayNum, selectedEmployee);
                return (
                  <div
                    key={dayNum}
                    className={`aspect-square rounded-md flex items-center justify-center text-xs font-medium ${colorClass}`}
                  >
                    {dayNum}
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="mt-8 flex flex-wrap gap-6 text-sm border-t border-border pt-6">
              <div className="flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="w-4 h-4 rounded bg-gray-700"></div>
                  <div className="w-4 h-4 rounded border border-gray-400"></div>
                </div>
                <div>
                  <p className="font-medium text-text-main">Sick Leave</p>
                  <p className="text-xs text-text-secondary">Approved</p>
                  <p className="text-xs text-text-secondary">Pending</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="w-4 h-4 rounded bg-gray-500"></div>
                  <div className="w-4 h-4 rounded border border-gray-400"></div>
                </div>
                <div>
                  <p className="font-medium text-text-main">Work remotely</p>
                  <p className="text-xs text-text-secondary">Approved</p>
                  <p className="text-xs text-text-secondary">Pending</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="w-4 h-4 rounded bg-gray-600"></div>
                  <div className="w-4 h-4 rounded border border-gray-400"></div>
                </div>
                <div>
                  <p className="font-medium text-text-main">Vacation</p>
                  <p className="text-xs text-text-secondary">Approved</p>
                  <p className="text-xs text-text-secondary">Pending</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VacationsCalendar;
