'use client';

import React from 'react';
import { cn } from '@/common/utils';

type ModalProps = {
  open: boolean;
  title?: string;
  onClose: () => void;
  children?: React.ReactNode;
  footer?: React.ReactNode;
};

export const Modal = ({ open, title, onClose, children, footer }: ModalProps) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className={cn('relative z-10 w-full max-w-lg rounded-md bg-white p-6 shadow-lg')}>
        {title && <h3 className="text-lg font-semibold mb-4">{title}</h3>}
        <div className="mb-4">{children}</div>
        <div className="flex justify-end gap-2">{footer}</div>
      </div>
    </div>
  );
};

export default Modal;
