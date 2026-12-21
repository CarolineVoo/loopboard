import type React from "react";
import "./ConfirmModal.css";
import Button from "../Button/Button";

interface ConfirmModalProps {
  isOpen: boolean;
  title?: string;
  confirmLabel: string;
  cancelLabel: string;
  children?: React.ReactNode;
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmModal({
  isOpen,
  title,
  confirmLabel,
  cancelLabel,
  children,
  onConfirm,
  onCancel
}: ConfirmModalProps) {
  return (
    <>
      {isOpen && (
        <div className="confirm-modal">
          <div className="box">
            {title && <h2>{title}</h2>}
            <div className="content">{children}</div>
            <div className="footer">
              <Button variant="secondary" className="btn-modal" onClick={onCancel}>
                {cancelLabel}
              </Button>
              <Button className="btn-modal" onClick={onConfirm}>{confirmLabel}</Button>
            </div>
          </div>
          <div className="overlay"></div>
        </div>
      )}
    </>
  );
}

export default ConfirmModal;
