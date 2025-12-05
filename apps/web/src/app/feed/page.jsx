"use client";

import { useState, useEffect } from "react";
import {
  MessageCircle,
  Home,
  Search,
  PlusCircle,
  User as UserIcon,
  Heart,
  MessageSquare,
  Share2,
  LogOut,
  ChevronDown,
  ChevronUp,
  Send,
  Play,
} from "lucide-react";

export default function FeedPage() {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [shorts, setShorts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedComments, setExpandedComments] = useState({});
  const [comments, setComments] = useState({});
  const [newComment, setNewComment] = useState({});
  const [loadingComments, setLoadingComments] = useState({});

  useEffect(() => {
    // Load user from localStorage
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  useEffect(() => {
    if (user) {
      loadFeed();
      loadShorts();
    } else {
      setLoading(false);
    }
  }, [user]);

  const loadFeed = async () => {
    try {
      const response = await fetch("/api/posts/feed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id }),
      });

      if (!response.ok) throw new Error("Failed to load feed");

      const data = await response.json();
      setPosts(data.posts);
    } catch (error) {
      console.error("Feed error:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadShorts = async () => {
    try {
      const response = await fetch("/api/youtube/shorts");
      if (!response.ok) throw new Error("Failed to load YouTube Shorts");

      const data = await response.json();
      setShorts(data.shorts.slice(0, 5)); // Show first 5 shorts
    } catch (error) {
      console.error("YouTube Shorts error:", error);
    }
  };

  const loadComments = async (postId) => {
    if (comments[postId]) {
      // Already loaded, just toggle
      setExpandedComments((prev) => ({ ...prev, [postId]: !prev[postId] }));
      return;
    }

    setLoadingComments((prev) => ({ ...prev, [postId]: true }));

    try {
      const response = await fetch(`/api/posts/comments?postId=${postId}`);
      if (!response.ok) throw new Error("Failed to load comments");

      const data = await response.json();
      setComments((prev) => ({ ...prev, [postId]: data.comments }));
      setExpandedComments((prev) => ({ ...prev, [postId]: true }));
    } catch (error) {
      console.error("Comments error:", error);
    } finally {
      setLoadingComments((prev) => ({ ...prev, [postId]: false }));
    }
  };

  const handleAddComment = async (postId) => {
    if (!user || !newComment[postId]?.trim()) return;

    try {
      const response = await fetch("/api/posts/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          postId,
          content: newComment[postId],
        }),
      });

      if (!response.ok) throw new Error("Failed to add comment");

      const data = await response.json();

      // Add comment to local state
      setComments((prev) => ({
        ...prev,
        [postId]: [
          ...(prev[postId] || []),
          {
            ...data.comment,
            username: user.username,
            profile_pic_url: user.profile_pic_url,
          },
        ],
      }));

      // Update post comment count
      setPosts((prev) =>
        prev.map((post) =>
          post.id === postId
            ? { ...post, comment_count: post.comment_count + 1 }
            : post,
        ),
      );

      // Clear input
      setNewComment((prev) => ({ ...prev, [postId]: "" }));
    } catch (error) {
      console.error("Add comment error:", error);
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
                className="px-4 py-2 bg-[#EEF2FF] text-[#2F7BFF] rounded-xl font-semibold flex items-center gap-2"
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
        {!user ? (
          <div className="bg-white rounded-2xl shadow-lg border border-[#EBEEFF] p-12 text-center">
            <h2 className="text-2xl font-bold text-[#263255] mb-4">
              Sign in to view your feed
            </h2>
            <p className="text-[#8FA1D4] mb-6">
              Connect with people and see their latest posts
            </p>
            <a
              href="/account/signin"
              className="inline-block px-8 py-3 bg-[#2F7BFF] text-white font-semibold rounded-xl hover:bg-[#1a5fd9] transition-all shadow-lg shadow-blue-500/30"
            >
              Sign In
            </a>
          </div>
        ) : (
          <>
            {/* YouTube Shorts Section */}
            {shorts.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-[#263255] mb-4 flex items-center gap-2">
                  <Play className="w-6 h-6 text-[#FF0000]" />
                  Trending Shorts
                </h2>
                <div className="grid grid-cols-5 gap-4 overflow-x-auto pb-4">
                  {shorts.map((short) => (
                    <a
                      key={short.id}
                      href={short.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group"
                    >
                      <div className="relative rounded-xl overflow-hidden border-2 border-[#EBEEFF] hover:border-[#2F7BFF] transition-all shadow-lg hover:shadow-xl">
                        <img
                          src={short.thumbnail}
                          alt={short.title}
                          className="w-full aspect-[9/16] object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3">
                          <div className="text-white">
                            <p className="text-xs font-semibold line-clamp-2">
                              {short.title}
                            </p>
                            <p className="text-[10px] opacity-80 mt-1">
                              {short.channelTitle}
                            </p>
                          </div>
                        </div>
                        <div className="absolute top-2 right-2 w-10 h-10 bg-red-600 rounded-full flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
                          <Play className="w-5 h-5 text-white fill-white" />
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Posts Feed */}
            {posts.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-lg border border-[#EBEEFF] p-12 text-center">
                <h2 className="text-2xl font-bold text-[#263255] mb-4">
                  No posts yet
                </h2>
                <p className="text-[#8FA1D4] mb-6">
                  Follow some users to see their posts in your feed
                </p>
                <a
                  href="/search"
                  className="inline-block px-8 py-3 bg-[#2F7BFF] text-white font-semibold rounded-xl hover:bg-[#1a5fd9] transition-all shadow-lg shadow-blue-500/30"
                >
                  Find People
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
                        {post.username?.[0]?.toUpperCase()}
                      </div>
                      <div>
                        <a
                          href={`/profile/${post.user_id}`}
                          className="font-bold text-[#263255] hover:text-[#2F7BFF]"
                        >
                          {post.username}
                        </a>
                        <p className="text-sm text-[#8FA1D4]">
                          {new Date(post.created_at).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            },
                          )}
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
                            post.liked_by_user === 1
                              ? "#FF1BB7"
                              : "currentColor"
                          }
                        />
                        <span className="font-semibold">{post.like_count}</span>
                      </button>
                      <button
                        onClick={() => loadComments(post.id)}
                        className="flex items-center gap-2 text-[#8FA1D4] hover:text-[#2F7BFF] transition-colors"
                      >
                        <MessageSquare className="w-5 h-5" />
                        <span className="font-semibold">
                          {post.comment_count}
                        </span>
                        {expandedComments[post.id] ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                      <button className="flex items-center gap-2 text-[#8FA1D4] hover:text-[#2F7BFF] transition-colors">
                        <Share2 className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Comments Section */}
                    {expandedComments[post.id] && (
                      <div className="mt-6 pt-6 border-t border-[#EBEEFF]">
                        {/* Add Comment */}
                        {user && (
                          <div className="mb-6">
                            <div className="flex gap-3">
                              <input
                                type="text"
                                value={newComment[post.id] || ""}
                                onChange={(e) =>
                                  setNewComment((prev) => ({
                                    ...prev,
                                    [post.id]: e.target.value,
                                  }))
                                }
                                onKeyPress={(e) =>
                                  e.key === "Enter" && handleAddComment(post.id)
                                }
                                placeholder="Write a comment..."
                                className="flex-1 px-4 py-2 bg-[#F4F6FF] border border-[#EBEEFF] rounded-xl focus:outline-none focus:border-[#2F7BFF] focus:ring-2 focus:ring-[#2F7BFF]/20 transition-all text-[#263255] text-sm"
                              />
                              <button
                                onClick={() => handleAddComment(post.id)}
                                disabled={!newComment[post.id]?.trim()}
                                className="px-4 py-2 bg-[#2F7BFF] text-white rounded-xl hover:bg-[#1a5fd9] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                              >
                                <Send className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        )}

                        {/* Comments List */}
                        {loadingComments[post.id] ? (
                          <div className="flex justify-center py-4">
                            <div className="w-8 h-8 border-4 border-[#2F7BFF] border-t-transparent rounded-full animate-spin"></div>
                          </div>
                        ) : comments[post.id]?.length > 0 ? (
                          <div className="space-y-4">
                            {comments[post.id].map((comment) => (
                              <div key={comment.id} className="flex gap-3">
                                <div className="w-8 h-8 bg-[#2F7BFF] rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                                  {comment.username?.[0]?.toUpperCase()}
                                </div>
                                <div className="flex-1 bg-[#F4F6FF] rounded-xl px-4 py-3">
                                  <p className="font-semibold text-[#263255] text-sm">
                                    {comment.username}
                                  </p>
                                  <p className="text-[#263255] text-sm mt-1">
                                    {comment.content}
                                  </p>
                                  <p className="text-xs text-[#8FA1D4] mt-2">
                                    {new Date(
                                      comment.created_at,
                                    ).toLocaleDateString("en-US", {
                                      month: "short",
                                      day: "numeric",
                                      hour: "numeric",
                                      minute: "2-digit",
                                    })}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-[#8FA1D4] text-sm text-center py-4">
                            No comments yet. Be the first to comment!
                          </p>
                        )}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
