"use client";

import { useState, useEffect } from "react";
import {
  MessageCircle,
  Home,
  Search,
  PlusCircle,
  User as UserIcon,
  LogOut,
  Heart,
  MessageSquare,
  Share2,
} from "lucide-react";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
      loadProfile(JSON.parse(userData).id);
    } else {
      window.location.href = "/account/signin";
    }
  }, []);

  const loadProfile = async (userId) => {
    try {
      const response = await fetch(`/api/users/profile?userId=${userId}`);
      if (!response.ok) throw new Error("Failed to load profile");

      const data = await response.json();
      setProfile(data.profile);
      setPosts(data.posts);
    } catch (error) {
      console.error("Profile error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (postId, isLiked) => {
    if (!user) return;

    try {
      const response = await fetch("/api/posts/like", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, postId }),
      });

      if (!response.ok) throw new Error("Failed to like post");

      const data = await response.json();

      setPosts((prev) =>
        prev.map((post) =>
          post.id === postId
            ? {
                ...post,
                liked_by_user: data.liked ? 1 : 0,
                like_count: data.liked
                  ? post.like_count + 1
                  : post.like_count - 1,
              }
            : post,
        ),
      );
    } catch (error) {
      console.error("Like error:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F4F6FF] flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-[#2F7BFF] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user || !profile) return null;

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
                className="px-4 py-2 text-[#8FA1D4] hover:bg-[#F4F6FF] rounded-xl font-semibold flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Messages
              </a>
              <a
                href="/profile"
                className="px-4 py-2 bg-[#EEF2FF] text-[#2F7BFF] rounded-xl font-semibold flex items-center gap-2"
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
        {/* Profile Header */}
        <div className="bg-white rounded-2xl shadow-lg border border-[#EBEEFF] p-8 mb-8">
          <div className="flex items-center gap-6 mb-6">
            <div className="w-24 h-24 bg-[#2F7BFF] rounded-full flex items-center justify-center text-white font-bold text-4xl">
              {profile.username?.[0]?.toUpperCase()}
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-[#263255] mb-2">
                {profile.username}
              </h1>
              <p className="text-[#8FA1D4] mb-3">{profile.email}</p>
              {profile.bio && <p className="text-[#263255]">{profile.bio}</p>}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#EBEEFF]">
            <div className="text-center">
              <p className="text-2xl font-bold text-[#263255]">
                {profile.post_count}
              </p>
              <p className="text-sm text-[#8FA1D4]">Posts</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-[#263255]">
                {profile.follower_count}
              </p>
              <p className="text-sm text-[#8FA1D4]">Followers</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-[#263255]">
                {profile.following_count}
              </p>
              <p className="text-sm text-[#8FA1D4]">Following</p>
            </div>
          </div>
        </div>

        {/* Posts */}
        <h2 className="text-2xl font-bold text-[#263255] mb-6">Your Posts</h2>

        {posts.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg border border-[#EBEEFF] p-12 text-center">
            <h3 className="text-xl font-bold text-[#263255] mb-3">
              No posts yet
            </h3>
            <p className="text-[#8FA1D4] mb-6">
              Share your first post with your followers
            </p>
            <a
              href="/create"
              className="inline-block px-8 py-3 bg-[#2F7BFF] text-white font-semibold rounded-xl hover:bg-[#1a5fd9] transition-all shadow-lg shadow-blue-500/30"
            >
              Create Post
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {posts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-2xl shadow-lg border border-[#EBEEFF] p-6"
              >
                {/* Post Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-[#2F7BFF] rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {profile.username?.[0]?.toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold text-[#263255]">
                      {profile.username}
                    </p>
                    <p className="text-sm text-[#8FA1D4]">
                      {new Date(post.created_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>

                {/* Post Content */}
                {post.content && (
                  <p className="text-[#263255] mb-4 leading-relaxed">
                    {post.content}
                  </p>
                )}

                {/* Post Image */}
                {post.image_url && (
                  <img
                    src={post.image_url}
                    alt="Post"
                    className="w-full rounded-xl mb-4 max-h-[500px] object-cover"
                  />
                )}

                {/* Post Actions */}
                <div className="flex items-center gap-6 pt-4 border-t border-[#EBEEFF]">
                  <button
                    onClick={() =>
                      handleLike(post.id, post.liked_by_user === 1)
                    }
                    className="flex items-center gap-2 text-[#8FA1D4] hover:text-[#FF1BB7] transition-colors"
                  >
                    <Heart
                      className="w-5 h-5"
                      fill={post.liked_by_user === 1 ? "#FF1BB7" : "none"}
                      stroke={
                        post.liked_by_user === 1 ? "#FF1BB7" : "currentColor"
                      }
                    />
                    <span className="font-semibold">{post.like_count}</span>
                  </button>
                  <button className="flex items-center gap-2 text-[#8FA1D4] hover:text-[#2F7BFF] transition-colors">
                    <MessageSquare className="w-5 h-5" />
                    <span className="font-semibold">{post.comment_count}</span>
                  </button>
                  <button className="flex items-center gap-2 text-[#8FA1D4] hover:text-[#2F7BFF] transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
