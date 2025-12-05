"use client";

import { useState, useEffect } from "react";
import {
  MessageCircle,
  Home,
  Search,
  PlusCircle,
  User as UserIcon,
  LogOut,
  Send,
} from "lucide-react";

export default function MessagesPage() {
  const [user, setUser] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
      loadConversations(JSON.parse(userData).id);
    } else {
      window.location.href = "/account/signin";
    }
  }, []);

  const loadConversations = async (userId) => {
    try {
      const response = await fetch(
        `/api/messages/conversations?userId=${userId}`,
      );
      if (!response.ok) throw new Error("Failed to load conversations");

      const data = await response.json();
      setConversations(data.conversations);
    } catch (error) {
      console.error("Conversations error:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadConversation = async (otherUserId) => {
    try {
      const response = await fetch(
        `/api/messages/conversation?userId=${user.id}&otherUserId=${otherUserId}`,
      );
      if (!response.ok) throw new Error("Failed to load conversation");

      const data = await response.json();
      setMessages(data.messages);
      setSelectedConversation(otherUserId);
    } catch (error) {
      console.error("Conversation error:", error);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!newMessage.trim() || !selectedConversation) return;

    setSending(true);

    try {
      const response = await fetch("/api/messages/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderId: user.id,
          receiverId: selectedConversation,
          content: newMessage,
        }),
      });

      if (!response.ok) throw new Error("Failed to send message");

      const data = await response.json();

      setMessages((prev) => [...prev, data.message]);
      setNewMessage("");

      // Refresh conversations to update last message
      loadConversations(user.id);
    } catch (error) {
      console.error("Send message error:", error);
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F4F6FF] flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-[#2F7BFF] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) return null;

  const selectedConvoData = conversations.find(
    (c) => c.other_user_id === selectedConversation,
  );

  return (
    <div className="min-h-screen bg-[#F4F6FF]">
      {/* Header */}
      <header className="bg-white border-b border-[#EBEEFF] sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <a href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#2F7BFF] rounded-xl flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-[#263255]">
                ConnectSimple
              </span>
            </a>

            <nav className="flex items-center gap-2">
              <a
                href="/feed"
                className="px-4 py-2 text-[#8FA1D4] hover:bg-[#F4F6FF] rounded-xl font-semibold flex items-center gap-2"
              >
                <Home className="w-5 h-5" />
                Feed
              </a>
              <a
                href="/search"
                className="px-4 py-2 text-[#8FA1D4] hover:bg-[#F4F6FF] rounded-xl font-semibold flex items-center gap-2"
              >
                <Search className="w-5 h-5" />
                Search
              </a>
              <a
                href="/create"
                className="px-4 py-2 text-[#8FA1D4] hover:bg-[#F4F6FF] rounded-xl font-semibold flex items-center gap-2"
              >
                <PlusCircle className="w-5 h-5" />
                Create
              </a>
              <a
                href="/messages"
                className="px-4 py-2 bg-[#EEF2FF] text-[#2F7BFF] rounded-xl font-semibold flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Messages
              </a>
              <a
                href="/profile"
                className="px-4 py-2 text-[#8FA1D4] hover:bg-[#F4F6FF] rounded-xl font-semibold flex items-center gap-2"
              >
                <UserIcon className="w-5 h-5" />
                Profile
              </a>
              <a
                href="/account/logout"
                className="px-4 py-2 text-red-500 hover:bg-red-50 rounded-xl font-semibold flex items-center gap-2"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8 h-[calc(100vh-120px)]">
        <div className="flex gap-6 h-full">
          {/* Conversations List */}
          <div className="w-80 bg-white rounded-2xl shadow-lg border border-[#EBEEFF] p-6 flex flex-col">
            <h2 className="text-2xl font-bold text-[#263255] mb-6">Messages</h2>

            <div className="flex-1 overflow-y-auto space-y-3">
              {conversations.length === 0 ? (
                <p className="text-[#8FA1D4] text-center py-8">
                  No messages yet
                </p>
              ) : (
                conversations.map((conv) => (
                  <button
                    key={conv.other_user_id}
                    onClick={() => loadConversation(conv.other_user_id)}
                    className={`w-full p-4 rounded-xl text-left transition-all ${
                      selectedConversation === conv.other_user_id
                        ? "bg-[#EEF2FF]"
                        : "hover:bg-[#F4F6FF]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-[#2F7BFF] rounded-full flex items-center justify-center text-white font-bold">
                        {conv.other_username?.[0]?.toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-[#263255] truncate">
                          {conv.other_username}
                        </p>
                        <p className="text-sm text-[#8FA1D4] truncate">
                          {conv.last_message}
                        </p>
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 bg-white rounded-2xl shadow-lg border border-[#EBEEFF] flex flex-col">
            {!selectedConversation ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <MessageCircle className="w-16 h-16 text-[#8FA1D4] mx-auto mb-4" />
                  <p className="text-[#8FA1D4]">
                    Select a conversation to start messaging
                  </p>
                </div>
              </div>
            ) : (
              <>
                {/* Chat Header */}
                <div className="p-6 border-b border-[#EBEEFF]">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#2F7BFF] rounded-full flex items-center justify-center text-white font-bold">
                      {selectedConvoData?.other_username?.[0]?.toUpperCase()}
                    </div>
                    <h3 className="font-bold text-[#263255] text-lg">
                      {selectedConvoData?.other_username}
                    </h3>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender_id === user.id ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[70%] px-4 py-3 rounded-2xl ${
                          msg.sender_id === user.id
                            ? "bg-[#2F7BFF] text-white"
                            : "bg-[#F4F6FF] text-[#263255]"
                        }`}
                      >
                        <p className="leading-relaxed">{msg.content}</p>
                        <p
                          className={`text-xs mt-1 ${
                            msg.sender_id === user.id
                              ? "text-blue-100"
                              : "text-[#8FA1D4]"
                          }`}
                        >
                          {new Date(msg.created_at).toLocaleTimeString(
                            "en-US",
                            {
                              hour: "numeric",
                              minute: "2-digit",
                            },
                          )}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <form
                  onSubmit={sendMessage}
                  className="p-6 border-t border-[#EBEEFF]"
                >
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type a message..."
                      className="flex-1 px-4 py-3 bg-[#F4F6FF] border border-[#EBEEFF] rounded-xl focus:outline-none focus:border-[#2F7BFF] focus:ring-2 focus:ring-[#2F7BFF]/20 transition-all text-[#263255]"
                      disabled={sending}
                    />
                    <button
                      type="submit"
                      disabled={sending || !newMessage.trim()}
                      className="px-6 py-3 bg-[#2F7BFF] text-white font-semibold rounded-xl hover:bg-[#1a5fd9] transition-all shadow-lg shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      Send
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
