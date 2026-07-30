import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Code2, BarChart3, TrendingUp, Filter } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

const PROJECTS = [
  {
    id: 1,
    title: 'Sales Performance Dashboard',
    description: 'Designed an interactive Microsoft Excel dashboard to analyze sales performance using Pivot Tables, Charts, KPIs, and advanced Excel formulas for better business decision-making.',
    tags: ['Microsoft Excel', 'Pivot Tables', 'KPI Charts', 'Data Visualization'],
    github: 'https://github.com/ajvadhh',
    gradient: 'from-blue-600 to-indigo-950',
    icon: <BarChart3 className="w-8 h-8 text-blue-300" />,
  },
  {
    id: 2,
    title: 'Business Intelligence Dashboard',
    description: 'Built an interactive dashboard that visualizes key business metrics, generates automated performance reports, and helps monitor business metrics effectively.',
    tags: ['Microsoft Excel', 'Business Intelligence', 'Reporting', 'Excel Formulas'],
    github: 'https://github.com/ajvadhh',
    gradient: 'from-purple-600 to-indigo-950',
    icon: <TrendingUp className="w-8 h-8 text-purple-300" />,
  },
  {
    id: 3,
    title: 'Data Cleaning & Exploratory Analysis',
    description: 'Performed end-to-end data cleaning, preprocessing, and exploratory data analysis (EDA) on business datasets to identify trends and improve data quality for decision-making.',
    tags: ['Microsoft Excel', 'Data Cleaning', 'Data Analysis', 'Data Preprocessing'],
    github: 'https://github.com/ajvadhh',
    gradient: 'from-indigo-600 to-blue-950',
    icon: <Filter className="w-8 h-8 text-indigo-300" />,
  },
];

const Projects = memo(function Projects() {
  return (
    <section id="projects" className="py-24 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/50 border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
            <Code2 className="w-3.5 h-3.5" />
            <span>Featured Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-heading">
            Featured Analytics Projects
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            A collection of interactive dashboards, business intelligence reporting tools, and data preprocessing projects built by AJVAD K.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -6 }}
              className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between border border-gray-800 hover:border-blue-500/40 transition-all group"
            >
              {/* Project Card Image Banner */}
              <div className={`h-44 w-full bg-gradient-to-br ${project.gradient} relative p-6 flex items-end justify-between overflow-hidden`}>
                {/* Decorative Grid Pattern Overlay */}
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />

                <div className="relative z-10 p-3 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 group-hover:scale-110 transition-transform">
                  {project.icon}
                </div>

                <span className="relative z-10 text-xs font-bold px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-white border border-white/10">
                  Analytics Project
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors font-heading">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-gray-900 border border-gray-800 text-xs font-medium text-blue-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons: GitHub */}
                <div className="pt-4 border-t border-gray-800/80">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2.5 px-4 rounded-xl bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-blue-500/40 text-gray-200 hover:text-white font-medium text-xs sm:text-sm flex items-center justify-center gap-2 transition-all group"
                  >
                    <GithubIcon className="w-4 h-4 text-gray-300 group-hover:text-blue-400 transition-colors" />
                    <span>View Repository on GitHub</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default Projects;

