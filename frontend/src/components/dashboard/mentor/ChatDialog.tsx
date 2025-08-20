import React, { useState, useRef, useEffect } from "react";
import { X, Smile, Send } from "lucide-react";

interface ChatDialogProps {
  open: boolean;
  onClose: () => void;
  mentorName: string;
  activeStatus: string;
  messages: Array<{ sender: "mentor" | "student"; text: string }>;
  onSend: (text: string) => void;
}

export const ChatDialog: React.FC<ChatDialogProps> = ({
  open,
  onClose,
  mentorName,
  activeStatus,
  messages,
  onSend,
}) => {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
      <div className="relative w-full max-w-md h-full bg-white flex flex-col shadow-lg">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div>
            <div className="font-semibold text-lg">{mentorName}</div>
            <div className="text-xs text-green-500">{activeStatus}</div>
          </div>
          <button onClick={onClose} className="p-2 rounded hover:bg-gray-100">
            <X size={20} />
          </button>
        </div>
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex mb-2 ${
                msg.sender === "student" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-3 py-2 rounded-lg max-w-xs text-sm shadow
                  ${
                    msg.sender === "student"
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 text-gray-900"
                  }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
        {/* Input */}
        <form
          className="flex items-center p-4 border-t bg-white"
          onSubmit={(e) => {
            e.preventDefault();
            if (input.trim()) {
              onSend(input);
              setInput("");
            }
          }}
        >
          <button
            type="button"
            className="p-2 text-gray-500 hover:text-blue-500"
          >
            <Smile size={22} />
          </button>
          <input
            className="flex-1 mx-2 px-3 py-2 border rounded focus:outline-none focus:ring"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
          />
          <button
            type="submit"
            className="p-2 text-blue-500 hover:text-blue-700"
          >
            <Send size={22} />
          </button>
        </form>
      </div>
    </div>
  );
};
