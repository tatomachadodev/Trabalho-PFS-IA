import { toast } from "react-toastify";

import { Button } from "../ui/Button";

type ConfirmToastOptions = {
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
};

export function confirmToast({ message, confirmLabel = "Confirmar", cancelLabel = "Cancelar", onConfirm }: ConfirmToastOptions): void {
  const toastId = toast.info(
    <div className="space-y-3">
      <p className="text-sm font-medium">{message}</p>
      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={() => toast.dismiss(toastId)}>
          {cancelLabel}
        </Button>
        <Button
          type="button"
          variant="danger"
          onClick={() => {
            toast.dismiss(toastId);
            onConfirm();
          }}
        >
          {confirmLabel}
        </Button>
      </div>
    </div>,
    { autoClose: false, closeOnClick: false },
  );
}
