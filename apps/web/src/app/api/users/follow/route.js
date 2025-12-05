import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const { followerId, followeeId } = await request.json();

    if (!followerId || !followeeId) {
      return Response.json(
        { error: "Follower ID and Followee ID are required" },
        { status: 400 },
      );
    }

    if (followerId === followeeId) {
      return Response.json(
        { error: "Cannot follow yourself" },
        { status: 400 },
      );
    }

    // Check if already following
    const existing = await sql`
      SELECT 1 FROM follows 
      WHERE follower_id = ${followerId} AND followee_id = ${followeeId}
    `;

    if (existing.length > 0) {
      // Unfollow
      await sql`
        DELETE FROM follows 
        WHERE follower_id = ${followerId} AND followee_id = ${followeeId}
      `;
      return Response.json({ following: false });
    } else {
      // Follow
      await sql`
        INSERT INTO follows (follower_id, followee_id)
        VALUES (${followerId}, ${followeeId})
      `;
      return Response.json({ following: true });
    }
  } catch (error) {
    console.error("Follow error:", error);
    return Response.json({ error: "Failed to toggle follow" }, { status: 500 });
  }
}
