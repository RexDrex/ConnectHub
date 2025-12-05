import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const { query, currentUserId } = await request.json();

    if (!query || query.trim().length === 0) {
      return Response.json({ users: [] });
    }

    const searchTerm = `%${query.toLowerCase()}%`;

    const users = await sql`
      SELECT 
        u.id, u.username, u.profile_pic_url, u.bio,
        COUNT(DISTINCT f.follower_id)::int as follower_count
      FROM users u
      LEFT JOIN follows f ON u.id = f.followee_id
      WHERE LOWER(u.username) LIKE ${searchTerm}
         OR LOWER(u.bio) LIKE ${searchTerm}
      GROUP BY u.id
      ORDER BY follower_count DESC
      LIMIT 20
    `;

    // Check which users the current user is following
    if (currentUserId) {
      const followingIds = await sql`
        SELECT followee_id FROM follows WHERE follower_id = ${currentUserId}
      `;
      const followingSet = new Set(followingIds.map((f) => f.followee_id));

      users.forEach((user) => {
        user.isFollowing = followingSet.has(user.id);
      });
    }

    return Response.json({ users });
  } catch (error) {
    console.error("Search error:", error);
    return Response.json({ error: "Failed to search users" }, { status: 500 });
  }
}
