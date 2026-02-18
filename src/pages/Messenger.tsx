import { useState } from "react";
import ConversationList from "../components/Messenger/ConversationList";
import ChatWindow from "../components/Messenger/ChatWindow";

export interface Conversation {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unreadCount?: number;
  isGroup?: boolean;
  members?: number;
  role?: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  timestamp: string;
  isFile?: boolean;
  fileName?: string;
  fileSize?: string;
}

const Messenger = () => {
  const [selectedConversation, setSelectedConversation] =
    useState<Conversation | null>(null);
  const conversations: Conversation[] = [
    {
      id: "1",
      name: "Medical App Team",
      avatar: "https://i.pravatar.cc/150?u=medical",
      lastMessage: "Caroline: Hi guys! I've shared yo...",
      timestamp: "12:04",
      unreadCount: 12,
      isGroup: true,
      members: 6,
    },
    {
      id: "2",
      name: "Food Delivery Service",
      avatar: "https://i.pravatar.cc/150?u=food",
      lastMessage: "Olive: Hi guys! I've shared you...",
      timestamp: "12:04",
      isGroup: true,
      members: 4,
    },
    {
      id: "3",
      name: "Garrett Watson",
      avatar: "https://i.pravatar.cc/150?u=garrett",
      lastMessage: "Hi: Please, change the statu...",
      timestamp: "12:04",
    },
    {
      id: "4",
      name: "Caroline Santos",
      avatar: "https://i.pravatar.cc/150?u=caroline",
      lastMessage: "Hi: Please, change the statu...",
      timestamp: "12:04",
    },
    {
      id: "5",
      name: "Leon Nunez",
      avatar: "https://i.pravatar.cc/150?u=leon",
      lastMessage: "Hi: Please, change the statu...",
      timestamp: "12:04",
    },
    {
      id: "6",
      name: "Oscar Holloway",
      avatar: "https://i.pravatar.cc/150?u=oscar",
      lastMessage: "Hi: Please, change the status in...",
      timestamp: "12:04",
      role: "UI/UX Designer",
    },
    {
      id: "7",
      name: "Ralph Harris",
      avatar: "https://i.pravatar.cc/150?u=ralph",
      lastMessage: "Hi: Please, change the statu...",
      timestamp: "12:04",
    },
  ];

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      senderId: "olivedixon",
      senderName: "Olive Dixon",
      senderAvatar: "https://i.pravatar.cc/150?u=olivedixon",
      content:
        "Hi, Evan! Nice to meet you too\nI will send you all the files I have for this project. After that, we can call and discuss. I will answer all your questions! OK?",
      timestamp: "12:04 AM",
    },
    {
      id: "2",
      senderId: "you",
      senderName: "You",
      senderAvatar: "https://i.pravatar.cc/150?u=evan",
      content:
        "Hi, Oscar! Nice to meet you\nWe will work with new project together",
      timestamp: "12:15 AM",
    },
    {
      id: "3",
      senderId: "olivedixon",
      senderName: "Olive Dixon",
      senderAvatar: "https://i.pravatar.cc/150?u=olivedixon",
      content: "Hi! Please, change the status in this task",
      timestamp: "12:04 AM",
    },
    {
      id: "4",
      senderId: "you",
      senderName: "You",
      senderAvatar: "https://i.pravatar.cc/150?u=evan",
      content:
        "Hi, Oscar! Nice to meet you\nWe will work with new project together",
      timestamp: "12:15 AM",
    },
    {
      id: "5",
      senderId: "olivedixon",
      senderName: "Olive Dixon",
      senderAvatar: "https://i.pravatar.cc/150?u=olivedixon",
      content: "Ok",
      timestamp: "12:04 AM",
    },
    {
      id: "6",
      senderId: "olivedixon",
      senderName: "Olive Dixon",
      senderAvatar: "https://i.pravatar.cc/150?u=olivedixon",
      content: "will work with this task",
      timestamp: "12:04 AM",
      isFile: true,
      fileName: "site screens.png",
      fileSize: "10 MB PNG",
    },
  ]);

  const handleSendMessage = (
    content: string,
    file?: { name: string; size: string },
  ) => {
    if (!selectedConversation) return;

    const newMessage: Message = {
      id: String(messages.length + 1),
      senderId: "you",
      senderName: "You",
      senderAvatar: "https://i.pravatar.cc/150?u=evan",
      content: content || "Shared a file",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      ...(file && {
        isFile: true,
        fileName: file.name,
        fileSize: file.size,
      }),
    };

    setMessages([...messages, newMessage]);
  };

  return (
    <div className="flex h-full gap-0">
      <ConversationList
        conversations={conversations}
        selectedId={selectedConversation?.id}
        onSelectConversation={setSelectedConversation}
      />
      {selectedConversation ? (
        <ChatWindow
          conversation={selectedConversation}
          messages={messages}
          onSendMessage={handleSendMessage}
        />
      ) : (
        <div className="flex-1 flex items-center justify-center text-text-secondary">
          <p>Select a conversation to start messaging</p>
        </div>
      )}
    </div>
  );
};

export default Messenger;
