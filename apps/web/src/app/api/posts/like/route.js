import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const { userId, postId } = await request.json();

    if (!userId || !postId) {
      return Response.json(
        { error: "User ID and Post ID are required" },
        { status: 400 },
      );
    }

    // Check if already liked
    const existing = await sql`
      SELECT id FROM likes WHERE user_id = ${userId} AND post_id = ${postId}
    `;

    if (existing.length > 0) {
      // Unlike
      await sql`
        DELETE FROM likes WHERE user_id = ${userId} AND post_id = ${postId}
      `;
      return Response.json({ liked: false });
    } else {
      // Like
      await sql`
        INSERT INTO likes (user_id, post_id)
        VALUES (${userId}, ${postId})
      `;
      return Response.json({ liked: true });
    }
  } catch (error) {
    console.error("Like error:", error);
    return Response.json({ error: "Failed to toggle like" }, { status: 500 });
  }
}
