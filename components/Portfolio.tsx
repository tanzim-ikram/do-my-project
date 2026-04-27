"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const filters = ["All", "Web Dev", "UI/UX & HCI", "Robotics & IoT", "AI & ML"];

const projects = [
  {
    id: 1,
    title: "Smart Railway Safety Automation",
    category: "Robotics & IoT",
    tech: ["Arduino", "Sensors"],
    color: "bg-[#F97316]",
  },
  {
    id: 2,
    title: "NID Wallet & Namjari App Redesign",
    category: "UI/UX & HCI",
    tech: ["Figma", "Prototyping"],
    color: "bg-[#EC4899]",
  },
  {
    id: 3,
    title: "Interactive TUI Prototyping",
    category: "UI/UX & HCI",
    tech: ["Tangible User Interfaces"],
    color: "bg-[#EC4899]",
  },
  {
    id: 4,
    title: "Full-Stack E-commerce Dashboard",
    category: "Web Dev",
    tech: ["Next.js", "Supabase"],
    color: "bg-[#3B82F6]",
  },
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = projects.filter((project) =>
    activeFilter === "All" ? true : project.category === activeFilter
  );

  return (
    <section id="portfolio" className="py-20 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Featured Work</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A selection of our recent academic and engineering projects.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === filter
                  ? "bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                  : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-2xl overflow-hidden bg-[#111111] border border-white/10 p-8 hover:border-white/20 transition-colors"
              >
                <div className={`absolute top-0 left-0 w-1 h-full ${project.color}`} />
                <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-6">Category: {project.category}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs font-medium bg-white/5 text-gray-300 rounded-md border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
