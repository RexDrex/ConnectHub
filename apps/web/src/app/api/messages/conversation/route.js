import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const { userId, otherUserId, limit = 50 } = await request.json();

    if (!userId || !otherUserId) {
      return Response.json(
        { error: "User ID and Other User ID are required" },
        { status: 400 },
      );
    }

    // Get messages
    const messages = await sql`
      SELECT 
        m.id, m.sender_id, m.receiver_id, m.content, m.created_at, m.read,
        u.username as sender_username
      FROM messages m
      JOIN users u ON m.sender_id = u.id
      WHERE (m.sender_id = ${userId} AND m.receiver_id = ${otherUserId})
         OR (m.sender_id = ${otherUserId} AND m.receiver_id = ${userId})
      ORDER BY m.created_at DESC
      LIMIT ${limit}
    `;

    // Mark messages as read
    await sql`
      UPDATE messages
      SET read = true
      WHERE sender_id = ${otherUserId} AND receiver_id = ${userId} AND read = false
    `;

    return Response.json({ messages: messages.reverse() });
  } catch (error) {
    console.error("Conversation error:", error);
    return Response.json(
      { error: "Failed to load conversation" },
      { status: 500 },
    );
  }
}
