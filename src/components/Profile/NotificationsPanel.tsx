interface Notification {
  id: string;
  avatar: string;
  user: string;
  action: string;
  task: string;
  time: string;
}

interface NotificationsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const NotificationsPanel = ({ isOpen, onClose }: NotificationsPanelProps) => {
  const notifications: Notification[] = [
    {
      id: "1",
      avatar: "https://i.pravatar.cc/150?u=emily",
      user: "Emily Tyler",
      action: "sent you a comment in",
      task: "Research task",
      time: "2h ago",
    },
    {
      id: "2",
      avatar: "https://i.pravatar.cc/150?u=blake",
      user: "Blake Silva",
      action: "assigned the issue in you",
      task: "Mind Map task",
      time: "6h ago",
    },
    {
      id: "3",
      avatar: "https://i.pravatar.cc/150?u=emily",
      user: "Emily Tyler",
      action: "sent you a comment in",
      task: "Research task",
      time: "Today 9:30 am",
    },
    {
      id: "4",
      avatar: "https://i.pravatar.cc/150?u=blake",
      user: "Blake Silva",
      action: "assigned the issue in you",
      task: "Mind Map task",
      time: "Tomorrow 1:45 pm",
    },
    {
      id: "5",
      avatar: "https://i.pravatar.cc/150?u=emily",
      user: "Emily Tyler",
      action: "sent you a comment in",
      task: "Research task",
      time: "Sep 12 | 9:05 am",
    },
    {
      id: "6",
      avatar: "https://i.pravatar.cc/150?u=blake",
      user: "Blake Silva",
      action: "assigned the issue in you",
      task: "Mind Map task",
      time: "Sep 11 | 8:15 pm",
    },
    {
      id: "7",
      avatar: "https://i.pravatar.cc/150?u=emily",
      user: "Emily Tyler",
      action: "sent you a comment in",
      task: "Research task",
      time: "Sep 12 | 9:05 am",
    },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed right-0 top-0 h-screen w-96 bg-white shadow-2xl z-50 flex flex-col border-l border-border">
      {/* Header */}
      <div className="border-b border-border p-6 flex items-center justify-between flex-shrink-0">
        <h3 className="text-lg font-bold text-text-main">Notifications</h3>
        <button
          onClick={onClose}
          className="text-text-secondary hover:text-text-main text-2xl leading-none"
        >
          ✕
        </button>
      </div>

      {/* Notifications List */}
      <div className="flex-1 overflow-y-auto">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className="px-6 py-4 border-b border-border hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <div className="flex gap-3">
              <img
                src={notification.avatar}
                alt={notification.user}
                className="w-10 h-10 rounded-full flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-text-main">
                  <span className="font-semibold">{notification.user}</span>{" "}
                  <span className="text-text-secondary">
                    {notification.action}
                  </span>
                </p>
                <p className="text-sm text-primary font-medium mt-1">
                  {notification.task}
                </p>
                <p className="text-xs text-text-secondary mt-2">
                  {notification.time}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationsPanel;
