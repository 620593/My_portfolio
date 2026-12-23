import { motion } from 'motion/react';
import { useSiteMotion } from './Motion';
import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
  className?: string;
}

export function Modal({ title, onClose, children, className = '' }: ModalProps) {
  const { enabled } = useSiteMotion();
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    dialog.querySelector<HTMLInputElement>('[data-initial-focus]')?.focus();
    return () => dialog.close();
  }, []);
  return (
    <motion.dialog ref={ref} initial={enabled ? { opacity: 0.6, scale: 0.965, y: 16 } : false}
      animate={{ opacity: 1, scale: 1, y: 0 }} className={className} aria-labelledby="dialog-title" onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="modal-inner">
        <div className="modal-title">
          <h2 id="dialog-title">{title}</h2>
          <button className="icon" onClick={onClose} aria-label="Close"><X /></button>
        </div>
        {children}
      </div>
    </motion.dialog>
  );
}
