import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/config/db";
import { projectTable, chatTable, frameTable } from "@/config/schema";

export async function POST(req: NextRequest) {
  try {
    const { projectId, frameId, messages } = await req.json();
    const user = await currentUser();

    // 🧠 Validate user
    if (!user?.primaryEmailAddress?.emailAddress) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 🧠 Validate input
    if (!projectId || !frameId || !messages) {
      return NextResponse.json({ error: "Missing data" }, { status: 400 });
    }

    // ✅ create project
    await db.insert(projectTable).values({
      projectId,
      createdBy: user.primaryEmailAddress.emailAddress,
    });

    // ✅ create frame
    await db.insert(frameTable).values({
      frameId,
      projectId,
    });

    // ✅ save user chat message
    await db.insert(chatTable).values({
      chatMessage: messages,
      createdBy: user.primaryEmailAddress.emailAddress,
    });

    // ✅ success response
    return NextResponse.json(
      { success: true, projectId, frameId, messages },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error in POST /api/projects:", error.message || error);
    return NextResponse.json(
      { error: "Internal Server Error", details: error.message || error },
      { status: 500 }
    );
  }
}
