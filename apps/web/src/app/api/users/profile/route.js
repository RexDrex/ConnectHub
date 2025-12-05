import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const { userId, currentUserId } = await request.json();

    if (!userId) {
      return Response.json({ error: "User ID is required" }, { status: 400 });
    }

    // Get user profile
    const users = await sql`
      SELECT id, username, profile_pic_url, bio, created_at
      FROM users
      WHERE id = ${userId}
    `;

    if (users.length === 0) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    const user = users[0];

    // Get follower/following counts
    const followerCount = await sql`
      SELECT COUNT(*)::int as count FROM follows WHERE followee_id = ${userId}
    `;

    const followingCount = await sql`
      SELECT COUNT(*)::int as count FROM follows WHERE follower_id = ${userId}
    `;

    // Get post count
    const postCount = await sql`
      SELECT COUNT(*)::int as count FROM posts WHERE user_id = ${userId}
    `;

    // Check if current user is following
    let isFollowing = false;
    if (currentUserId && currentUserId !== userId) {
      const followCheck = await sql`
        SELECT 1 FROM follows 
        WHERE follower_id = ${currentUserId} AND followee_id = ${userId}
      `;
      isFollowing = followCheck.length > 0;
    }

    // Get user's posts
    const posts = await sql`
      SELECT 
        p.id, p.content, p.image_url, p.created_at,
        COUNT(DISTINCT l.id)::int as like_count,
        COUNT(DISTINCT c.id)::int as comment_count
      FROM posts p
      LEFT JOIN likes l ON p.id = l.post_id
      LEFT JOIN comments c ON p.id = c.post_id
      WHERE p.user_id = ${userId}
      GROUP BY p.id
      ORDER BY p.created_at DESC
      LIMIT 50
    `;

    return Response.json({
      user: {
        ...user,
        followerCount: followerCount[0].count,
        followingCount: followingCount[0].count,
        postCount: postCount[0].count,
        isFollowing,
      },
      posts,
    });
  } catch (error) {
    console.error("Profile error:", error);
    return Response.json({ error: "Failed to load profile" }, { status: 500 });
  }
}
