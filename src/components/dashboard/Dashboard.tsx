import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sidebar } from "./Sidebar";
import { HeaderBar } from "./HeaderBar";
import { StatCards } from "./StatCards";
import { ActivityCalendar } from "./ActivityCalendar";
import { UpcomingEvents } from "./UpcomingEvents";

const PAGE_TITLES: Record<string, string> = {
  dashboard: "Dashboard",
  students: "Student Information",
  applications: "Applications",
  scholarships: "Scholarships",
  monitoring: "Monitoring & Evaluation",
  alumni: "Alumni Management",
  partnerships: "Partnerships",
  announcements: "Announcements",
};

export const Dashboard: React.FC = () => {
  const [activeModule, setActiveModule] = useState("dashboard");

  const handleNavigate = (id: string, _path: string) => {
    setActiveModule(id);
  };

  const handleCardClick = (_path: string) => {
    // Navigate to student module based on path query param
    setActiveModule("students");
  };

  const title = PAGE_TITLES[activeModule] || "Dashboard";

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#F4F6FB]">
      {/* Sidebar */}
      <Sidebar activeModule={activeModule} onNavigate={handleNavigate} />

      {/* Main Content */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Header */}
        <HeaderBar title={title} />

        {/* Page Content */}
        {activeModule === "dashboard" ? (
          <motion.main
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="flex-1 overflow-y-auto p-6"
          >
            {/* Stats Row */}
            <section className="mb-6">
              <StatCards onCardClick={handleCardClick} />
            </section>

            {/* Calendar + Upcoming Events */}
            <motion.section
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              className="flex gap-5"
              style={{ minHeight: 560, maxHeight: "calc(100vh - 300px)" }}
            >
              {/* Calendar takes most space */}
              <div className="flex-1 min-w-0 flex flex-col">
                <ActivityCalendar />
              </div>

              {/* Upcoming Events panel */}
              <div className="w-72 flex-shrink-0 flex flex-col">
                <UpcomingEvents />
              </div>
            </motion.section>
          </motion.main>
        ) : (
          <motion.main
            key={activeModule}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="flex-1 overflow-y-auto p-6"
          >
            <div className="flex flex-col items-center justify-center h-full text-center py-24">
              <div
                className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-4"
                style={{
                  boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
                  border: "1px solid rgba(0,0,0,0.06)",
                }}
              >
                <div className="w-6 h-6 rounded bg-[#0F2044]/10" />
              </div>
              <h2
                className="text-2xl font-bold text-[#0F2044] mb-2"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                {title}
              </h2>
              <p
                className="text-gray-400 text-sm"
                style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
              >
                This module is coming soon.
              </p>
              <button
                onClick={() => setActiveModule("dashboard")}
                className="mt-6 px-5 py-2.5 bg-[#0F2044] text-white text-sm font-semibold rounded-lg hover:bg-[#0F2044]/90 transition-colors"
                style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
              >
                ← Back to Dashboard
              </button>
            </div>
          </motion.main>
        )}
      </div>
    </div>
  );
};
