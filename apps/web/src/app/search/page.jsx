"use client";

import { useState, useEffect } from "react";
import {
  MessageCircle,
  Home,
  Search as SearchIcon,
  PlusCircle,
  User as UserIcon,
  LogOut,
  UserPlus,
  UserCheck,
} from "lucide-react";

export default function SearchPage() {
  const [user, setUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleSearch = async (query) => {
    if (!query.trim()) {
      setUsers([]);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `/api/users/search?query=${encodeURIComponent(query)}`,
      );
      if (!response.ok) throw new Error("Search failed");

      const data = await response.json();
      setUsers(data.users);
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async (targetUserId, isFollowing) => {
    if (!user) {
      window.location.href = "/account/signin";
      return;
    }

    try {
      const response = await fetch("/api/users/follow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, targetUserId }),
      });

      if (!response.ok) throw new Error("Follow action failed");

      const data = await response.json();

      setUsers((prev) =>
        prev.map((u) =>
          u.id === targetUserId
            ? { ...u, is_following: data.following ? 1 : 0 }
            : u,
        ),
      );
    } catch (error) {
      console.error("Follow error:", error);
    }
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchQuery) {
        handleSearch(searchQuery);
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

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
                className="px-4 py-2 bg-[#EEF2FF] text-[#2F7BFF] rounded-xl font-semibold flex items-center gap-2"
              >
                <SearchIcon className="w-5 h-5" />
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
                className="px-4 py-2 text-[#8FA1D4] hover:bg-[#F4F6FF] rounded-xl font-semibold flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Messages
              </a>
              {user ? (
                <>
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
                </>
              ) : (
                <a
                  href="/account/signin"
                  className="px-6 py-2 bg-[#2F7BFF] text-white rounded-xl font-semibold"
                >
                  Sign In
                </a>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8 max-w-2xl">
        <div className="bg-white rounded-2xl shadow-lg border border-[#EBEEFF] p-8 mb-8">
          <h1 className="text-3xl font-bold text-[#263255] mb-6">
            Find People
          </h1>

          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8FA1D4]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-[#F4F6FF] border border-[#EBEEFF] rounded-xl focus:outline-none focus:border-[#2F7BFF] focus:ring-2 focus:ring-[#2F7BFF]/20 transition-all text-[#263255]"
              placeholder="Search for users..."
            />
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-12 h-12 border-4 border-[#2F7BFF] border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : users.length === 0 && searchQuery ? (
          <div className="bg-white rounded-2xl shadow-lg border border-[#EBEEFF] p-12 text-center">
            <p className="text-[#8FA1D4]">No users found for "{searchQuery}"</p>
          </div>
        ) : users.length > 0 ? (
          <div className="space-y-4">
            {users.map((searchUser) => (
              <div
                key={searchUser.id}
                className="bg-white rounded-2xl shadow-lg border border-[#EBEEFF] p-6 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-[#2F7BFF] rounded-full flex items-center justify-center text-white font-bold text-2xl">
                    {searchUser.username?.[0]?.toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#263255] text-lg">
                      {searchUser.username}
                    </h3>
                    {searchUser.bio && (
                      <p className="text-[#8FA1D4] text-sm">{searchUser.bio}</p>
                    )}
                    <p className="text-[#8FA1D4] text-sm">{searchUser.email}</p>
                  </div>
                </div>

                {user && user.id !== searchUser.id && (
                  <button
                    onClick={() =>
                      handleFollow(searchUser.id, searchUser.is_following === 1)
                    }
                    className={`px-6 py-2.5 rounded-xl font-semibold flex items-center gap-2 transition-all ${
                      searchUser.is_following === 1
                        ? "bg-[#F4F6FF] text-[#8FA1D4] hover:bg-red-50 hover:text-red-500"
                        : "bg-[#2F7BFF] text-white hover:bg-[#1a5fd9] shadow-lg shadow-blue-500/30"
                    }`}
                  >
                    {searchUser.is_following === 1 ? (
                      <>
                        <UserCheck className="w-5 h-5" />
                        Following
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-5 h-5" />
                        Follow
                      </>
                    )}
                  </button>
                )}
              </div>
            ))}
          </div>
        ) : null}
      </main>
    </div>
  );
}
