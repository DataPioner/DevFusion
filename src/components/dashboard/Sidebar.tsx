import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  FileText,
  Award,
  BarChart3,
  GraduationCap,
  Handshake,
  Megaphone,
  ChevronLeft,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import { NAV_ITEMS } from "./data";

const ICON_MAP: Record<string, LucideIcon> = {
  LayoutDashboard,
  Users,
  FileText,
  Award,
  BarChart3,
  GraduationCap,
  Handshake,
  Megaphone,
};

interface SidebarProps {
  activeModule: string;
  onNavigate: (id: string, path: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeModule, onNavigate }) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="relative flex flex-col flex-shrink-0 h-screen bg-[#0F2044] overflow-hidden"
      style={{
        backgroundImage: `repeating-linear-gradient(
          -45deg,
          transparent,
          transparent 20px,
          rgba(255,255,255,0.015) 20px,
          rgba(255,255,255,0.015) 21px
        )`,
      }}
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-white/10 flex-shrink-0">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-[#F59E0B] flex items-center justify-center flex-shrink-0">
            <Award size={16} className="text-[#0F2044]" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden whitespace-nowrap"
              >
                <span
                  className="font-bold text-white text-sm leading-tight block"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  ScholarAdmin
                </span>
                <span
                  className="text-white/40 text-xs block"
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  Management System
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 py-4 overflow-y-auto overflow-x-hidden">
        <div className="space-y-1 px-2">
          {NAV_ITEMS.map((item, i) => {
            const Icon = ICON_MAP[item.iconName];
            const isActive = activeModule === item.id;
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04, duration: 0.3 }}
                onClick={() => onNavigate(item.id, item.path)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-150 group relative
                  ${isActive
                    ? "bg-white/10 text-white"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                  }
                `}
                title={collapsed ? item.label : undefined}
              >
                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-[#F59E0B] rounded-r-full"
                  />
                )}
                {Icon && (
                  <Icon
                    size={18}
                    className={`flex-shrink-0 ${isActive ? "text-[#F59E0B]" : ""}`}
                  />
                )}
                <AnimatePresence>
                  {!collapsed && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center justify-between flex-1 overflow-hidden"
                    >
                      <span
                        className="text-sm font-medium whitespace-nowrap"
                        style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                      >
                        {item.label}
                      </span>
                      {item.badge != null && item.badge > 0 && (
                        <span className="ml-auto bg-[#F59E0B] text-[#0F2044] text-xs font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                          {item.badge}
                        </span>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
                {/* Badge in collapsed mode */}
                {collapsed && item.badge != null && item.badge > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#F59E0B] rounded-full" />
                )}
              </motion.button>
            );
          })}
        </div>
      </nav>

      {/* Collapse toggle */}
      <div className="p-2 border-t border-white/10">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center py-2 text-white/40 hover:text-white transition-colors rounded-lg hover:bg-white/5"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>
    </motion.aside>
  );
};
