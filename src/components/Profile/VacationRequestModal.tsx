import { useState } from "react";
import { X, Smile } from "lucide-react";
import type { VacationRequest } from "../../pages/Profile";

interface VacationRequestModalProps {
  onClose: () => void;
  onSubmit: (request: Omit<VacationRequest, "id">) => void;
}

const VacationRequestModal = ({
  onClose,
  onSubmit,
}: VacationRequestModalProps) => {
  const [requestType, setRequestType] = useState<
    "Vacation" | "Sick Leave" | "Work remotely"
  >("Vacation");
  const [startDate, setStartDate] = useState(16);
  const [endDate, setEndDate] = useState(16);
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("13:00");
  const [unit] = useState<"days" | "hours">("days");
  const [comment, setComment] = useState("");

  const handleSubmit = () => {
    const duration =
      unit === "days"
        ? `${Math.abs(endDate - startDate) + 1} days`
        : "Multiple hours";

    onSubmit({
      type: requestType,
      duration,
      startDate: "Sep 13, 2020",
      endDate: "Sep 16, 2020",
      status: "Pending",
    });
  };

  const calculateHours = () => {
    const [startHour, startMin] = startTime.split(":").map(Number);
    const [endHour, endMin] = endTime.split(":").map(Number);
    const startTotalMins = startHour * 60 + startMin;
    const endTotalMins = endHour * 60 + endMin;
    const diff = Math.max(0, endTotalMins - startTotalMins);
    const hours = Math.floor(diff / 60);
    const mins = diff % 60;
    return `${hours}h ${mins}m`;
  };

  // Calendar days
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const selectedDays = new Set();
  for (
    let i = Math.min(startDate, endDate);
    i <= Math.max(startDate, endDate);
    i++
  ) {
    selectedDays.add(i);
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-lg w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border sticky top-0 bg-white">
          <h2 className="text-xl font-bold text-text-main">Add Request</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} className="text-text-secondary" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Request Type */}
          <div>
            <label className="text-sm font-semibold text-text-main block mb-3">
              Request Type
            </label>
            <div className="space-y-2">
              {["Vacation", "Sick Leave", "Work remotely"].map((type) => (
                <label
                  key={type}
                  className="flex items-center gap-3 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="requestType"
                    value={type}
                    checked={requestType === type}
                    onChange={(e) =>
                      setRequestType(e.target.value as typeof requestType)
                    }
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-text-main">{type}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Unit Selection (Days/Hours) */}
          <div>
            <label className="text-sm font-semibold text-text-main block mb-3">
              {unit === "days" ? "Days" : "Hours"}
            </label>
          </div>

          {/* Calendar */}
          <div>
            <h3 className="text-sm font-semibold text-text-main mb-3">
              September, 2020
            </h3>
            <div className="grid grid-cols-7 gap-2">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                <div
                  key={day}
                  className="text-center text-xs font-medium text-text-secondary py-2"
                >
                  {day}
                </div>
              ))}
              {days.map((day) => (
                <button
                  key={day}
                  onClick={() => {
                    if (Math.abs(startDate - day) < Math.abs(endDate - day)) {
                      setStartDate(day);
                    } else {
                      setEndDate(day);
                    }
                  }}
                  className={`w-10 h-10 flex items-center justify-center rounded-lg text-sm font-medium transition-all ${
                    day === startDate || day === endDate
                      ? "bg-primary text-white rounded-full"
                      : selectedDays.has(day)
                        ? "bg-primary/20 text-primary"
                        : "text-text-main hover:bg-gray-100"
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          {/* Time Selection */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-text-secondary uppercase block mb-2">
                From
              </label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-text-secondary uppercase block mb-2">
                To
              </label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Time Summary */}
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm font-semibold text-text-main">
              Time for {requestType}
            </p>
            <p className="text-2xl font-bold text-text-secondary mt-2">
              {calculateHours()}
            </p>
          </div>

          {/* Comment */}
          <div>
            <textarea
              placeholder="Add your comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full px-4 py-3 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              rows={3}
            />
          </div>

          {/* Emoji Picker Icon */}
          <div className="flex justify-center">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Smile size={20} className="text-text-secondary" />
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-border rounded-lg text-sm font-medium text-text-main hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VacationRequestModal;
