
import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const filePath = path.join(
      process.cwd(),
      "content",
      "letter.md"
    );

    const content = await readFile(filePath, "utf-8");

    return NextResponse.json({ content });
  } catch {
    return NextResponse.json(
      { error: "편지를 불러오지 못했어요." },
      { status: 500 }
    );
  }
}
