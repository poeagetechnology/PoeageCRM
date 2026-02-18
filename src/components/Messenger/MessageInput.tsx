import { useState, useRef } from "react";
import { Paperclip, Smile, Send, X } from "lucide-react";
import EmojiPicker from "./EmojiPicker";

interface MessageInputProps {
  onSendMessage: (
    content: string,
    file?: { name: string; size: string },
  ) => void;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage }) => {
  const [message, setMessage] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [selectedFile, setSelectedFile] = useState<{
    name: string;
    size: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (message.trim() || selectedFile) {
      onSendMessage(message, selectedFile || undefined);
      setMessage("");
      setSelectedFile(null);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
      const extension = file.name.split(".").pop()?.toUpperCase() || "FILE";
      setSelectedFile({
        name: file.name,
        size: `${sizeMB} MB ${extension}`,
      });
    }
  };

  const handleEmojiSelect = (emoji: string) => {
    setMessage((prev) => prev + emoji);
  };

  return (
    <div className="space-y-3">
      {/* Selected file preview */}
      {selectedFile && (
        <div className="flex items-center gap-3 p-3 bg-bg-main rounded-lg border border-border">
          <Paperclip size={16} className="text-primary flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-text-main truncate">
              {selectedFile.name}
            </p>
            <p className="text-xs text-text-secondary">{selectedFile.size}</p>
          </div>
          <button
            onClick={() => setSelectedFile(null)}
            className="p-1 hover:bg-white rounded transition-colors"
          >
            <X size={16} className="text-text-secondary" />
          </button>
        </div>
      )}

      {/* Input area */}
      <div className="flex gap-3 items-end relative">
        {/* Action buttons */}
        <div className="flex gap-2">
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileSelect}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-2 hover:bg-bg-main rounded-lg transition-colors text-text-secondary hover:text-primary"
            title="Attach file"
          >
            <Paperclip size={20} />
          </button>
          <div className="relative">
            <button
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="p-2 hover:bg-bg-main rounded-lg transition-colors text-text-secondary hover:text-primary"
              title="Pick emoji"
            >
              <Smile size={20} />
            </button>
            {showEmojiPicker && (
              <EmojiPicker
                onEmojiSelect={handleEmojiSelect}
                onClose={() => setShowEmojiPicker(false)}
              />
            )}
          </div>
        </div>

        {/* Input field */}
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your message here..."
          rows={1}
          className="flex-1 px-4 py-3 bg-bg-main border border-border rounded-lg resize-none focus:outline-none focus:border-primary text-text-main placeholder-text-secondary text-sm max-h-24"
        />

        {/* Send button */}
        <button
          onClick={handleSend}
          disabled={!message.trim() && !selectedFile}
          className="p-2 hover:bg-bg-main rounded-lg transition-colors disabled:text-text-secondary text-primary hover:text-primary"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};

export default MessageInput;
