"use client";

import { useState, useEffect } from "react";
import {
  MessageCircle,
  Home,
  Search,
  PlusCircle,
  User as UserIcon,
  LogOut,
  Image as ImageIcon,
  X,
} from "lucide-react";

export default function CreatePage() {
  const [user, setUser] = useState(null);
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      window.location.href = "/account/signin";
    }
  }, []);

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Upload failed");

      const data = await response.json();
      setImageUrl(data.url);
    } catch (err) {
      setError("Failed to upload image");
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  const handlePost = async (e) => {
    e.preventDefault();

    if (!content && !imageUrl) {
      setError("Please add some content or an image");
      return;
    }

    setPosting(true);
    setError("");

    try {
      const response = await fetch("/api/posts/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          content: content || null,
          imageUrl: imageUrl || null,
        }),
      });

      if (!response.ok) throw new Error("Failed to create post");

      // Redirect to feed
      window.location.href = "/feed";
    } catch (err) {
      setError("Failed to create post");
      console.error(err);
    } finally {
      setPosting(false);
    }
  };

  if (!user) return null;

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
                className="px-4 py-2 bg-[#EEF2FF] text-[#2F7BFF] rounded-xl font-semibold flex items-center gap-2"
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
      <main className="container mx-auto px-6 py-8 max-w-2xl">
        <div className="bg-white rounded-2xl shadow-lg border border-[#EBEEFF] p-8">
          <h1 className="text-3xl font-bold text-[#263255] mb-6">
            Create Post
          </h1>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handlePost}>
            <div className="mb-6">
              <label className="block text-sm font-semibold text-[#263255] mb-2">
                What's on your mind?
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full px-4 py-3 bg-[#F4F6FF] border border-[#EBEEFF] rounded-xl focus:outline-none focus:border-[#2F7BFF] focus:ring-2 focus:ring-[#2F7BFF]/20 transition-all text-[#263255] resize-none"
                rows={6}
                placeholder="Share your thoughts..."
                disabled={posting}
              />
            </div>

            {imageUrl && (
              <div className="mb-6 relative">
                <img
                  src={imageUrl}
                  alt="Upload preview"
                  className="w-full rounded-xl max-h-[400px] object-cover"
                />
                <button
                  type="button"
                  onClick={() => setImageUrl("")}
                  className="absolute top-4 right-4 w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 px-6 py-3 bg-[#F4F6FF] text-[#2F7BFF] font-semibold rounded-xl hover:bg-[#EEF2FF] transition-all cursor-pointer">
                <ImageIcon className="w-5 h-5" />
                {uploading ? "Uploading..." : "Add Image"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  disabled={uploading || posting}
                />
              </label>

              <button
                type="submit"
                disabled={posting || uploading || (!content && !imageUrl)}
                className="flex-1 py-3 bg-[#2F7BFF] text-white font-semibold rounded-xl hover:bg-[#1a5fd9] transition-all shadow-lg shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {posting ? "Posting..." : "Post"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
