import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface InviteTeamMembersProps {
  onNext: (data: { teamMembers: string[] }) => void;
}

const InviteTeamMembers: React.FC<InviteTeamMembersProps> = ({ onNext }) => {
  const [teamMembers, setTeamMembers] = useState([""]);

  const handleAddMember = () => {
    setTeamMembers([...teamMembers, ""]);
  };

  const handleRemoveMember = (index: number) => {
    if (teamMembers.length > 1) {
      setTeamMembers(teamMembers.filter((_, i) => i !== index));
    }
  };

  const handleMemberChange = (index: number, value: string) => {
    const newMembers = [...teamMembers];
    newMembers[index] = value;
    setTeamMembers(newMembers);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validEmails = teamMembers.filter((email) => email.trim() !== "");
    onNext({ teamMembers: validEmails });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text-main mb-2">
          Invite Team Members
        </h1>
        <p className="text-text-secondary">
          Add team members to collaborate with your team
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Team Members List */}
        {teamMembers.map((email, index) => (
          <div key={index} className="flex gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => handleMemberChange(index, e.target.value)}
              placeholder="memberemail@gmail.com"
              className="flex-1 px-4 py-3 border border-border rounded-lg text-text-main placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            />
            {teamMembers.length > 1 && (
              <button
                type="button"
                onClick={() => handleRemoveMember(index)}
                className="px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 size={20} />
              </button>
            )}
          </div>
        ))}

        {/* Add More Button */}
        <button
          type="button"
          onClick={handleAddMember}
          className="flex items-center gap-2 text-primary hover:text-primary/80 font-medium mt-4"
        >
          <Plus size={20} />
          Add another member
        </button>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full mt-8 px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-semibold"
        >
          Continue
        </button>
      </form>
    </div>
  );
};

export default InviteTeamMembers;
