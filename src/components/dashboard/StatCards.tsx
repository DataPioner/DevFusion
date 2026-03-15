import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  School,
  Users,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { STAT_CARDS } from "./data";

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>> = {
  GraduationCap,
  BookOpen,
  School,
  Users,
};

interface StatCardsProps {
  onCardClick: (path: string) => void;
}

export const StatCards: React.FC<StatCardsProps> = ({ onCardClick }) => {
  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-5">
      {STAT_CARDS.map((card, i) => {
        const Icon = ICON_MAP[card.iconName];
        const isPositive = card.trend >= 0;

        return (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4, ease: "easeOut" }}
            onClick={() => onCardClick(card.path)}
            className="bg-white rounded-xl cursor-pointer group relative overflow-hidden"
            style={{
              boxShadow:
                "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.8)",
              border: "1px solid rgba(0,0,0,0.06)",
            }}
            whileHover={{
              y: -3,
              boxShadow:
                "0 4px 12px rgba(0,0,0,0.1), 0 12px 32px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.8)",
              transition: { duration: 0.15, ease: "easeOut" },
            }}
          >
            {/* Top color accent */}
            <div
              className="absolute top-0 left-0 right-0 h-0.5"
              style={{ backgroundColor: card.accentColor }}
            />

            <div className="p-5">
              {/* Icon */}
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                style={{ backgroundColor: card.lightBg }}
              >
                {Icon && (
                  <Icon
                    size={20}
                    style={{ color: card.accentColor }}
                  />
                )}
              </div>

              {/* Value */}
              <div
                className="text-5xl font-bold text-[#0F2044] leading-none mb-1"
                style={{ fontFamily: "JetBrains Mono, monospace" }}
              >
                {card.value.toLocaleString()}
              </div>

              {/* Label */}
              <p
                className="text-sm text-gray-500 font-medium mt-2 leading-tight"
                style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
              >
                {card.label}
              </p>

              {/* Trend */}
              <div className="flex items-center gap-1.5 mt-3">
                <div
                  className={`flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
                    isPositive
                      ? "bg-emerald-50 text-emerald-600"
                      : "bg-red-50 text-red-500"
                  }`}
                  style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                >
                  {isPositive ? (
                    <TrendingUp size={11} />
                  ) : (
                    <TrendingDown size={11} />
                  )}
                  {isPositive ? "+" : ""}
                  {card.trend} {card.trendLabel}
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
