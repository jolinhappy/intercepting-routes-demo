import { RECORDS } from "@/app/lib/record";
import { NextResponse } from "next/server";

// GET /api/records/:id
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const num = Number(id);
  if (!Number.isInteger(num)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  const record = RECORDS.find((r) => r.id === num);
  if (!record) {
    return NextResponse.json(
      { error: `Record with id ${num} not found` },
      { status: 404 }
    );
  }

  return NextResponse.json(record);
}
