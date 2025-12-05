import sql from "../../utils/sql";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const postId = searchParams.get("postId");

    if (!postId) {
      return Response.json({ error: "Post ID required" }, { status: 400 });
    }

    const comments = await sql`
      SELECT 
        c.id,
        c.content,
        c.created_at,
        c.parent_comment_id,
        c.depth,
        u.username,
        u.profile_pic_url
      FROM comments c
      JOIN users u ON c.user_id = u.id
      WHERE c.post_id = ${postId}
      ORDER BY c.created_at ASC
    `;

    return Response.json({ comments });
  } catch (error) {
    console.error("Get comments error:", error);
    return Response.json({ error: "Failed to get comments" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { userId, postId, content, parentCommentId = null } = body;

    if (!userId || !postId || !content) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Calculate depth
    let depth = 0;
    if (parentCommentId) {
      const parentComment = await sql`
        SELECT depth FROM comments WHERE id = ${parentCommentId}
      `;
      if (parentComment[0]) {
        depth = parentComment[0].depth + 1;
      }
    }

    // Check depth limit
    if (depth > 3) {
      return Response.json(
        { error: "Maximum comment depth reached" },
        { status: 400 },
      );
    }

    const result = await sql`
      INSERT INTO comments (user_id, post_id, parent_comment_id, content, depth)
      VALUES (${userId}, ${postId}, ${parentCommentId}, ${content}, ${depth})
      RETURNING id, content, created_at, depth
    `;

    return Response.json({ comment: result[0] });
  } catch (error) {
    console.error("Create comment error:", error);
    return Response.json(
      { error: "Failed to create comment" },
      { status: 500 },
    );
  }
}
