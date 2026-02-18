import React, { useState } from "react";

interface AboutCompanyProps {
  onNext: (data: {
    companyName: string;
    businessDirection: string;
    teamSize: string;
  }) => void;
}

const AboutCompany: React.FC<AboutCompanyProps> = ({ onNext }) => {
  const [companyName, setCompanyName] = useState("");
  const [businessDirection, setBusinessDirection] = useState("");
  const [teamSize, setTeamSize] = useState("");

  const teamSizeOptions = [
    "Only me",
    "2 - 5",
    "6 - 10",
    "11 - 20",
    "21 - 40",
    "51 - 100",
    "101 - 500",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (companyName && businessDirection && teamSize) {
      onNext({ companyName, businessDirection, teamSize });
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text-main mb-2">
          Tell about your company
        </h1>
        <p className="text-text-secondary">
          Share some information about your organization
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Company Name */}
        <div>
          <label className="block text-sm font-medium text-text-main mb-2">
            Your Company's Name
          </label>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Company's Name"
            className="w-full px-4 py-3 border border-border rounded-lg text-text-main placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>

        {/* Business Direction */}
        <div>
          <label className="block text-sm font-medium text-text-main mb-2">
            Business Direction
          </label>
          <select
            value={businessDirection}
            onChange={(e) => setBusinessDirection(e.target.value)}
            className="w-full px-4 py-3 border border-border rounded-lg bg-white text-text-main focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          >
            <option value="">Select a direction</option>
            <option value="IT and programming">IT and programming</option>
            <option value="Design">Design</option>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
            <option value="Finance">Finance</option>
            <option value="Human Resources">Human Resources</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Team Size */}
        <div>
          <label className="block text-sm font-medium text-text-main mb-4">
            How many people in your team?
          </label>
          <div className="grid grid-cols-2 gap-3">
            {teamSizeOptions.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setTeamSize(size)}
                className={`px-4 py-3 rounded-lg border-2 transition-all font-medium ${
                  teamSize === size
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-text-main border-border hover:border-primary/30"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!companyName || !businessDirection || !teamSize}
          className="w-full mt-8 px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-semibold"
        >
          Continue
        </button>
      </form>
    </div>
  );
};

export default AboutCompany;
