import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const { userId } = await request.json();

    if (!userId) {
      return Response.json({ error: "User ID is required" }, { status: 400 });
    }

    // Get all conversations with latest message
    const conversations = await sql`
      WITH latest_messages AS (
        SELECT DISTINCT ON (
          LEAST(sender_id, receiver_id),
          GREATEST(sender_id, receiver_id)
        )
          id, sender_id, receiver_id, content, created_at, read
        FROM messages
        WHERE sender_id = ${userId} OR receiver_id = ${userId}
        ORDER BY 
          LEAST(sender_id, receiver_id),
          GREATEST(sender_id, receiver_id),
          created_at DESC
      )
      SELECT 
        lm.*,
        u.id as other_user_id,
        u.username as other_username,
        u.profile_pic_url as other_profile_pic
      FROM latest_messages lm
      JOIN users u ON (
        CASE 
          WHEN lm.sender_id = ${userId} THEN lm.receiver_id
          ELSE lm.sender_id
        END = u.id
      )
      ORDER BY lm.created_at DESC
    `;

    return Response.json({ conversations });
  } catch (error) {
    console.error("Conversations error:", error);
    return Response.json(
      { error: "Failed to load conversations" },
      { status: 500 },
    );
  }
}
