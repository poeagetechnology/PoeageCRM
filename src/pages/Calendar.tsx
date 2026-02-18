import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CalendarEvent {
  id: string;
  date: number;
  title: string;
  duration: string;
  type: "birthday" | "event" | "meeting";
  direction?: "up" | "down";
}

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2020, 8)); // September 2020
  const [events] = useState<CalendarEvent[]>([
    {
      id: "1",
      date: 8,
      title: "Anna's Birthday",
      duration: "3h",
      type: "birthday",
      direction: "down",
    },
    {
      id: "2",
      date: 8,
      title: "Presentation of the ne...",
      duration: "2h",
      type: "event",
      direction: "up",
    },
    {
      id: "3",
      date: 16,
      title: "Presentation of the ne...",
      duration: "2h",
      type: "event",
      direction: "up",
    },
    {
      id: "4",
      date: 17,
      title: "Marc's Birthday",
      duration: "2h",
      type: "birthday",
      direction: "down",
    },
    {
      id: "5",
      date: 17,
      title: "Movie night (Tenet)",
      duration: "2h",
      type: "event",
      direction: "down",
    },
    {
      id: "6",
      date: 28,
      title: "Ray's Birthday",
      duration: "3h",
      type: "birthday",
      direction: "down",
    },
  ]);

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const monthName = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: firstDay }, (_, i) => i);

  const getEventsForDate = (date: number) => {
    return events.filter((e) => e.date === date);
  };

  const previousMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1),
    );
  };

  const nextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1),
    );
  };

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-main mb-2">Calendar</h1>
      </div>

      {/* Calendar Card */}
      <div className="bg-white rounded-2xl p-8 shadow-sm">
        {/* Month Navigation */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-semibold text-text-main">{monthName}</h2>
          <div className="flex gap-2">
            <button
              onClick={previousMonth}
              className="p-2 hover:bg-bg-main rounded-lg transition-colors text-text-secondary"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextMonth}
              className="p-2 hover:bg-bg-main rounded-lg transition-colors text-text-secondary"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Week Days Header */}
        <div className="grid grid-cols-7 gap-4 mb-6">
          {weekDays.map((day) => (
            <div key={day} className="text-center">
              <p className="text-sm font-medium text-text-secondary">{day}</p>
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-4">
          {/* Empty cells for days before month starts */}
          {emptyDays.map((_, index) => (
            <div key={`empty-${index}`} className="aspect-square"></div>
          ))}

          {/* Calendar days */}
          {days.map((day) => {
            const dayEvents = getEventsForDate(day);

            return (
              <div
                key={day}
                className="aspect-square bg-bg-main rounded-lg p-3 relative group hover:bg-gray-100 transition-colors"
              >
                {/* Day number */}
                <p className="text-sm font-semibold text-text-main mb-2">
                  {day}
                </p>

                {/* Events */}
                <div className="space-y-1 relative">
                  {dayEvents.map((event) => (
                    <div
                      key={event.id}
                      className={`text-xs rounded-md p-1.5 cursor-pointer hover:shadow-md transition-shadow ${
                        event.type === "birthday"
                          ? "bg-blue-50 text-text-main"
                          : "bg-white border border-border text-text-main"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-1">
                        <p className="font-medium truncate flex-1">
                          {event.title}
                        </p>
                        {event.direction && (
                          <span className="text-gray-400 text-xs flex-shrink-0">
                            {event.direction === "down" ? "↓" : "↑"}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-text-secondary mt-0.5">
                        {event.duration}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Empty cells for days after month ends */}
          {Array.from({
            length: 7 - ((emptyDays.length + daysInMonth) % 7 || 7),
          }).map((_, index) => (
            <div key={`empty-end-${index}`} className="aspect-square"></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Calendar;
