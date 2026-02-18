interface TeamMember {
  name: string;
  role: string;
  level: string;
  avatar: string;
}

const TeamTab = () => {
  const team: TeamMember[] = [
    {
      name: "Shawn Stone",
      role: "UI/UX Designer",
      level: "Middle",
      avatar: "https://i.pravatar.cc/150?u=shawn",
    },
    {
      name: "Randy Delgado",
      role: "UI/UX Designer",
      level: "Junior",
      avatar: "https://i.pravatar.cc/150?u=randy",
    },
    {
      name: "Emily Tyler",
      role: "Copywriter",
      level: "Middle",
      avatar: "https://i.pravatar.cc/150?u=emily",
    },
    {
      name: "Blake Silva",
      role: "iOS Developer",
      level: "Senior",
      avatar: "https://i.pravatar.cc/150?u=blake",
    },
    {
      name: "Oscar Holloway",
      role: "UI/UX Designer",
      level: "Middle",
      avatar: "https://i.pravatar.cc/150?u=oscar",
    },
    {
      name: "Wayne Marsh",
      role: "Copywriter",
      level: "Senior",
      avatar: "https://i.pravatar.cc/150?u=wayne",
    },
    {
      name: "Jeremy Barrett",
      role: "UI/UX Designer",
      level: "Middle",
      avatar: "https://i.pravatar.cc/150?u=jeremy",
    },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-text-main">Team</h2>
      <div className="grid grid-cols-2 gap-6">
        {team.map((member) => (
          <div
            key={member.name}
            className="bg-white rounded-lg shadow-sm p-4 text-center hover:shadow-md transition-shadow"
          >
            <img
              src={member.avatar}
              alt={member.name}
              className="w-16 h-16 rounded-full object-cover mx-auto mb-3"
            />
            <h3 className="font-semibold text-text-main text-sm">
              {member.name}
            </h3>
            <p className="text-xs text-text-secondary mb-2">{member.role}</p>
            <span className="inline-block px-2 py-1 bg-bg-main rounded text-xs text-text-secondary font-medium">
              {member.level}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamTab;
