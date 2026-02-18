import React, { useState } from "react";
import { Sliders, Grid3x3 } from "lucide-react";
import { VacationsList, VacationsCalendar } from "../components/Vacations";

interface VacationEmployee {
  id: string;
  name: string;
  email: string;
  avatar: string;
  vacations: number;
  sickLeave: number;
  workRemotely: number;
}

interface CalendarEmployee {
  id: string;
  name: string;
  avatar: string;
  vacations: Array<{
    startDate: number;
    endDate: number;
    type: "vacation" | "sick-leave" | "work-remotely";
    status: "approved" | "pending";
  }>;
}

const vacationEmployees: VacationEmployee[] = [
  {
    id: "1",
    name: "Ryan Thompson",
    email: "ryan@gmail.com",
    avatar: "https://i.pravatar.cc/150?u=ryan",
    vacations: 15,
    sickLeave: 3,
    workRemotely: 50,
  },
  {
    id: "2",
    name: "Vincent Allen",
    email: "vincent@gmail.com",
    avatar: "https://i.pravatar.cc/150?u=vincent",
    vacations: 10,
    sickLeave: 6,
    workRemotely: 34,
  },
  {
    id: "3",
    name: "Grace Joseph",
    email: "grace@gmail.com",
    avatar: "https://i.pravatar.cc/150?u=grace",
    vacations: 10,
    sickLeave: 5,
    workRemotely: 19,
  },
  {
    id: "4",
    name: "Emily Tyler",
    email: "emily@gmail.com",
    avatar: "https://i.pravatar.cc/150?u=emily",
    vacations: 8,
    sickLeave: 7,
    workRemotely: 41,
  },
  {
    id: "5",
    name: "Lenora Fowler",
    email: "lenora@gmail.com",
    avatar: "https://i.pravatar.cc/150?u=lenora",
    vacations: 14,
    sickLeave: 4,
    workRemotely: 38,
  },
  {
    id: "6",
    name: "Maude Goodman",
    email: "maude@gmail.com",
    avatar: "https://i.pravatar.cc/150?u=maude",
    vacations: 12,
    sickLeave: 6,
    workRemotely: 45,
  },
  {
    id: "7",
    name: "Delia Santos",
    email: "delia@gmail.com",
    avatar: "https://i.pravatar.cc/150?u=delia",
    vacations: 10,
    sickLeave: 5,
    workRemotely: 12,
  },
  {
    id: "8",
    name: "Brandon Potter",
    email: "brandon@gmail.com",
    avatar: "https://i.pravatar.cc/150?u=brandon",
    vacations: 8,
    sickLeave: 7,
    workRemotely: 48,
  },
  {
    id: "9",
    name: "Oscar Holloway",
    email: "oscar@gmail.com",
    avatar: "https://i.pravatar.cc/150?u=oscar",
    vacations: 12,
    sickLeave: 4,
    workRemotely: 35,
  },
  {
    id: "10",
    name: "Evan Yates",
    email: "evan@gmail.com",
    avatar: "https://i.pravatar.cc/150?u=evan",
    vacations: 9,
    sickLeave: 6,
    workRemotely: 42,
  },
  {
    id: "11",
    name: "Lola Zimmerman",
    email: "lola@gmail.com",
    avatar: "https://i.pravatar.cc/150?u=lola",
    vacations: 11,
    sickLeave: 5,
    workRemotely: 37,
  },
  {
    id: "12",
    name: "Tyler Curry",
    email: "tyler@gmail.com",
    avatar: "https://i.pravatar.cc/150?u=tyler",
    vacations: 13,
    sickLeave: 3,
    workRemotely: 46,
  },
];

const calendarEmployees: CalendarEmployee[] = [
  {
    id: "1",
    name: "Oscar Holloway",
    avatar: "https://i.pravatar.cc/150?u=oscar",
    vacations: [
      { startDate: 5, endDate: 8, type: "sick-leave", status: "approved" },
      { startDate: 15, endDate: 18, type: "work-remotely", status: "approved" },
    ],
  },
  {
    id: "2",
    name: "Evan Yates",
    avatar: "https://i.pravatar.cc/150?u=evan",
    vacations: [
      { startDate: 10, endDate: 12, type: "sick-leave", status: "approved" },
    ],
  },
  {
    id: "3",
    name: "Lola Zimmerman",
    avatar: "https://i.pravatar.cc/150?u=lola",
    vacations: [
      { startDate: 6, endDate: 9, type: "vacation", status: "approved" },
      { startDate: 14, endDate: 17, type: "work-remotely", status: "approved" },
    ],
  },
  {
    id: "4",
    name: "Tyler Curry",
    avatar: "https://i.pravatar.cc/150?u=tyler",
    vacations: [
      { startDate: 11, endDate: 14, type: "work-remotely", status: "approved" },
    ],
  },
  {
    id: "5",
    name: "Sadie Wolfe",
    avatar: "https://i.pravatar.cc/150?u=sadie",
    vacations: [
      { startDate: 19, endDate: 20, type: "vacation", status: "approved" },
      { startDate: 25, endDate: 26, type: "work-remotely", status: "approved" },
    ],
  },
  {
    id: "6",
    name: "Sean Gibbs",
    avatar: "https://i.pravatar.cc/150?u=sean",
    vacations: [
      { startDate: 21, endDate: 22, type: "vacation", status: "pending" },
      { startDate: 28, endDate: 28, type: "vacation", status: "approved" },
    ],
  },
  {
    id: "7",
    name: "Corey Watts",
    avatar: "https://i.pravatar.cc/150?u=corey",
    vacations: [
      { startDate: 8, endDate: 11, type: "work-remotely", status: "approved" },
    ],
  },
  {
    id: "8",
    name: "Theodore Shaw",
    avatar: "https://i.pravatar.cc/150?u=theodore",
    vacations: [
      { startDate: 3, endDate: 6, type: "work-remotely", status: "approved" },
    ],
  },
  {
    id: "9",
    name: "Edwin Austin",
    avatar: "https://i.pravatar.cc/150?u=edwin",
    vacations: [
      { startDate: 13, endDate: 15, type: "sick-leave", status: "approved" },
      { startDate: 21, endDate: 23, type: "work-remotely", status: "approved" },
    ],
  },
  {
    id: "10",
    name: "Thomas Cummings",
    avatar: "https://i.pravatar.cc/150?u=thomas",
    vacations: [
      { startDate: 4, endDate: 7, type: "work-remotely", status: "approved" },
    ],
  },
  {
    id: "11",
    name: "Augusta Gordon",
    avatar: "https://i.pravatar.cc/150?u=augusta",
    vacations: [
      { startDate: 17, endDate: 18, type: "sick-leave", status: "approved" },
      { startDate: 24, endDate: 27, type: "vacation", status: "approved" },
    ],
  },
];

type ViewType = "list" | "calendar";

const Vacations: React.FC = () => {
  const [view, setView] = useState<ViewType>("list");

  return (
    <div className="flex flex-col h-screen bg-main">
      {/* Header */}
      <div className="bg-white border-b border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold text-text-main">Vacations</h1>
          <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1">
            <button
              onClick={() => setView("list")}
              className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                view === "list"
                  ? "bg-white text-text-main shadow-sm"
                  : "text-text-secondary hover:text-text-main"
              }`}
            >
              <Sliders size={18} />
              Activity
            </button>
            <button
              onClick={() => setView("calendar")}
              className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                view === "calendar"
                  ? "bg-white text-text-main shadow-sm"
                  : "text-text-secondary hover:text-text-main"
              }`}
            >
              <Grid3x3 size={18} />
              Calendar
            </button>
          </div>
        </div>

        {/* Filter Button */}
        <div className="flex items-center justify-between">
          <div></div>
          <button className="px-4 py-2 text-text-secondary hover:text-text-main flex items-center gap-2">
            <Sliders size={18} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {view === "list" ? (
          <VacationsList employees={vacationEmployees} />
        ) : (
          <VacationsCalendar
            employees={calendarEmployees}
            month={8}
            year={2025}
          />
        )}
      </div>
    </div>
  );
};

export default Vacations;
