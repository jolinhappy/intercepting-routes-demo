"use client";

interface Props {
  onClose: () => void;
  onConfirm?: () => void;
  children: React.ReactNode;
  modalTitle: string;
}

export default function Modal({
  onClose,
  onConfirm,
  children,
  modalTitle,
}: Props) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-xl w-[300px]">
        <h2 className="text-lg font-bold mb-2">{modalTitle}</h2>
        <div>{children}</div>
        <div className="flex justify-end mt-4 gap-2">
          {onClose && (
            <button
              onClick={onClose}
              className="bg-gray-600 text-white rounded p-2"
            >
              關閉
            </button>
          )}
          {onConfirm && (
            <button
              onClick={onConfirm}
              className="bg-blue-600 text-white rounded p-2"
            >
              確認
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
