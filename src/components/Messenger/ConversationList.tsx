import { Search, MessageCircle } from "lucide-react";
import { useState } from "react";
import type { Conversation } from "../../pages/Messenger";

interface ConversationListProps {
  conversations: Conversation[];
  selectedId?: string;
  onSelectConversation: (conversation: Conversation) => void;
}

const ConversationList: React.FC<ConversationListProps> = ({
  conversations,
  selectedId,
  onSelectConversation,
}) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredConversations = conversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="w-65 bg-white border-r border-border flex flex-col h-full">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <h1 className="text-2xl font-bold text-text-main mb-6">Messenger</h1>

        {/* Search */}
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
          />
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-bg-main border border-border rounded-lg focus:outline-none focus:border-primary text-text-main placeholder-text-secondary text-sm"
          />
        </div>
      </div>

      {/* Conversations */}
      <div className="flex-1 overflow-y-auto">
        <div>
          <div className="px-3 py-2">
            <h2 className="text-sm font-semibold text-text-main px-3 py-2">
              Conversations
            </h2>
          </div>

          {filteredConversations.map((conversation) => (
            <button
              key={conversation.id}
              onClick={() => onSelectConversation(conversation)}
              className={`w-full px-3 py-3 flex gap-3 hover:bg-bg-main transition-colors ${
                selectedId === conversation.id ? "bg-bg-main" : ""
              }`}
            >
              <div className="relative flex-shrink-0">
                <img
                  src={conversation.avatar}
                  alt={conversation.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                {conversation.isGroup && (
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                    <MessageCircle size={12} className="text-white" />
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0 text-left">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-medium text-text-main truncate">
                    {conversation.name}
                  </span>
                  <span className="text-xs text-text-secondary flex-shrink-0">
                    {conversation.timestamp}
                  </span>
                </div>
                <p className="text-sm text-text-secondary truncate">
                  {conversation.lastMessage}
                </p>
                {conversation.role && (
                  <p className="text-xs text-text-secondary mt-1">
                    {conversation.role}
                  </p>
                )}
              </div>

              {conversation.unreadCount && (
                <div className="flex-shrink-0 flex items-center">
                  <div className="bg-red-500 text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center">
                    {conversation.unreadCount}
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ConversationList;
