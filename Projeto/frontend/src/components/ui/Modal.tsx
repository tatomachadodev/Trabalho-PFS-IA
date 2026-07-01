import { animated, useTransition } from "@react-spring/web";
import type { ReactNode } from "react";
import { FiX } from "react-icons/fi";

import { Button } from "./Button";

type ModalProps = {
  isOpen: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
};

export function Modal({ isOpen, title, children, onClose }: ModalProps): JSX.Element | null {
  const transitions = useTransition(isOpen, {
    from: { opacity: 0, transform: "scale(0.98)" },
    enter: { opacity: 1, transform: "scale(1)" },
    leave: { opacity: 0, transform: "scale(0.98)" },
    config: { tension: 280, friction: 24 },
  });

  return transitions(
    (style, item) =>
      item ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <animated.div style={style} className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 id="modal-title" className="text-lg font-semibold text-slate-950 dark:text-white">{title}</h2>
              <Button type="button" variant="icon" onClick={onClose} aria-label="Fechar modal">
                <FiX className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
            {children}
          </animated.div>
        </div>
      ) : null,
  );
}
