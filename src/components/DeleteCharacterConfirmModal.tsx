import React from 'react';
export const DeleteCharacterConfirmModal: React.FC<any> = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-rose-500/40 p-6 rounded-2xl max-w-sm w-full flex flex-col gap-4 text-slate-100">
        <h3 className="text-base font-bold text-rose-300">Xác Nhận Xóa Nhân Vật</h3>
        <p className="text-xs text-slate-400">Hành động này không thể hoàn tác. Dữ liệu nhân vật sẽ bị xóa vĩnh viễn.</p>
        <div className="flex gap-2 justify-end pt-2">
          <button type="button" onClick={onClose} className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs">Hủy</button>
          <button type="button" onClick={onConfirm} className="px-3 py-1.5 rounded-lg bg-rose-600 text-xs font-bold">Xóa Nhân Vật</button>
        </div>
      </div>
    </div>
  );
};
