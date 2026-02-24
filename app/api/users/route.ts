import { db } from "@/config/db";
import { usersTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const user = await currentUser();

    // Check if Clerk user exists
    if (!user || !user.primaryEmailAddress?.emailAddress) {
      return NextResponse.json(
        { error: "User not authenticated or missing email" },
        { status: 401 }
      );
    }

    // Query database for existing user
    const userResult = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, user.primaryEmailAddress.emailAddress));

    // If user doesn't exist, insert a new record
    if (userResult.length === 0) {
      const data = {
        name: user.fullName ?? "NA",
        email: user.primaryEmailAddress.emailAddress,
        credits: 2,
      };

      await db.insert(usersTable).values(data);
      return NextResponse.json({ user: data }, { status: 201 });
    }

    // If user exists, return the existing record
    return NextResponse.json({ user: userResult[0] }, { status: 200 });
  } catch (error) {
    console.error("Error creating user:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
