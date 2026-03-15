import React from "react";
import { format, isToday, isTomorrow } from "date-fns";
import { motion } from "framer-motion";
import { CalendarDays, ArrowRight } from "lucide-react";
import { MOCK_EVENTS, EVENT_CATEGORY_CONFIG } from "./data";

export const UpcomingEvents: React.FC = () => {
  const now = new Date();
  const upcoming = MOCK_EVENTS.filter((e) => e.date >= now)
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 5);

  const formatRelativeDate = (date: Date) => {
    if (isToday(date)) return "Today";
    if (isTomorrow(date)) return "Tomorrow";
    return format(date, "MMM d");
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5, duration: 0.4 }}
      className="bg-white rounded-xl flex flex-col"
      style={{
        boxShadow:
          "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.8)",
        border: "1px solid rgba(0,0,0,0.06)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <CalendarDays size={16} className="text-[#0F2044]" />
          <h3
            className="text-sm font-bold text-[#0F2044]"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Upcoming Events
          </h3>
        </div>
        <span
          className="text-xs text-gray-400 font-medium"
          style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
        >
          {upcoming.length} events
        </span>
      </div>

      {/* Events list */}
      <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
        {upcoming.length === 0 ? (
          <div className="py-8 text-center">
            <CalendarDays size={24} className="text-gray-200 mx-auto mb-2" />
            <p
              className="text-sm text-gray-400"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              No upcoming events
            </p>
          </div>
        ) : (
          upcoming.map((event, i) => {
            const config = EVENT_CATEGORY_CONFIG[event.category];
            const relDate = formatRelativeDate(event.date);
            const isUpcoming = relDate === "Today" || relDate === "Tomorrow";

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.07 }}
                className="px-4 py-3 hover:bg-[#F4F6FB]/60 transition-colors cursor-pointer group"
              >
                <div className="flex items-start gap-3">
                  {/* Date badge */}
                  <div
                    className={`flex-shrink-0 w-9 h-9 rounded-lg flex flex-col items-center justify-center ${
                      isUpcoming
                        ? "bg-[#0F2044] text-white"
                        : "bg-[#F4F6FB] text-[#0F2044]"
                    }`}
                  >
                    <span
                      className="text-[10px] font-semibold leading-none"
                      style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                    >
                      {format(event.date, "MMM").toUpperCase()}
                    </span>
                    <span
                      className="text-sm font-bold leading-tight"
                      style={{ fontFamily: "JetBrains Mono, monospace" }}
                    >
                      {format(event.date, "d")}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p
                      className="text-sm font-semibold text-[#0F2044] leading-tight truncate"
                      style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                    >
                      {event.title}
                    </p>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-full border ${config.bgColor} ${config.color}`}
                        style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                      >
                        <span
                          className={`w-1 h-1 rounded-full ${config.dotColor}`}
                        />
                        {config.label}
                      </span>
                      {event.time && (
                        <span
                          className="text-[10px] text-gray-400"
                          style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                        >
                          · {event.time}
                        </span>
                      )}
                    </div>
                  </div>
                  <ArrowRight
                    size={14}
                    className="text-gray-300 group-hover:text-gray-400 flex-shrink-0 mt-1 transition-colors"
                  />
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-gray-100">
        <button
          className="w-full text-center text-xs font-semibold text-[#0D9488] hover:text-[#0D9488]/80 transition-colors py-1"
          style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
        >
          View all events →
        </button>
      </div>
    </motion.div>
  );
};
