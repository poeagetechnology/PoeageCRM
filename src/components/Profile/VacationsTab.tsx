import { Plus } from "lucide-react";
import type { VacationRequest } from "../../pages/Profile";

interface VacationsTabProps {
  requests: VacationRequest[];
  onAddRequest: () => void;
}

const VacationsTab: React.FC<VacationsTabProps> = ({
  requests,
  onAddRequest,
}) => {
  // Calculate vacation balances
  const vacationBalance = 12;
  const sickLeaveBalance = 6;
  const workRemotelyBalance = 42;

  return (
    <div className="space-y-6">
      {/* Vacation Balances */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-6 text-center hover:shadow-md transition-shadow">
          <div className="w-20 h-20 rounded-full border-4 border-border flex items-center justify-center mx-auto mb-3">
            <span className="text-4xl font-bold text-text-main">
              {vacationBalance}
            </span>
          </div>
          <p className="text-sm font-medium text-text-main">Vacation</p>
          <p className="text-xs text-text-secondary mt-1">
            12/16 days available
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 text-center hover:shadow-md transition-shadow">
          <div className="w-20 h-20 rounded-full border-4 border-border flex items-center justify-center mx-auto mb-3">
            <span className="text-4xl font-bold text-text-main">
              {sickLeaveBalance}
            </span>
          </div>
          <p className="text-sm font-medium text-text-main">Sick Leave</p>
          <p className="text-xs text-text-secondary mt-1">
            6/12 days available
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 text-center hover:shadow-md transition-shadow">
          <div className="w-20 h-20 rounded-full border-4 border-border flex items-center justify-center mx-auto mb-3">
            <span className="text-4xl font-bold text-text-main">
              {workRemotelyBalance}
            </span>
          </div>
          <p className="text-sm font-medium text-text-main">Work remotely</p>
          <p className="text-xs text-text-secondary mt-1">
            42/50 days available
          </p>
        </div>
      </div>

      {/* My Requests */}
      <div className="bg-white rounded-lg shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-text-main">My Requests</h3>
          <button
            onClick={onAddRequest}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
          >
            <Plus size={18} />
            Add Request
          </button>
        </div>

        <div className="space-y-3">
          {requests.map((request) => (
            <div
              key={request.id}
              className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-bg-main transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <span className="text-sm font-semibold text-text-main">
                    {request.type}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-8 ml-5">
                  <div>
                    <p className="text-xs text-text-secondary mb-1">Duration</p>
                    <p className="text-sm font-medium text-text-main">
                      {request.duration}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary mb-1">
                      Start Day
                    </p>
                    <p className="text-sm font-medium text-text-main">
                      {request.startDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary mb-1">End Date</p>
                    <p className="text-sm font-medium text-text-main">
                      {request.endDate}
                    </p>
                  </div>
                </div>
              </div>
              <span
                className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap ml-4 ${
                  request.status === "Pending"
                    ? "bg-gray-800 text-white"
                    : "bg-green-50 text-green-700 border border-green-200"
                }`}
              >
                {request.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VacationsTab;
