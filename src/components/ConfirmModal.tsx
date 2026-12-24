import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { AppLanguage } from '../types/cultivation';

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  isDestructive?: boolean;
  language?: AppLanguage;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel,
  isDestructive = false,
  language = 'vi'
}) => {
  if (!isOpen) return null;

  const cancelText = language === 'vi' ? 'Hủy' : language === 'de' ? 'Abbrechen' : 'Cancel';
  const okText = confirmLabel || (language === 'vi' ? 'Xác nhận' : language === 'de' ? 'Bestätigen' : 'Confirm');

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-sm rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl p-6 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            {isDestructive && (
              <div className="p-2 rounded-lg bg-rose-500/15 text-rose-400">
                <AlertTriangle className="w-4 h-4" />
              </div>
            )}
            <h3 className={`font-serif text-base font-bold ${isDestructive ? 'text-rose-200' : 'text-amber-200'}`}>
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">{message}</p>

        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 font-semibold cursor-pointer"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
              isDestructive
                ? 'bg-rose-600 hover:bg-rose-500 text-white'
                : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
            }`}
          >
            {okText}
          </button>
        </div>
      </div>
    </div>
  );
};
