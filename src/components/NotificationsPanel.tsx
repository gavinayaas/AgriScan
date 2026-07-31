import React from 'react';
import { Bell, X, Check, CloudSun, AlertTriangle, Sprout, ShieldAlert, Trash2, CheckCircle2 } from 'lucide-react';
import { NotificationItem } from '../types';

interface NotificationsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onMarkAllAsRead: () => void;
  onMarkAsRead?: (id: string) => void;
  onDeleteNotification?: (id: string) => void;
  onClearAll?: () => void;
}

export const NotificationsPanel: React.FC<NotificationsPanelProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllAsRead,
  onMarkAsRead,
  onDeleteNotification,
  onClearAll
}) => {
  if (!isOpen) return null;

  const unreadCount = (notifications || []).filter((n) => !n.isRead).length;

  return (
    <div className="fixed inset-0 z-50 flex justify-end p-4 bg-emerald-950/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-emerald-100 flex flex-col h-full max-h-[90vh] overflow-hidden my-auto relative">
        {/* Header */}
        <div className="p-5 bg-emerald-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-emerald-400" />
            <h3 className="font-extrabold text-base">Farm Alerts & Notifications</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-emerald-800/80 text-emerald-200 hover:text-white hover:bg-emerald-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Bar */}
        <div className="px-5 py-2.5 bg-emerald-50 border-b border-emerald-100 flex items-center justify-between text-xs">
          <span className="font-bold text-emerald-950 flex items-center gap-1.5">
            {unreadCount > 0 ? (
              <>
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping inline-block" />
                <span>{unreadCount} unread alert{unreadCount > 1 ? 's' : ''}</span>
              </>
            ) : (
              <span className="text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>All notifications read</span>
              </span>
            )}
          </span>

          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <button
                onClick={onMarkAllAsRead}
                className="text-emerald-700 hover:text-emerald-950 font-bold flex items-center gap-1 bg-emerald-100/80 hover:bg-emerald-200 px-2.5 py-1 rounded-lg transition-colors"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Mark all read</span>
              </button>
            )}
            {notifications.length > 0 && onClearAll && (
              <button
                onClick={onClearAll}
                className="text-slate-500 hover:text-red-700 font-medium text-[11px] hover:underline"
              >
                Clear all
              </button>
            )}
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-emerald-50/20">
          {notifications.length === 0 ? (
            <div className="py-12 text-center text-slate-500 space-y-2">
              <Bell className="w-8 h-8 text-emerald-300 mx-auto" />
              <p className="text-xs font-bold text-slate-700">No Notifications</p>
              <p className="text-[11px] text-slate-500">You're all caught up with farm risk alerts and scan reports.</p>
            </div>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                onClick={() => !n.isRead && onMarkAsRead?.(n.id)}
                className={`p-4 rounded-2xl border text-xs transition-all relative group cursor-pointer ${
                  n.isRead
                    ? 'bg-white border-emerald-100 text-slate-700 opacity-80'
                    : 'bg-emerald-50/90 border-emerald-300 text-emerald-950 shadow-sm hover:border-emerald-400'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2 font-extrabold text-emerald-950 pr-6">
                    {n.type === 'weather' && <CloudSun className="w-4 h-4 text-amber-500 shrink-0" />}
                    {n.type === 'outbreak' && <AlertTriangle className="w-4 h-4 text-red-500 shrink-0" />}
                    {n.type === 'care' && <Sprout className="w-4 h-4 text-emerald-600 shrink-0" />}
                    <span className="leading-snug">{n.title}</span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[10px] text-emerald-700 font-semibold">{n.createdAt}</span>
                    {onDeleteNotification && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteNotification(n.id);
                        }}
                        className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-600 transition-opacity rounded-md hover:bg-red-50"
                        title="Delete notification"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <p className="text-slate-700 leading-relaxed text-[11px]">{n.message}</p>

                {!n.isRead && (
                  <div className="mt-2.5 flex items-center justify-between text-[10px] text-emerald-700 font-bold border-t border-emerald-200/60 pt-2">
                    <span className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                      Unread Alert
                    </span>
                    <span className="text-emerald-800 hover:underline">Click to mark read →</span>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

