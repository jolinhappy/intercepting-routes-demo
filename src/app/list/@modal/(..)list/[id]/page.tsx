"use client";
import DetailContent from "@/app/components/DetailContent";
import Modal from "@/app/components/Modal";
import { useParams, useRouter } from "next/navigation";

const DetailModal = () => {
  const router = useRouter();
  const params = useParams();

  return (
    <Modal
      modalTitle="Detail"
      onClose={() => {
        router.back();
      }}
    >
      <DetailContent id={Number(params.id)} />
    </Modal>
  );
};

export default DetailModal;
