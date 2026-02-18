import { Download, MoreVertical, Copy, Share2, Trash2 } from "lucide-react";
import { useState } from "react";
import type { Message } from "../../pages/Messenger";

interface MessageListProps {
  messages: Message[];
}

const MessageList: React.FC<MessageListProps> = ({ messages }) => {
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(
    null,
  );
  const [messageReactions, setMessageReactions] = useState<
    Record<string, string[]>
  >({});

  const handleReaction = (messageId: string, emoji: string) => {
    setMessageReactions((prev) => {
      const reactions = prev[messageId] || [];
      const newReactions = reactions.includes(emoji)
        ? reactions.filter((r) => r !== emoji)
        : [...reactions, emoji];

      return {
        ...prev,
        [messageId]: newReactions,
      };
    });
  };

  const handleCopyMessage = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-4">
      <div className="text-center text-text-secondary text-sm py-4">
        <p>Friday, September 8</p>
      </div>

      {messages.map((message) => {
        const isOwn = message.senderId === "you";
        const reactions = messageReactions[message.id] || [];

        return (
          <div
            key={message.id}
            onMouseEnter={() => setSelectedMessageId(message.id)}
            onMouseLeave={() => setSelectedMessageId(null)}
            className={`flex gap-3 group ${isOwn ? "flex-row-reverse" : "flex-row"}`}
          >
            <img
              src={message.senderAvatar}
              alt={message.senderName}
              className="w-8 h-8 rounded-full object-cover flex-shrink-0"
            />

            <div
              className={`flex flex-col gap-1 max-w-sm ${isOwn ? "items-end" : "items-start"}`}
            >
              {/* Sender name - only show for group conversations or different senders */}
              {message.senderId !== "you" && (
                <span className="text-xs font-semibold text-text-main px-3 pt-2">
                  {message.senderName}
                </span>
              )}

              {/* Message content */}
              {message.isFile ? (
                <div
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg ${
                    isOwn
                      ? "bg-primary text-white"
                      : "bg-bg-main text-text-main"
                  }`}
                >
                  <div className="flex-1">
                    <p className="font-medium text-sm">{message.fileName}</p>
                    <p
                      className={`text-xs ${isOwn ? "text-white/70" : "text-text-secondary"}`}
                    >
                      {message.fileSize}
                    </p>
                  </div>
                  <Download
                    size={16}
                    className={`flex-shrink-0 cursor-pointer ${isOwn ? "text-white" : "text-primary"}`}
                  />
                </div>
              ) : (
                <div
                  className={`px-4 py-3 rounded-lg whitespace-pre-wrap break-words ${
                    isOwn
                      ? "bg-primary text-white"
                      : "bg-bg-main text-text-main"
                  }`}
                >
                  {message.content}
                </div>
              )}

              {/* Reactions */}
              {reactions.length > 0 && (
                <div className="flex gap-1 mt-1 px-2">
                  {reactions.map((emoji, index) => (
                    <button
                      key={index}
                      onClick={() => handleReaction(message.id, emoji)}
                      className="px-2 py-1 bg-bg-main rounded-full text-sm hover:bg-border transition-colors"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}

              {/* Timestamp and action button */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-text-secondary mt-1">
                  {message.timestamp}
                </span>

                {/* Message actions menu */}
                {selectedMessageId === message.id && (
                  <div className="flex items-center gap-1 bg-white border border-border rounded-lg shadow-sm p-1">
                    <button
                      onClick={() =>
                        handleReaction(
                          message.id,
                          reactions.length > 0 ? reactions[0] : "👍",
                        )
                      }
                      className="p-1 hover:bg-bg-main rounded text-sm"
                      title="React"
                    >
                      😊
                    </button>
                    {!message.isFile && (
                      <button
                        onClick={() => handleCopyMessage(message.content)}
                        className="p-1 hover:bg-bg-main rounded transition-colors"
                        title="Copy"
                      >
                        <Copy size={14} className="text-text-secondary" />
                      </button>
                    )}
                    <button
                      className="p-1 hover:bg-bg-main rounded transition-colors"
                      title="Share"
                    >
                      <Share2 size={14} className="text-text-secondary" />
                    </button>
                    {isOwn && (
                      <button
                        className="p-1 hover:bg-bg-main rounded transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={14} className="text-text-secondary" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Fallback action button (old UI) */}
            {selectedMessageId === message.id && (
              <div className="flex items-start gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1 hover:bg-bg-main rounded-lg transition-colors">
                  <MoreVertical size={14} className="text-text-secondary" />
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default MessageList;
