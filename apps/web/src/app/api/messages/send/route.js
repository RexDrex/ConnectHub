import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const { senderId, receiverId, content } = await request.json();

    if (!senderId || !receiverId || !content) {
      return Response.json(
        { error: "Sender ID, Receiver ID, and content are required" },
        { status: 400 },
      );
    }

    const result = await sql`
      INSERT INTO messages (sender_id, receiver_id, content)
      VALUES (${senderId}, ${receiverId}, ${content})
      RETURNING id, sender_id, receiver_id, content, created_at, read
    `;

    return Response.json({ message: result[0] }, { status: 201 });
  } catch (error) {
    console.error("Send message error:", error);
    return Response.json({ error: "Failed to send message" }, { status: 500 });
  }
}
