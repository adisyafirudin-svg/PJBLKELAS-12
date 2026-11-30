"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Bell, CheckCheck, Sparkles, DollarSign, UserCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Notification } from "@/types/database";
import { fetchNotifications, markNotificationAsRead } from "@/lib/dataStore";
import { formatDate } from "@/lib/utils";

export function NotificationDropdown() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (user) {
      loadNotifications();
    }
  }, [user]);

  const loadNotifications = async () => {
    if (!user) return;
    const data = await fetchNotifications(user.id);
    setNotifications(data);
  };

  const unreadCount = notifications.filter(n => !n.is_read).length;

  const handleItemClick = async (notif: Notification) => {
    if (!notif.is_read) {
      await markNotificationAsRead(notif.id);
      setNotifications(prev => prev.map(n => n.id === notif.id ? { ...n, is_read: true } : n));
    }
    setIsOpen(false);
  };

  const markAllRead = async () => {
    for (const notif of notifications.filter(n => !n.is_read)) {
      await markNotificationAsRead(notif.id);
    }
    setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Notifikasi"
        className="p-2 relative text-charcoal/70 dark:text-cream/70 hover:text-dustyRose hover:bg-softPink/20 rounded-full transition-colors"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-dustyRose text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div 
          className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-[#221B22] rounded-2xl shadow-2xl border border-softPink/30 py-3 animate-fade-in z-50"
          onMouseLeave={() => setIsOpen(false)}
        >
          <div className="flex items-center justify-between px-4 pb-2 border-b border-softPink/15">
            <h4 className="text-sm font-semibold text-charcoal dark:text-white flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-dustyRose" />
              Notifikasi ({unreadCount} baru)
            </h4>
            {unreadCount > 0 && (
              <button
                onClick={markAllRead}
                className="text-xs text-dustyRose hover:underline flex items-center gap-1"
              >
                <CheckCheck className="w-3.5 h-3.5" /> Tandai semua dibaca
              </button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-softPink/10">
            {notifications.length === 0 ? (
              <div className="p-6 text-center text-xs text-charcoal/50 dark:text-cream/50">
                Belum ada notifikasi saat ini.
              </div>
            ) : (
              notifications.map((notif) => (
                <Link
                  key={notif.id}
                  href={notif.link || "#"}
                  onClick={() => handleItemClick(notif)}
                  className={`flex items-start gap-3 p-3.5 hover:bg-softPink/10 transition-colors ${
                    !notif.is_read ? "bg-softPink/5 font-medium" : "opacity-80"
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-softPink/20 text-dustyRose flex items-center justify-center shrink-0 mt-0.5">
                    {notif.type === 'commission' ? (
                      <DollarSign className="w-4 h-4" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-charcoal dark:text-white truncate">
                      {notif.title}
                    </p>
                    <p className="text-xs text-charcoal/70 dark:text-cream/70 line-clamp-2 mt-0.5">
                      {notif.message}
                    </p>
                    <span className="text-[10px] text-charcoal/40 dark:text-cream/40 mt-1 block">
                      {formatDate(notif.created_at)}
                    </span>
                  </div>
                  {!notif.is_read && (
                    <span className="w-2 h-2 rounded-full bg-dustyRose shrink-0 mt-2" />
                  )}
                </Link>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
