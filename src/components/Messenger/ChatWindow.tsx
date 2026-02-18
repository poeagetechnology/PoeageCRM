import { Search, MoreVertical, Settings, ChevronDown } from "lucide-react";
import { useState } from "react";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import SearchModal from "./SearchModal";
import type { Conversation, Message } from "../../pages/Messenger";

interface ChatWindowProps {
  conversation: Conversation;
  messages: Message[];
  onSendMessage: (
    content: string,
    file?: { name: string; size: string },
  ) => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({
  conversation,
  messages,
  onSendMessage,
}) => {
  const [showDetails, setShowDetails] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    info: true,
    members: true,
    media: false,
    files: false,
    links: false,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  // Extract files and media from messages
  const filesAndMedia = messages.filter((m) => m.isFile);
  const groupMembers = [
    {
      name: "Evan Yates (you)",
      avatar: "https://i.pravatar.cc/150?u=evan",
    },
    { name: "Blake Silva", avatar: "https://i.pravatar.cc/150?u=blake" },
    {
      name: "Olive Dixon",
      avatar: "https://i.pravatar.cc/150?u=olivedixon",
    },
    { name: "Ellen Wong", avatar: "https://i.pravatar.cc/150?u=ellen" },
    { name: "Lily Bradley", avatar: "https://i.pravatar.cc/150?u=lily" },
    { name: "Gerald Ingram", avatar: "https://i.pravatar.cc/150?u=gerald" },
  ];

  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* Header */}
      <div className="h-16 border-b border-border px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src={conversation.avatar}
              alt={conversation.name}
              className="w-10 h-10 rounded-full object-cover"
            />
          </div>
          <div>
            <h2 className="font-semibold text-text-main">
              {conversation.name}
            </h2>
            {conversation.isGroup && (
              <p className="text-xs text-text-secondary">
                {conversation.members} members
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowSearch(true)}
            className="p-2 hover:bg-bg-main rounded-lg transition-colors"
            title="Search messages"
          >
            <Search size={20} className="text-text-secondary" />
          </button>
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="p-2 hover:bg-bg-main rounded-lg transition-colors"
            title="Show details"
          >
            <Settings size={20} className="text-text-secondary" />
          </button>
          <button className="p-2 hover:bg-bg-main rounded-lg transition-colors">
            <MoreVertical size={20} className="text-text-secondary" />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <MessageList messages={messages} />

        {/* Message Input */}
        <div className="border-t border-border p-4">
          <MessageInput onSendMessage={onSendMessage} />
        </div>
      </div>

      {/* Conversation Details Sidebar */}
      {showDetails && (
        <div className="w-80 border-l border-border bg-bg-main overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex flex-col items-center gap-3">
              <img
                src={conversation.avatar}
                alt={conversation.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="text-center">
                <h3 className="text-lg font-semibold text-text-main">
                  {conversation.name}
                </h3>
                {conversation.isGroup && (
                  <p className="text-sm text-text-secondary">
                    {conversation.members} members
                  </p>
                )}
              </div>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-white rounded-lg transition-colors">
                  <Search size={18} className="text-text-secondary" />
                </button>
                <button className="p-2 hover:bg-white rounded-lg transition-colors">
                  <MoreVertical size={18} className="text-text-secondary" />
                </button>
              </div>
            </div>

            {/* Info Section */}
            <div className="space-y-3">
              <button
                onClick={() => toggleSection("info")}
                className="w-full flex items-center justify-between p-3 hover:bg-white rounded-lg transition-colors"
              >
                <span className="text-sm font-semibold text-text-main">
                  Info
                </span>
                <ChevronDown
                  size={16}
                  className={`text-text-secondary transition-transform ${expandedSections.info ? "rotate-180" : ""}`}
                />
              </button>
              {expandedSections.info && (
                <div className="px-3 space-y-2 text-sm">
                  <div>
                    <p className="text-text-secondary text-xs">Type</p>
                    <p className="text-text-main">
                      {conversation.isGroup ? "Group Chat" : "Direct Message"}
                    </p>
                  </div>
                  {conversation.isGroup && (
                    <div>
                      <p className="text-text-secondary text-xs">Members</p>
                      <p className="text-text-main">{conversation.members}</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Members Section */}
            {conversation.isGroup && (
              <div className="space-y-3">
                <button
                  onClick={() => toggleSection("members")}
                  className="w-full flex items-center justify-between p-3 hover:bg-white rounded-lg transition-colors"
                >
                  <span className="text-sm font-semibold text-text-main">
                    Members
                  </span>
                  <ChevronDown
                    size={16}
                    className={`text-text-secondary transition-transform ${expandedSections.members ? "rotate-180" : ""}`}
                  />
                </button>
                {expandedSections.members && (
                  <div className="px-3 space-y-2">
                    {groupMembers.map((member) => (
                      <div
                        key={member.name}
                        className="flex items-center gap-2 p-2 rounded hover:bg-white transition-colors"
                      >
                        <img
                          src={member.avatar}
                          alt={member.name}
                          className="w-6 h-6 rounded-full object-cover"
                        />
                        <span className="text-sm text-text-main">
                          {member.name}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Media Section */}
            <div className="space-y-3">
              <button
                onClick={() => toggleSection("media")}
                className="w-full flex items-center justify-between p-3 hover:bg-white rounded-lg transition-colors"
              >
                <span className="text-sm font-semibold text-text-main">
                  Media
                </span>
                <ChevronDown
                  size={16}
                  className={`text-text-secondary transition-transform ${expandedSections.media ? "rotate-180" : ""}`}
                />
              </button>
              {expandedSections.media && (
                <div className="px-3">
                  {filesAndMedia.length > 0 ? (
                    <div className="space-y-2">
                      {filesAndMedia.map((file) => (
                        <div
                          key={file.id}
                          className="p-2 bg-white rounded text-sm text-text-secondary hover:bg-gray-50 transition-colors"
                        >
                          {file.fileName}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-text-secondary">No media</p>
                  )}
                </div>
              )}
            </div>

            {/* Files Section */}
            <div className="space-y-3">
              <button
                onClick={() => toggleSection("files")}
                className="w-full flex items-center justify-between p-3 hover:bg-white rounded-lg transition-colors"
              >
                <span className="text-sm font-semibold text-text-main">
                  Files
                </span>
                <ChevronDown
                  size={16}
                  className={`text-text-secondary transition-transform ${expandedSections.files ? "rotate-180" : ""}`}
                />
              </button>
              {expandedSections.files && (
                <div className="px-3">
                  {filesAndMedia.length > 0 ? (
                    <div className="space-y-2">
                      {filesAndMedia.map((file) => (
                        <div
                          key={file.id}
                          className="p-2 bg-white rounded text-xs"
                        >
                          <p className="font-medium text-text-main">
                            {file.fileName}
                          </p>
                          <p className="text-text-secondary">{file.fileSize}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-text-secondary">No files</p>
                  )}
                </div>
              )}
            </div>

            {/* Links Section */}
            <div className="space-y-3">
              <button
                onClick={() => toggleSection("links")}
                className="w-full flex items-center justify-between p-3 hover:bg-white rounded-lg transition-colors"
              >
                <span className="text-sm font-semibold text-text-main">
                  Links
                </span>
                <ChevronDown
                  size={16}
                  className={`text-text-secondary transition-transform ${expandedSections.links ? "rotate-180" : ""}`}
                />
              </button>
              {expandedSections.links && (
                <div className="px-3">
                  <p className="text-sm text-text-secondary">No links shared</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Search Modal */}
      {showSearch && (
        <SearchModal messages={messages} onClose={() => setShowSearch(false)} />
      )}
    </div>
  );
};

export default ChatWindow;
