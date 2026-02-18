import { Calendar as CalendarIcon, ChevronRight, TrendingUp, FileText, Clock, Users as UsersIcon } from 'lucide-react';

const Dashboard = () => {
  const team = [
    { name: 'Shawn Stone', role: 'UI/UX Designer', status: 'Middle', avatar: 'https://i.pravatar.cc/150?u=shawn' },
    { name: 'Randy Delgado', role: 'UI/UX Designer', status: 'Junior', avatar: 'https://i.pravatar.cc/150?u=randy' },
    { name: 'Emily Tyler', role: 'Copywriter', status: 'Middle', avatar: 'https://i.pravatar.cc/150?u=emily' },
    { name: 'Louis Castro', role: 'Copywriter', status: 'Senior', avatar: 'https://i.pravatar.cc/150?u=louis' },
    { name: 'Blake Shea', role: 'iOS Developer', status: 'Middle', avatar: 'https://i.pravatar.cc/150?u=blake' },
    { name: 'Joel Phillips', role: 'UI/UX Designer', status: 'Middle', avatar: 'https://i.pravatar.cc/150?u=joel' },
    { name: 'Wayne Marsh', role: 'Copywriter', status: 'Senior', avatar: 'https://i.pravatar.cc/150?u=wayne' },
    { name: 'Oscar Holloway', role: 'UI/UX Designer', status: 'Senior', avatar: 'https://i.pravatar.cc/150?u=oscar' },
  ];

  const projects = [
    { 
      id: 'PN0001265', 
      name: 'Medical App (iOS native)', 
      date: 'Sep 12, 2020', 
      tasks: 34, 
      activeTasks: 13, 
      priority: 'Medium',
      color: 'bg-blue-50',
      iconColor: 'text-blue-500',
      trend: <TrendingUp size={14} className="text-yellow-500" />
    },
    { 
      id: 'PN0001221', 
      name: 'Food Delivery Service', 
      date: 'Sep 10, 2020', 
      tasks: 50, 
      activeTasks: 24, 
      priority: 'Medium',
      color: 'bg-yellow-50',
      iconColor: 'text-yellow-600',
      trend: <TrendingUp size={14} className="text-yellow-500" />
    },
    { 
      id: 'PN0001230', 
      name: 'Food Delivery Service', 
      date: 'May 23, 2020', 
      tasks: 23, 
      activeTasks: 20, 
      priority: 'Low',
      color: 'bg-green-50',
      iconColor: 'text-green-500',
      trend: <TrendingUp size={14} className="text-green-500" />
    }
  ];

  const events = [
    { 
      id: 1,
      title: 'Presentation of the new department', 
      time: 'Today | 5:00 PM',
      attendees: 24,
      color: 'bg-yellow-50',
      iconColor: 'text-yellow-500',
      icon: '📄',
      borderColor: 'border-yellow-200'
    },
    { 
      id: 2,
      title: "Anna's Birthday", 
      time: 'Today | 6:00 PM',
      attendees: 15,
      color: 'bg-green-50',
      iconColor: 'text-green-500',
      icon: '🎂',
      borderColor: 'border-green-200'
    },
    { 
      id: 3,
      title: 'Meeting with Development Team', 
      time: 'Tomorrow | 10:30 PM',
      attendees: 8,
      color: 'bg-orange-50',
      iconColor: 'text-orange-500',
      icon: '💼',
      borderColor: 'border-orange-200'
    },
    { 
      id: 4,
      title: "Ray's Birthday", 
      time: 'Tomorrow | 2:00 PM',
      attendees: 32,
      color: 'bg-purple-50',
      iconColor: 'text-purple-500',
      icon: '🎂',
      borderColor: 'border-purple-200'
    },
    { 
      id: 5,
      title: 'Meeting with CEO', 
      time: 'Sep 12 | 12:00 PM',
      attendees: 5,
      color: 'bg-blue-50',
      iconColor: 'text-blue-500',
      icon: '👔',
      borderColor: 'border-blue-200'
    },
    { 
      id: 6,
      title: 'Movie night (Team!)', 
      time: 'Sep 14 | 8:30 PM',
      attendees: 45,
      color: 'bg-pink-50',
      iconColor: 'text-pink-500',
      icon: '🎬',
      borderColor: 'border-pink-200'
    },
    { 
      id: 7,
      title: "Luana's Birthday", 
      time: 'Sep 29 | 1:30 PM',
      attendees: 18,
      color: 'bg-purple-50',
      iconColor: 'text-purple-500',
      icon: '🎂',
      borderColor: 'border-purple-200'
    },
    { 
      id: 8,
      title: 'Meeting with CTO', 
      time: 'Sep 30 | 11:00',
      attendees: 6,
      color: 'bg-blue-50',
      iconColor: 'text-blue-500',
      icon: '💻',
      borderColor: 'border-blue-200'
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Welcome Section */}
      <div className="flex justify-between items-center mt-2">
        <div>
          <p className="text-[#a3aed0] text-sm mb-1">Welcome back, Evan!</p>
          <h1 className="text-[28px] font-bold text-text-main">Dashboard</h1>
        </div>
        <div className="bg-white px-4 py-2.5 rounded-lg flex items-center gap-2.5 text-text-main font-medium text-sm border border-[#e9ecef]">
          <CalendarIcon size={18} className="text-primary" />
          <span>Nov 16, 2020 - Dec 16, 2020</span>
        </div>
      </div>

      {/* Workload Section */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Workload</h2>
          <a href="#" className="flex items-center gap-1 text-primary text-sm font-semibold hover:underline">
            View all <ChevronRight size={14} />
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {team.map((member, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl flex flex-col items-center text-center border border-[#e9ecef] hover:shadow-md transition-all duration-300">
              <img src={member.avatar} alt={member.name} className="w-14 h-14 rounded-full mb-3" />
              <h3 className="text-[14px] font-bold mb-0.5">{member.name}</h3>
              <p className="text-[13px] text-[#a3aed0] mb-2.5">{member.role}</p>
              <span className="px-3 py-1 rounded-md text-[11px] font-semibold bg-[#f4f7fe] text-[#a3aed0]">
                {member.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Nearest Events Section */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Nearest Events</h2>
          <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:shadow-lg hover:translate-y-[-1px] transition-all flex items-center gap-1.5">
            <span className="text-base">+</span>
            Add Event
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto pr-2">
          {events.map((event) => (
            <div 
              key={event.id} 
              className={`bg-white p-4 rounded-2xl border ${event.borderColor} hover:shadow-md transition-all cursor-pointer group`}
            >
              <div className="flex items-start gap-3.5">
                {/* Icon */}
                <div className={`w-11 h-11 rounded-xl ${event.color} flex items-center justify-center text-xl flex-shrink-0`}>
                  {event.icon}
                </div>
                
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-[14px] font-bold text-text-main mb-2 group-hover:text-primary transition-colors line-clamp-1">
                    {event.title}
                  </h3>
                  
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-[12px] text-[#a3aed0]">
                      <Clock size={13} />
                      <span>{event.time}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-[12px] text-[#a3aed0]">
                      <UsersIcon size={13} />
                      <span>{event.attendees}</span>
                    </div>
                  </div>
                </div>

                {/* Action Icon */}
                <div className="flex items-center">
                  <button className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center text-[#a3aed0] hover:text-primary transition-colors">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="8" cy="3" r="1.5" fill="currentColor"/>
                      <circle cx="8" cy="8" r="1.5" fill="currentColor"/>
                      <circle cx="8" cy="13" r="1.5" fill="currentColor"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Projects</h2>
          <a href="#" className="flex items-center gap-1 text-primary text-sm font-semibold hover:underline">
            View all <ChevronRight size={14} />
          </a>
        </div>
        <div className="flex flex-col gap-3.5">
          {projects.map((project, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl grid grid-cols-1 md:grid-cols-[50px_1fr_auto] items-center gap-5 border border-[#e9ecef] hover:shadow-md transition-all">
              <div className={`w-[50px] h-[50px] rounded-xl flex items-center justify-center ${project.color}`}>
                <div className={`w-5 h-5 rounded-md border-2 border-current opacity-60 ${project.iconColor}`} />
              </div>
              <div>
                <p className="text-[11px] text-[#a3aed0] uppercase tracking-wide font-bold mb-0.5">{project.id}</p>
                <h4 className="text-[14px] font-bold leading-tight mb-1.5">{project.name}</h4>
                <div className="flex items-center gap-3">
                   <div className="flex items-center gap-1 text-[11px] text-[#a3aed0]">
                    <CalendarIcon size={12} />
                    <span>Created {project.date}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-[#a3aed0]">
                    {project.trend}
                    <span>{project.priority}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex flex-col">
                  <span className="text-[11px] text-[#a3aed0] uppercase tracking-tight font-bold mb-0.5">All tasks</span>
                  <span className="text-sm font-bold">{project.tasks}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-[#a3aed0] uppercase tracking-tight font-bold mb-0.5">Active</span>
                  <span className="text-sm font-bold">{project.activeTasks}</span>
                </div>
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(n => (
                    <div key={n} className="w-7 h-7 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/150?u=${project.id}${n}`} alt="" />
                    </div>
                  ))}
                  <div className="w-7 h-7 rounded-full border-2 border-white bg-primary/10 text-primary text-[10px] font-bold flex items-center justify-center">
                    +2
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Activity Stream */}
      <section className="bg-white p-5 rounded-2xl border border-[#e9ecef]">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-base font-bold">Activity Stream</h2>
        </div>
        <div className="space-y-5">
          <div className="flex gap-3">
            <img src="https://i.pravatar.cc/150?u=oscar" alt="" className="w-9 h-9 rounded-full flex-shrink-0" />
            <div>
              <p className="text-[13px] leading-relaxed">
                <span className="font-bold">Oscar Holloway</span>
                <span className="text-[#a3aed0]"> updated the status of </span>
                <span className="font-semibold text-primary">Mind Map</span>
                <span className="text-[#a3aed0]"> task to </span>
                <span className="font-bold">In Progress</span>
              </p>
              <p className="text-[11px] text-[#a3aed0] mt-1 font-medium">12:30 PM</p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 flex-shrink-0">
              <FileText size={18} />
            </div>
            <div>
              <p className="text-[13px] leading-relaxed">
                <span className="text-[#a3aed0]">Attached </span>
                <span className="font-bold">dashboard_v2.fig</span>
                <span className="text-[#a3aed0]"> to the task</span>
              </p>
              <p className="text-[11px] text-[#a3aed0] mt-1 font-medium">Yesterday</p>
            </div>
          </div>
        </div>
        <button className="w-full mt-5 py-2 text-primary text-sm font-semibold hover:bg-primary/5 rounded-lg transition-colors">
          View more
        </button>
      </section>
    </div>
  );
};

export default Dashboard;
