import { useEffect, useRef, useState } from "react";
import { RecordItem } from "../lib/record";

export const useListItem = (id?: string | number) => {
  const [data, setData] = useState<RecordItem | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const acRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (id === undefined || id === null || id === "") {
      setData(null);
      return;
    }

    acRef.current?.abort();
    const ac = new AbortController();
    acRef.current = ac;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/records/${id}`, {
          cache: "no-store",
          signal: ac.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json: RecordItem = await res.json();
        setData(json);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (e: any) {
        if (e.name === "AbortError") return;
        setError(e?.message ?? "fetch error");
      } finally {
        if (!ac.signal.aborted) setLoading(false);
      }
    })();

    return () => ac.abort();
  }, [id]);

  return { data, loading, error };
};
