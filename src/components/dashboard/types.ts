export type CalendarView = "day" | "week" | "month";

export type EventCategory =
  | "deadline"
  | "partnership"
  | "announcement"
  | "monitoring";

export interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  endDate?: Date;
  category: EventCategory;
  description?: string;
  moduleSource?: string;
  time?: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  badge?: number;
}

export interface StatCard {
  id: string;
  label: string;
  value: number;
  trend: number;
  trendLabel: string;
  icon: string;
  path: string;
  color: string;
}

export type ModuleId =
  | "dashboard"
  | "students"
  | "applications"
  | "scholarships"
  | "monitoring"
  | "alumni"
  | "partnerships"
  | "announcements";
