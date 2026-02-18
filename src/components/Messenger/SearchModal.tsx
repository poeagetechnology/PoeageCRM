import { Search, Calendar, X } from "lucide-react";
import { useState } from "react";
import type { Message } from "../../pages/Messenger";

interface SearchModalProps {
  messages: Message[];
  onClose: () => void;
  onSelectMessage?: (message: Message) => void;
}

const SearchModal: React.FC<SearchModalProps> = ({
  messages,
  onClose,
  onSelectMessage,
}) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMessages = messages.filter((msg) =>
    msg.content.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="fixed inset-0 bg-black/50 flex items-start justify-center pt-20 z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl">
        {/* Search Header */}
        <div className="p-6 border-b border-border">
          <div className="relative flex items-center gap-2">
            <Search size={20} className="text-text-secondary flex-shrink-0" />
            <input
              type="text"
              placeholder="Search messages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              className="flex-1 bg-transparent outline-none text-text-main placeholder-text-secondary"
            />
            <button
              onClick={onClose}
              className="p-2 hover:bg-bg-main rounded-lg transition-colors"
            >
              <X size={20} className="text-text-secondary" />
            </button>
          </div>
        </div>

        {/* Search Results */}
        <div className="max-h-96 overflow-y-auto">
          {filteredMessages.length > 0 ? (
            <div className="divide-y divide-border">
              {filteredMessages.map((message) => (
                <button
                  key={message.id}
                  onClick={() => {
                    if (onSelectMessage) {
                      onSelectMessage(message);
                    }
                    onClose();
                  }}
                  className="w-full p-4 text-left hover:bg-bg-main transition-colors"
                >
                  <div className="flex gap-3">
                    <img
                      src={message.senderAvatar}
                      alt={message.senderName}
                      className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-text-main text-sm">
                          {message.senderName}
                        </span>
                        <div className="flex items-center gap-1 text-text-secondary text-xs">
                          <Calendar size={12} />
                          <span>{message.timestamp}</span>
                        </div>
                      </div>
                      <p className="text-sm text-text-secondary line-clamp-2">
                        {message.content}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-text-secondary">
              <p>No messages found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
