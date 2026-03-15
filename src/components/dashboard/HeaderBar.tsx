import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, Search, ChevronDown, X, Check } from "lucide-react";
import { NOTIFICATIONS } from "./data";

interface HeaderBarProps {
  title: string;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({ title }) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center px-6 gap-4 flex-shrink-0 relative z-30">
      {/* Page Title */}
      <h1
        className="text-xl font-bold text-[#0F2044] mr-auto"
        style={{ fontFamily: "Syne, sans-serif" }}
      >
        {title}
      </h1>

      {/* Search */}
      <div className="relative hidden md:flex items-center">
        <Search
          size={16}
          className="absolute left-3 text-gray-400 pointer-events-none"
        />
        <input
          type="text"
          placeholder="Search scholars, events…"
          className="pl-9 pr-4 py-2 text-sm bg-[#F4F6FB] border border-gray-200 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-[#0F2044]/20 focus:border-[#0F2044]/40 transition-all placeholder:text-gray-400"
          style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
        />
      </div>

      {/* Notification Bell */}
      <div className="relative">
        <button
          onClick={() => {
            setNotifOpen(!notifOpen);
            setProfileOpen(false);
          }}
          className="relative p-2 rounded-lg hover:bg-[#F4F6FB] transition-colors text-gray-500 hover:text-[#0F2044]"
        >
          <Bell size={20} />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-[#F59E0B] text-[#0F2044] text-[10px] font-bold rounded-full flex items-center justify-center leading-none">
              {unreadCount}
            </span>
          )}
        </button>

        <AnimatePresence>
          {notifOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-full mt-2 w-[360px] bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <span
                  className="font-semibold text-[#0F2044] text-sm"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  Notifications
                </span>
                <button
                  onClick={markAllRead}
                  className="text-xs text-[#0D9488] hover:text-[#0D9488]/80 font-medium flex items-center gap-1 transition-colors"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  <Check size={12} />
                  Mark all read
                </button>
              </div>
              <div className="max-h-[340px] overflow-y-auto divide-y divide-gray-50">
                {notifications.length === 0 ? (
                  <div className="py-8 text-center text-gray-400 text-sm">
                    No notifications
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`flex items-start gap-3 px-4 py-3 transition-colors hover:bg-[#F4F6FB] ${
                        !n.read ? "bg-amber-50/40" : ""
                      }`}
                    >
                      <div
                        className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                          !n.read ? "bg-[#F59E0B]" : "bg-gray-200"
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-sm font-medium ${
                            !n.read ? "text-[#0F2044]" : "text-gray-600"
                          }`}
                          style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                        >
                          {n.title}
                        </p>
                        <p
                          className="text-xs text-gray-400 mt-0.5 truncate"
                          style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                        >
                          {n.description}
                        </p>
                        <p
                          className="text-xs text-gray-300 mt-1"
                          style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                        >
                          {n.time}
                        </p>
                      </div>
                      <button
                        onClick={() => dismissNotification(n.id)}
                        className="text-gray-300 hover:text-gray-500 flex-shrink-0 mt-1 transition-colors"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Admin Avatar */}
      <div className="relative">
        <button
          onClick={() => {
            setProfileOpen(!profileOpen);
            setNotifOpen(false);
          }}
          className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg hover:bg-[#F4F6FB] transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-[#0F2044] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            AA
          </div>
          <div className="hidden md:block text-left">
            <p
              className="text-sm font-semibold text-[#0F2044] leading-tight"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Admin User
            </p>
            <p
              className="text-xs text-gray-400 leading-tight"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Administrator
            </p>
          </div>
          <ChevronDown size={14} className="text-gray-400 hidden md:block" />
        </button>

        <AnimatePresence>
          {profileOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 overflow-hidden"
            >
              {["Profile Settings", "System Settings", "Help & Support", "Sign Out"].map(
                (item) => (
                  <button
                    key={item}
                    className={`w-full text-left px-4 py-2 text-sm transition-colors hover:bg-[#F4F6FB] ${
                      item === "Sign Out"
                        ? "text-red-500 font-medium mt-1 border-t border-gray-100 pt-2"
                        : "text-gray-700"
                    }`}
                    style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                  >
                    {item}
                  </button>
                )
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Click outside overlay */}
      {(notifOpen || profileOpen) && (
        <div
          className="fixed inset-0 z-[-1]"
          onClick={() => {
            setNotifOpen(false);
            setProfileOpen(false);
          }}
        />
      )}
    </header>
  );
};
