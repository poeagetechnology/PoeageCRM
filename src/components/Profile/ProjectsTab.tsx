import ProjectCard from "./ProjectCard";

const ProjectsTab = () => {
  const projects = [
    {
      id: "PN0001265",
      name: "Medical App (iOS native)",
      date: "Sep 12, 2020",
      tasks: 34,
      activeTasks: 13,
      assignees: [
        "https://i.pravatar.cc/150?u=blake",
        "https://i.pravatar.cc/150?u=emily",
        "https://i.pravatar.cc/150?u=randy",
      ],
    },
    {
      id: "PN0001221",
      name: "Food Delivery Service",
      date: "Sep 10, 2020",
      tasks: 50,
      activeTasks: 24,
      assignees: [
        "https://i.pravatar.cc/150?u=luis",
        "https://i.pravatar.cc/150?u=blake",
      ],
    },
    {
      id: "PN0001230",
      name: "Internal Project",
      date: "May 28, 2020",
      tasks: 23,
      activeTasks: 20,
      assignees: [
        "https://i.pravatar.cc/150?u=joel",
        "https://i.pravatar.cc/150?u=wayne",
      ],
    },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-text-main">Projects</h2>
      <div className="grid grid-cols-1 gap-4">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </div>
  );
};

export default ProjectsTab;
