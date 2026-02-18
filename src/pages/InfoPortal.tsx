const InfoPortal = () => {
  const projects = [
    {
      id: 1,
      name: "Medical App",
      pages: 5,
      icon: "📁",
    },
    {
      id: 2,
      name: "Fortune website",
      pages: 8,
      icon: "📁",
    },
    {
      id: 3,
      name: "Planner App",
      pages: 2,
      icon: "📁",
    },
    {
      id: 4,
      name: "Time tracker - personal...",
      pages: 5,
      icon: "📁",
    },
  ];

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-text-main mb-4">
            Info Portal
          </h1>
        </div>

        {/* Hero Section */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <div className="flex items-center gap-8">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-text-main mb-3">
                Your project data warehouse
              </h2>
              <p className="text-text-secondary text-sm leading-relaxed">
                Add project data, create thematic pages, edit data, share
                information with team members
              </p>
            </div>
            <div className="flex-1">
              <div className="relative w-full h-64 bg-gradient-to-br from-gray-100 to-gray-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">📊</div>
                  <p className="text-text-secondary text-sm">
                    Project Management Hub
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div>
          <h3 className="text-lg font-semibold text-text-main mb-6">
            All Projects
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer group"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-gray-100 rounded-lg mb-4 group-hover:bg-primary/10 transition-colors">
                  <span className="text-3xl">{project.icon}</span>
                </div>
                <h4 className="font-semibold text-text-main mb-2 group-hover:text-primary transition-colors">
                  {project.name}
                </h4>
                <p className="text-sm text-text-secondary">
                  {project.pages} page{project.pages !== 1 ? "s" : ""}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-12 grid grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h4 className="text-sm font-semibold text-text-secondary mb-2">
              Total Projects
            </h4>
            <p className="text-4xl font-bold text-primary">20</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h4 className="text-sm font-semibold text-text-secondary mb-2">
              Total Pages
            </h4>
            <p className="text-4xl font-bold text-primary">156</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoPortal;
