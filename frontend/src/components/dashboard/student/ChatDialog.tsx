import React, { useState, useRef, useEffect } from "react";
import { X, Smile, Send } from "lucide-react";

interface ChatDialogProps {
  open: boolean;
  onClose: () => void;
  mentor: {
    fullName: string;
    profileImage?: string;
    status?: string;
  };
  messages: Array<{
    sender: "mentor" | "student";
    text: string;
    timestamp: string;
  }>;
  onSend: (text: string) => void;
}

const ChatDialog: React.FC<ChatDialogProps> = ({
  open,
  onClose,
  mentor,
  messages,
  onSend,
}) => {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col h-screen w-screen shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b bg-s2p-primary text-white">
        <div className="flex items-center gap-3">
          {mentor.profileImage ? (
            <img
              src={mentor.profileImage}
              alt={mentor.fullName}
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            <div className="w-10 h-10 bg-s2p-dark-plum rounded-full flex items-center justify-center">
              <span className="text-lg font-bold">
                {mentor.fullName.charAt(0)}
              </span>
            </div>
          )}
          <div>
            <div className="font-semibold text-base">{mentor.fullName}</div>
            <div className="text-xs text-green-200">
              {mentor.status === "active" ? "Active now" : "Offline"}
            </div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-full hover:bg-s2p-pale"
        >
          <X className="w-6 h-6" />
        </button>
      </div>
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 bg-gray-50">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex mb-4 ${
              msg.sender === "student" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-2xl shadow text-sm whitespace-pre-line "${
                msg.sender === "student"
                  ? "bg-s2p-primary text-white"
                  : "bg-white border text-s2p-dark-plum"
              }"`}
            >
              {msg.text}
              <div className="text-xs text-gray-400 mt-1 text-right">
                {msg.timestamp}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      {/* Input */}
      <div className="flex items-center px-4 py-3 border-t bg-white">
        <button className="p-2 text-gray-500 hover:text-s2p-primary">
          <Smile className="w-6 h-6" />
        </button>
        <input
          type="text"
          className="flex-1 mx-2 px-4 py-2 rounded-full border focus:outline-none focus:ring focus:border-s2p-primary"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && input.trim()) {
              onSend(input);
              setInput("");
            }
          }}
        />
        <button
          className="p-2 text-s2p-primary hover:bg-s2p-pale rounded-full"
          onClick={() => {
            if (input.trim()) {
              onSend(input);
              setInput("");
            }
          }}
        >
          <Send className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default ChatDialog;
