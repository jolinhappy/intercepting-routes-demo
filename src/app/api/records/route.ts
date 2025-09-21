import { RECORDS } from "@/app/lib/record";
import { NextResponse } from "next/server";

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

export async function POST(req: Request) {
  // 模擬網路延遲
  await sleep(400);

  const {
    name = "",
    page = 1,
    pageSize = 10,
  }: { name?: string; page?: number; pageSize?: number } = await req
    .json()
    .catch(() => ({}));

  let rows = RECORDS;

  // 只有 name 篩選
  if (name?.trim()) {
    const q = name.trim().toLowerCase();
    rows = rows.filter((r) => r.name.toLowerCase().includes(q));
  }

  const total = rows.length;
  const start = (page - 1) * pageSize;
  const items = rows.slice(start, start + pageSize);

  return NextResponse.json({ items, total, page, pageSize });
}
