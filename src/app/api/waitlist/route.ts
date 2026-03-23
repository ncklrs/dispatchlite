import { NextResponse } from "next/server";
import { put, list } from "@vercel/blob";

interface WaitlistEntry {
  email: string;
  trade: string;
  joinedAt: string;
}

const BLOB_PATH = "waitlist.json";

async function readWaitlist(): Promise<WaitlistEntry[]> {
  try {
    const { blobs } = await list({ prefix: BLOB_PATH });
    if (blobs.length === 0) return [];
    const response = await fetch(blobs[0].url);
    return (await response.json()) as WaitlistEntry[];
  } catch {
    return [];
  }
}

async function writeWaitlist(entries: WaitlistEntry[]): Promise<void> {
  await put(BLOB_PATH, JSON.stringify(entries, null, 2), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
  });
}

export async function GET() {
  const entries = await readWaitlist();
  return NextResponse.json({ count: entries.length });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, trade } = body;

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid email is required." },
        { status: 400 }
      );
    }

    if (!trade || typeof trade !== "string") {
      return NextResponse.json(
        { error: "Trade selection is required." },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();
    const entries = await readWaitlist();

    const existingIndex = entries.findIndex(
      (entry) => entry.email === normalizedEmail
    );

    if (existingIndex !== -1) {
      return NextResponse.json({
        success: true,
        message: "You're already on the list!",
        position: existingIndex + 1,
        count: entries.length,
      });
    }

    entries.push({
      email: normalizedEmail,
      trade,
      joinedAt: new Date().toISOString(),
    });

    await writeWaitlist(entries);

    return NextResponse.json({
      success: true,
      message: "You're on the list. We'll email you when we launch.",
      position: entries.length,
      count: entries.length,
    });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Try again." },
      { status: 500 }
    );
  }
}
