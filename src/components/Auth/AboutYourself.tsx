import React, { useState } from "react";

interface AboutYourselfProps {
  onNext: (data: {
    serviceUse: string;
    description: string;
    question: string;
  }) => void;
}

const AboutYourself: React.FC<AboutYourselfProps> = ({ onNext }) => {
  const [serviceUse, setServiceUse] = useState("");
  const [description, setDescription] = useState("");
  const [question, setQuestion] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (serviceUse && description && question) {
      onNext({ serviceUse, description, question });
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text-main mb-2">
          Tell about yourself
        </h1>
        <p className="text-text-secondary">
          Help us understand your needs better
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Why will you use the service */}
        <div>
          <label className="block text-sm font-medium text-text-main mb-2">
            Why will you use the service?
          </label>
          <select
            value={serviceUse}
            onChange={(e) => setServiceUse(e.target.value)}
            className="w-full px-4 py-3 border border-border rounded-lg bg-white text-text-main focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          >
            <option value="">Select an option</option>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Education">Education</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* What describes you best */}
        <div>
          <label className="block text-sm font-medium text-text-main mb-2">
            What describes you best?
          </label>
          <select
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-3 border border-border rounded-lg bg-white text-text-main focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          >
            <option value="">Select an option</option>
            <option value="Business Owner">Business Owner</option>
            <option value="Manager">Manager</option>
            <option value="Employee">Employee</option>
            <option value="Freelancer">Freelancer</option>
            <option value="Student">Student</option>
          </select>
        </div>

        {/* Radio Question */}
        <div>
          <label className="block text-sm font-medium text-text-main mb-4">
            Do you manage a team?
          </label>
          <div className="flex items-center gap-8">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="team-question"
                value="Yes"
                checked={question === "Yes"}
                onChange={(e) => setQuestion(e.target.value)}
                className="w-5 h-5 border-2 border-text-secondary rounded-full cursor-pointer"
              />
              <span className="text-text-main font-medium">Yes</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="team-question"
                value="No"
                checked={question === "No"}
                onChange={(e) => setQuestion(e.target.value)}
                className="w-5 h-5 border-2 border-text-secondary rounded-full cursor-pointer"
              />
              <span className="text-text-main font-medium">No</span>
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!serviceUse || !description || !question}
          className="w-full mt-8 px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-semibold"
        >
          Continue
        </button>
      </form>
    </div>
  );
};

export default AboutYourself;
