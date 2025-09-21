export type RecordItem = {
  id: number;
  name: string;
  createdAt: string;
  age: number;
  gender: string;
};

// 造 30 筆假資料
const baseDate = Date.now();
export const RECORDS: RecordItem[] = Array.from({ length: 30 }).map((_, i) => {
  const n = i + 1;
  return {
    id: i,
    name: ["Alice", "Bob", "Carol", "David"][i % 4] + " " + n,
    createdAt: new Date(baseDate - n * 86400000).toISOString(),
    age: (n * 13) % 97, // 0~96
    gender: ["Male", "Female"][n % 2],
  };
});
