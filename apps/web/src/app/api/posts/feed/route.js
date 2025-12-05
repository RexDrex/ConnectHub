import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const { userId, cursor, limit = 20 } = await request.json();

    if (!userId) {
      return Response.json({ error: "User ID is required" }, { status: 400 });
    }

    // Get user's follows
    const follows = await sql`
      SELECT followee_id FROM follows WHERE follower_id = ${userId}
    `;

    const followeeIds = follows.map((row) => row.followee_id);
    followeeIds.push(userId); // Include own posts

    // Build query
    let query = `
      SELECT 
        p.id, p.user_id, p.content, p.image_url, p.created_at,
        u.username, u.profile_pic_url,
        COUNT(DISTINCT l.id)::int as like_count,
        COUNT(DISTINCT c.id)::int as comment_count,
        MAX(CASE WHEN l.user_id = $1 THEN 1 ELSE 0 END)::int as liked_by_user
      FROM posts p
      JOIN users u ON p.user_id = u.id
      LEFT JOIN likes l ON p.id = l.post_id
      LEFT JOIN comments c ON p.id = c.post_id
      WHERE p.user_id = ANY($2)
    `;

    const params = [userId, followeeIds];

    if (cursor) {
      query += ` AND p.created_at < $3`;
      params.push(new Date(cursor));
      query += `
        GROUP BY p.id, u.id
        ORDER BY p.created_at DESC
        LIMIT $4
      `;
      params.push(limit);
    } else {
      query += `
        GROUP BY p.id, u.id
        ORDER BY p.created_at DESC
        LIMIT $3
      `;
      params.push(limit);
    }

    const posts = await sql(query, params);

    return Response.json({ posts });
  } catch (error) {
    console.error("Feed error:", error);
    return Response.json({ error: "Failed to load feed" }, { status: 500 });
  }
}
