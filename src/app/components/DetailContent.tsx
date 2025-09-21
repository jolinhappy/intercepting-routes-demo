"use client";

import { useListItem } from "../hooks/useListItem";

const DetailContent = ({ id }: { id: number }) => {
  const { data, loading, error } = useListItem(id);
  return !loading && data ? (
    <div>
      <h2 className="text-2xl font-bold">Detail Content</h2>
      <p>Name: {data?.name}</p>
      <p>Gender: {data?.gender}</p>
      <p>Age: {data?.age}</p>
    </div>
  ) : (
    <div>Loading....</div>
  );
};

export default DetailContent;
