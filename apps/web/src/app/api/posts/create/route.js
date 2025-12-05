import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const { userId, content, imageUrl } = await request.json();

    if (!userId) {
      return Response.json({ error: "User ID is required" }, { status: 400 });
    }

    if (!content && !imageUrl) {
      return Response.json(
        { error: "Either content or image is required" },
        { status: 400 },
      );
    }

    const result = await sql`
      INSERT INTO posts (user_id, content, image_url)
      VALUES (${userId}, ${content || null}, ${imageUrl || null})
      RETURNING id, user_id, content, image_url, created_at
    `;

    return Response.json({ post: result[0] }, { status: 201 });
  } catch (error) {
    console.error("Post creation error:", error);
    return Response.json({ error: "Failed to create post" }, { status: 500 });
  }
}
