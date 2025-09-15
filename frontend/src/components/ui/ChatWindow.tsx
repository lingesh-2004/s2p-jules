import React, { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";
import { useUser } from "@/context/UserContext";

const socket = io(import.meta.env.VITE_API_URL);

interface ChatWindowProps {
  recipient: { email: string; name: string };
  onClose: () => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ recipient, onClose }) => {
  const { user } = useUser();
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    socket.emit("join", { userId: user.email });
    fetch(
      `/api/messages?user1=${user.email}&user2=${
        recipient.email
      }`
    )
      .then((res) => res.json())
      .then(setMessages);
    socket.on("receive_message", (msg) => {
      if (
        (msg.from === user.email && msg.to === recipient.email) ||
        (msg.from === recipient.email && msg.to === user.email)
      ) {
        setMessages((prev) => [...prev, msg]);
      }
    });
    return () => {
      socket.off("receive_message");
    };
  }, [user.email, recipient.email]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (input.trim()) {
      socket.emit("send_message", {
        from: user.email,
        to: recipient.email,
        content: input,
      });
      setInput("");
    }
  };

  return (
    <div className="fixed bottom-0 right-0 w-96 max-w-full bg-white border shadow-2xl rounded-t-2xl flex flex-col z-50">
      <div className="p-4 border-b flex justify-between items-center bg-purple-50 rounded-t-2xl">
        <span className="font-bold text-purple-700">{recipient.name}</span>
        <button
          onClick={onClose}
          className="text-2xl text-gray-400 hover:text-purple-700"
        >
          &times;
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`mb-2 flex ${
              msg.from === user.email ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-2xl shadow ${
                msg.from === user.email
                  ? "bg-purple-100 text-right"
                  : "bg-white border"
              }`}
            >
              <div className="text-safe">{msg.content}</div>
              <div className="text-xs text-gray-400 mt-1">
                {msg.timestamp
                  ? new Date(msg.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : ""}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-3 border-t flex items-center bg-white">
        <input
          className="flex-1 border rounded-full px-4 py-2 mr-2 focus:outline-none"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
          placeholder="Type a message…"
        />
        <button
          className="bg-purple-600 text-white px-4 py-2 rounded-full font-semibold"
          onClick={sendMessage}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;
