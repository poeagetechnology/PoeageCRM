import { useState } from "react";
import { X } from "lucide-react";

interface EmojiPickerProps {
  onEmojiSelect: (emoji: string) => void;
  onClose: () => void;
}

const emojis = [
  // Smileys
  "😀",
  "😃",
  "😄",
  "😁",
  "😅",
  "😂",
  "🤣",
  "😇",
  "🥰",
  "😍",
  "😘",
  "😗",
  "😚",
  "😙",
  "🥲",
  "😋",
  "😛",
  "😜",
  "🤪",
  "😌",
  "😔",
  "😑",
  "😐",
  "😶",
  "😏",
  "😒",
  "🙄",
  "😬",
  "🤥",
  "😌",
  "😔",
  "😪",
  "🤤",
  "😴",
  // Hand gestures
  "👋",
  "🤚",
  "🖐️",
  "✋",
  "🖖",
  "👌",
  "🤌",
  "🤏",
  "✌️",
  "🤞",
  "🫰",
  "🤟",
  "🤘",
  "🤙",
  "👍",
  "👎",
  "✊",
  "👊",
  "🤛",
  "🤜",
  // Hearts
  "❤️",
  "🧡",
  "💛",
  "💚",
  "💙",
  "💜",
  "🖤",
  "🤍",
  "🤎",
  "❤️‍🔥",
  // Other
  "🎉",
  "🎊",
  "🎈",
  "🎁",
  "🏆",
  "⭐",
  "✨",
  "🌟",
  "💯",
  "👏",
  "🙌",
  "👐",
  "🤝",
  "🙏",
  "💪",
  "🚀",
  "🔥",
  "💥",
  "⚡",
  "💫",
];

const EmojiPicker: React.FC<EmojiPickerProps> = ({
  onEmojiSelect,
  onClose,
}) => {
  const [search, setSearch] = useState("");

  const filtered = emojis; // TODO: Implement search filtering for emojis

  return (
    <div className="absolute bottom-20 right-0 bg-white border border-border rounded-lg shadow-lg p-3 w-80 z-50">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-text-main text-sm">Pick an emoji</h3>
        <button
          onClick={onClose}
          className="p-1 hover:bg-bg-main rounded transition-colors"
        >
          <X size={16} className="text-text-secondary" />
        </button>
      </div>

      <input
        type="text"
        placeholder="Search emoji..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary mb-3"
      />

      <div className="grid grid-cols-8 gap-2 max-h-64 overflow-y-auto">
        {filtered.map((emoji, index) => (
          <button
            key={index}
            onClick={() => {
              onEmojiSelect(emoji);
              onClose();
            }}
            className="text-2xl hover:bg-bg-main rounded-lg transition-colors p-1 text-center"
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
};

export default EmojiPicker;
