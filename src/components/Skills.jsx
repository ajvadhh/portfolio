import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { BarChart2, PieChart, FileSpreadsheet, Wrench, Sparkles } from 'lucide-react';

const SKILL_CATEGORIES = [
  {
    category: 'Business Analytics & Marketing',
    icon: <BarChart2 className="w-5 h-5 text-blue-400" />,
    skills: [
      { name: 'Business Analytics', level: 'Core Focus' },
      { name: 'Google Ads & SEM', level: 'Certified' },
      { name: 'Business Intelligence', level: 'Advanced' },
      { name: 'Performance Reporting', level: 'Advanced' },
      { name: 'KPI Tracking', level: 'Proficient' },
      { name: 'Trend Identification', level: 'Proficient' },
    ],
  },
  {
    category: 'Data Analysis & Cleaning',
    icon: <PieChart className="w-5 h-5 text-purple-400" />,
    skills: [
      { name: 'Data Analysis', level: 'Advanced' },
      { name: 'Data Cleaning', level: 'Advanced' },
      { name: 'Data Visualization', level: 'Advanced' },
      { name: 'Data Preprocessing', level: 'Proficient' },
      { name: 'Exploratory Analysis (EDA)', level: 'Proficient' },
    ],
  },
  {
    category: 'Microsoft Excel Mastery',
    icon: <FileSpreadsheet className="w-5 h-5 text-emerald-400" />,
    skills: [
      { name: 'Microsoft Excel', level: 'Advanced' },
      { name: 'Excel Formulas & Functions', level: 'Advanced' },
      { name: 'Pivot Tables & Slicers', level: 'Advanced' },
      { name: 'Charts & Interactive Graphs', level: 'Advanced' },
      { name: 'Dashboard Design', level: 'Advanced' },
    ],
  },
  {
    category: 'Tools & Development Utilities',
    icon: <Wrench className="w-5 h-5 text-cyan-400" />,
    skills: [
      { name: 'Git', level: 'Proficient' },
      { name: 'GitHub', level: 'Proficient' },
      { name: 'VS Code', level: 'Proficient' },
      { name: 'DBMS / SQL Fundamentals', level: 'Proficient' },
      { name: 'Data Reporting Workflows', level: 'Proficient' },
    ],
  },
];

const Skills = memo(function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-gray-950/40 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/50 border border-blue-500/30 text-blue-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Skills</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-heading">
            Analytics & Technical Toolkit
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            A breakdown of my analytical competencies, business intelligence skills, Excel mastery, and software utilities.
          </p>
        </motion.div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SKILL_CATEGORIES.map((cat, catIdx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="glass-card rounded-2xl p-6 sm:p-8 space-y-6 hover:border-gray-700 transition-all group"
            >
              <div className="flex items-center gap-3 border-b border-gray-800/80 pb-4">
                <div className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>
                <h3 className="text-xl font-bold text-white font-heading">
                  {cat.category}
                </h3>
              </div>

              {/* Skills Pill Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {cat.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ scale: 1.04, y: -2 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                    className="p-3 rounded-xl bg-gray-900/80 border border-gray-800/90 hover:border-blue-500/40 hover:bg-gray-800/80 transition-all flex flex-col justify-between cursor-default"
                  >
                    <span className="text-sm font-semibold text-gray-200">
                      {skill.name}
                    </span>
                    <span className="text-[11px] text-gray-400 mt-1 font-medium">
                      {skill.level}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default Skills;

