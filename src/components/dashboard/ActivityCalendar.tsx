import React, { useState } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isToday,
  addMonths,
  subMonths,
  addWeeks,
  subWeeks,
  addDays,
  subDays,
  getHours,
} from "date-fns";
import { ChevronLeft, ChevronRight, Clock, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarEvent, CalendarView, EventCategory } from "./types";
import { EVENT_CATEGORY_CONFIG, MOCK_EVENTS } from "./data";

interface EventPopoverProps {
  event: CalendarEvent;
  onClose: () => void;
}

const EventPopover: React.FC<EventPopoverProps> = ({ event, onClose }) => {
  const config = EVENT_CATEGORY_CONFIG[event.category];
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 px-4">
      <div className="absolute inset-0 bg-black/20" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.15 }}
        className="relative bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full z-10"
        style={{ border: "1px solid rgba(0,0,0,0.08)" }}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${config.bgColor} ${config.color} mb-2`}
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${config.dotColor}`}
              />
              {config.label}
            </span>
            <h3
              className="text-base font-bold text-[#0F2044]"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              {event.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 ml-2 mt-1"
          >
            ✕
          </button>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Clock size={14} />
            <span style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>
              {format(event.date, "MMMM d, yyyy")}
              {event.time && ` · ${event.time}`}
            </span>
          </div>
          {event.moduleSource && (
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <MapPin size={14} />
              <span style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>
                {event.moduleSource}
              </span>
            </div>
          )}
          {event.description && (
            <p
              className="text-sm text-gray-600 mt-3 pt-3 border-t border-gray-100"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              {event.description}
            </p>
          )}
        </div>
        <button
          className="mt-4 w-full py-2 bg-[#0F2044] text-white text-sm font-medium rounded-lg hover:bg-[#0F2044]/90 transition-colors"
          style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
          onClick={onClose}
        >
          View Details
        </button>
      </motion.div>
    </div>
  );
};

const EventChip: React.FC<{
  event: CalendarEvent;
  onClick: (e: CalendarEvent) => void;
  compact?: boolean;
}> = ({ event, onClick, compact }) => {
  const config = EVENT_CATEGORY_CONFIG[event.category];
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
      onClick={(ev) => {
        ev.stopPropagation();
        onClick(event);
      }}
      className={`w-full text-left truncate text-xs font-medium px-1.5 py-0.5 rounded border ${config.bgColor} ${config.color} leading-tight`}
      style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
      title={event.title}
    >
      {compact ? "•" : event.title}
    </motion.button>
  );
};

const HOURS = Array.from({ length: 24 }, (_, i) => i);

interface ActivityCalendarProps {
  onEventSelect?: (event: CalendarEvent) => void;
}

export const ActivityCalendar: React.FC<ActivityCalendarProps> = ({
  onEventSelect,
}) => {
  const [view, setView] = useState<CalendarView>("month");
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(
    null
  );

  const events = MOCK_EVENTS;

  const getEventsForDay = (day: Date) =>
    events.filter((e) => isSameDay(e.date, day));

  const navigate = (dir: "prev" | "next" | "today") => {
    if (dir === "today") {
      setCurrentDate(new Date());
      return;
    }
    if (view === "month") {
      setCurrentDate(
        dir === "prev" ? subMonths(currentDate, 1) : addMonths(currentDate, 1)
      );
    } else if (view === "week") {
      setCurrentDate(
        dir === "prev" ? subWeeks(currentDate, 1) : addWeeks(currentDate, 1)
      );
    } else {
      setCurrentDate(
        dir === "prev" ? subDays(currentDate, 1) : addDays(currentDate, 1)
      );
    }
  };

  const getTitle = () => {
    if (view === "month") return format(currentDate, "MMMM yyyy");
    if (view === "week") {
      const start = startOfWeek(currentDate, { weekStartsOn: 0 });
      const end = endOfWeek(currentDate, { weekStartsOn: 0 });
      return `${format(start, "MMM d")} – ${format(end, "MMM d, yyyy")}`;
    }
    return format(currentDate, "EEEE, MMMM d, yyyy");
  };

  const renderMonthView = () => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const calStart = startOfWeek(monthStart, { weekStartsOn: 0 });
    const calEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
    const days = eachDayOfInterval({ start: calStart, end: calEnd });
    const weeks: Date[][] = [];
    for (let i = 0; i < days.length; i += 7) {
      weeks.push(days.slice(i, i + 7));
    }

    return (
      <div className="flex-1 flex flex-col min-h-0">
        {/* Day headers */}
        <div className="grid grid-cols-7 border-b border-gray-100">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div
              key={d}
              className="py-2 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              {d}
            </div>
          ))}
        </div>
        {/* Calendar grid */}
        <div className="flex-1 grid" style={{ gridTemplateRows: `repeat(${weeks.length}, 1fr)` }}>
          {weeks.map((week, wi) => (
            <div key={wi} className="grid grid-cols-7 border-b border-gray-50 last:border-0">
              {week.map((day, di) => {
                const dayEvents = getEventsForDay(day);
                const inMonth = isSameMonth(day, currentDate);
                const todayDay = isToday(day);
                return (
                  <div
                    key={di}
                    className={`min-h-[90px] p-1.5 border-r border-gray-50 last:border-0 ${
                      !inMonth ? "bg-gray-50/50" : di % 2 === 0 ? "bg-white" : "bg-[#F4F6FB]/30"
                    }`}
                  >
                    <div className="flex items-center justify-end mb-1">
                      <span
                        className={`w-6 h-6 flex items-center justify-center text-xs rounded-full font-medium ${
                          todayDay
                            ? "bg-[#0F2044] text-white font-bold"
                            : !inMonth
                            ? "text-gray-300"
                            : "text-gray-600"
                        }`}
                        style={{ fontFamily: "JetBrains Mono, monospace" }}
                      >
                        {format(day, "d")}
                      </span>
                    </div>
                    <div className="space-y-0.5">
                      {dayEvents.slice(0, 2).map((ev) => (
                        <EventChip
                          key={ev.id}
                          event={ev}
                          onClick={setSelectedEvent}
                        />
                      ))}
                      {dayEvents.length > 2 && (
                        <button
                          className="text-[10px] text-gray-400 px-1 hover:text-gray-600 transition-colors"
                          style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
                        >
                          +{dayEvents.length - 2} more
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderWeekView = () => {
    const weekStart = startOfWeek(currentDate, { weekStartsOn: 0 });
    const days = eachDayOfInterval({
      start: weekStart,
      end: endOfWeek(currentDate, { weekStartsOn: 0 }),
    });

    return (
      <div className="flex-1 overflow-y-auto">
        {/* Day headers */}
        <div className="grid grid-cols-8 border-b border-gray-100 sticky top-0 bg-white z-10">
          <div className="w-14" />
          {days.map((day) => (
            <div
              key={day.toISOString()}
              className="py-2 text-center border-l border-gray-100"
            >
              <div
                className="text-xs text-gray-400 uppercase tracking-wide"
                style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
              >
                {format(day, "EEE")}
              </div>
              <div
                className={`text-sm font-bold mt-0.5 w-7 h-7 mx-auto flex items-center justify-center rounded-full ${
                  isToday(day)
                    ? "bg-[#0F2044] text-white"
                    : "text-[#0F2044]"
                }`}
                style={{ fontFamily: "JetBrains Mono, monospace" }}
              >
                {format(day, "d")}
              </div>
            </div>
          ))}
        </div>
        {/* Hour rows */}
        <div>
          {HOURS.map((hour) => (
            <div
              key={hour}
              className="grid grid-cols-8 border-b border-gray-50"
              style={{ minHeight: 48 }}
            >
              <div
                className="w-14 text-right pr-2 pt-1 text-xs text-gray-300 flex-shrink-0"
                style={{ fontFamily: "JetBrains Mono, monospace" }}
              >
                {hour === 0 ? "" : `${hour}:00`}
              </div>
              {days.map((day) => {
                const hourEvents = events.filter(
                  (e) =>
                    isSameDay(e.date, day) && getHours(e.date) === hour
                );
                return (
                  <div
                    key={day.toISOString()}
                    className="border-l border-gray-50 px-0.5 py-0.5 space-y-0.5"
                  >
                    {hourEvents.map((ev) => (
                      <EventChip
                        key={ev.id}
                        event={ev}
                        onClick={setSelectedEvent}
                      />
                    ))}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderDayView = () => {
    return (
      <div className="flex-1 overflow-y-auto">
        <div className="flex items-center justify-center py-3 border-b border-gray-100">
          <span
            className={`text-sm font-semibold ${
              isToday(currentDate) ? "text-[#0F2044]" : "text-gray-500"
            }`}
            style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
          >
            {isToday(currentDate) ? "Today — " : ""}
            {format(currentDate, "EEEE, MMMM d")}
          </span>
        </div>
        {HOURS.map((hour) => {
          const hourEvents = events.filter(
            (e) =>
              isSameDay(e.date, currentDate) && getHours(e.date) === hour
          );
          return (
            <div
              key={hour}
              className="grid border-b border-gray-50"
              style={{ gridTemplateColumns: "56px 1fr", minHeight: 52 }}
            >
              <div
                className="text-right pr-3 pt-1 text-xs text-gray-300"
                style={{ fontFamily: "JetBrains Mono, monospace" }}
              >
                {hour === 0 ? "" : `${hour}:00`}
              </div>
              <div className="border-l border-gray-100 px-2 py-1 space-y-1">
                {hourEvents.map((ev) => (
                  <EventChip
                    key={ev.id}
                    event={ev}
                    onClick={setSelectedEvent}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div
      className="bg-white rounded-xl flex flex-col h-full"
      style={{
        boxShadow:
          "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.8)",
        border: "1px solid rgba(0,0,0,0.06)",
      }}
    >
      {/* Calendar Header */}
      <div className="flex items-center gap-3 px-5 py-3 border-b border-gray-100 flex-shrink-0">
        <h2
          className="text-base font-bold text-[#0F2044] mr-auto"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          {getTitle()}
        </h2>

        {/* Nav arrows */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => navigate("prev")}
            className="p-1.5 rounded-lg hover:bg-[#F4F6FB] text-gray-400 hover:text-[#0F2044] transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => navigate("today")}
            className="px-3 py-1 text-xs font-semibold text-[#0F2044] hover:bg-[#F4F6FB] rounded-lg transition-colors border border-gray-200"
            style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
          >
            Today
          </button>
          <button
            onClick={() => navigate("next")}
            className="p-1.5 rounded-lg hover:bg-[#F4F6FB] text-gray-400 hover:text-[#0F2044] transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* View toggle */}
        <div className="flex items-center bg-[#F4F6FB] rounded-lg p-0.5">
          {(["month", "week", "day"] as CalendarView[]).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1 rounded-md text-xs font-semibold capitalize transition-all duration-150 ${
                view === v
                  ? "bg-white text-[#0F2044] shadow-sm"
                  : "text-gray-400 hover:text-gray-600"
              }`}
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* Calendar Body */}
      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="flex-1 flex flex-col min-h-0 overflow-hidden"
        >
          {view === "month" && renderMonthView()}
          {view === "week" && renderWeekView()}
          {view === "day" && renderDayView()}
        </motion.div>
      </AnimatePresence>

      {/* Legend */}
      <div className="flex items-center gap-4 px-5 py-2.5 border-t border-gray-100 flex-wrap flex-shrink-0">
        {(Object.entries(EVENT_CATEGORY_CONFIG) as [EventCategory, typeof EVENT_CATEGORY_CONFIG[EventCategory]][]).map(
          ([cat, cfg]) => (
            <div
              key={cat}
              className="flex items-center gap-1.5 text-xs text-gray-500"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${cfg.dotColor}`}
              />
              {cfg.label}
            </div>
          )
        )}
      </div>

      {/* Event popover */}
      <AnimatePresence>
        {selectedEvent && (
          <EventPopover
            event={selectedEvent}
            onClose={() => setSelectedEvent(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
