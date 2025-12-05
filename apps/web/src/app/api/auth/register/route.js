import sql from "@/app/api/utils/sql";
import { hash } from "argon2";

export async function POST(request) {
  try {
    const { email, username, password } = await request.json();

    if (!email || !username || !password) {
      return Response.json(
        { error: "Email, username, and password are required" },
        { status: 400 },
      );
    }

    // Validate username format
    if (!/^[a-zA-Z0-9_]{3,50}$/.test(username)) {
      return Response.json(
        {
          error:
            "Username must be 3-50 characters and contain only letters, numbers, and underscores",
        },
        { status: 400 },
      );
    }

    // Hash password
    const passwordHash = await hash(password);

    // Create user
    const result = await sql`
      INSERT INTO users (email, username, password_hash)
      VALUES (${email}, ${username}, ${passwordHash})
      RETURNING id, email, username, profile_pic_url, bio, created_at
    `;

    if (result.length === 0) {
      return Response.json({ error: "Failed to create user" }, { status: 500 });
    }

    return Response.json({ user: result[0] }, { status: 201 });
  } catch (error) {
    console.error("Registration error:", error);

    if (error.message.includes("unique")) {
      return Response.json(
        { error: "Email or username already exists" },
        { status: 409 },
      );
    }

    return Response.json({ error: "Registration failed" }, { status: 500 });
  }
}
