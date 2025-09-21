"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { RecordItem } from "../lib/record";

type ApiResponse = {
  items: RecordItem[];
  total: number;
  page: number;
  pageSize: number;
};

// 簡易 debounce hook
function useDebounced<T>(value: T, delay = 300) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return v;
}

const ListPage = () => {
  const [name, setName] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const debouncedName = useDebounced(name, 300);

  // 篩選條件變動時回到第一頁
  useEffect(() => {
    setPage(1);
  }, [debouncedName, pageSize]);

  const body = useMemo(
    () => ({ name: debouncedName, page, pageSize }),
    [debouncedName, page, pageSize]
  );

  useEffect(() => {
    let aborted = false;
    (async () => {
      setLoading(true);
      setErr(null);
      try {
        const res = await fetch("/api/records", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = (await res.json()) as ApiResponse;
        if (!aborted) setData(json);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (e: any) {
        if (!aborted) setErr(e?.message ?? "Unknown error");
      } finally {
        if (!aborted) setLoading(false);
      }
    })();
    return () => {
      aborted = true;
    };
  }, [body]);

  const total = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="mx-auto max-w-5xl p-6">
      <h1 className="mb-4 text-2xl font-semibold">List</h1>

      {/* Filter */}
      <div className="mb-4 rounded-2xl border p-4">
        <label className="mb-1 block text-sm text-gray-600">
          Filter by name
        </label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type a name…"
          className="w-full rounded-xl border px-3 py-2 outline-none"
        />
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border">
        <table className="min-w-full border-collapse">
          <thead className="bg-gray-50">
            <tr className="text-left text-sm text-gray-600">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Gender</th>
              <th className="px-4 py-3">Created At</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(pageSize)].map((_, i) => (
                <tr key={i} className="animate-pulse border-t">
                  <td className="px-4 py-3">
                    <div className="h-4 w-40 rounded bg-gray-200" />
                  </td>
                  <td className="px-4 py-3">
                    <div className="h-4 w-32 rounded bg-gray-200" />
                  </td>
                  <td className="px-4 py-3">
                    <div className="h-4 w-12 rounded bg-gray-200" />
                  </td>
                  <td className="px-4 py-3">
                    <div className="h-4 w-12 rounded bg-gray-200" />
                  </td>
                </tr>
              ))
            ) : err ? (
              <tr>
                <td colSpan={3} className="px-4 py-6 text-red-600">
                  {err}
                </td>
              </tr>
            ) : data && data.items.length ? (
              data.items.map((r, idx) => (
                <tr key={idx} className="border-t text-sm">
                  <td className="px-4 py-3">{r.name}</td>
                  <td className="px-4 py-3">{r.gender}</td>
                  <td className="px-4 py-3">
                    {new Date(r.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/list/${r.id}`}
                      className="text-blue-600 hover:underline"
                    >
                      Detail
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="px-4 py-6 text-gray-500">
                  No results
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Total: <span className="font-medium">{total}</span>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            className="rounded-xl border px-3 py-2"
          >
            {[5, 10, 20, 50].map((n) => (
              <option key={n} value={n}>
                {n} / page
              </option>
            ))}
          </select>
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1 || loading}
            className="rounded-xl border px-3 py-2 disabled:opacity-50"
          >
            Prev
          </button>
          <span className="text-sm text-gray-700">
            {page} / {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages || loading}
            className="rounded-xl border px-3 py-2 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default ListPage;
