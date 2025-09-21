"use client";

import DetailContent from "@/app/components/DetailContent";
import { useParams } from "next/navigation";

const DetailPage = () => {
  const params = useParams();
  return (
    <div>
      <DetailContent id={Number(params.id)} />
    </div>
  );
};

export default DetailPage;
