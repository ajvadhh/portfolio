import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Target, BookOpen, User, Briefcase, BarChart } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: <GraduationCap className="w-6 h-6 text-blue-400" />,
    title: 'University Education',
    subtitle: 'Bachelor in Computer Applications (BCA)',
    desc: 'University of Calicut • Expected Graduation: 2026',
  },
  {
    icon: <Briefcase className="w-6 h-6 text-purple-400" />,
    title: 'Internship Experience',
    subtitle: 'Data Science Intern @ SMEC Technologies',
    desc: 'Gained practical exposure to data science concepts, data preprocessing, analysis, reporting, and dataset exploration.',
  },
  {
    icon: <BookOpen className="w-6 h-6 text-indigo-400" />,
    title: 'Core Academic Focus',
    subtitle: 'Analytics & Systems Coursework',
    desc: 'Database Management Systems (DBMS), Data Structures, Statistics, Business Analytics, Data Analysis, Data Visualization & Programming.',
  },
  {
    icon: <Target className="w-6 h-6 text-cyan-400" />,
    title: 'Career Objective',
    subtitle: 'Aspiring Data Analyst / Business Analyst',
    desc: 'Seeking opportunities to apply analytical thinking, business intelligence, and technical skills to solve real-world problems while continuously growing.',
  },
];

const COURSES = [
  'Data Structures',
  'DBMS',
  'Statistics',
  'Business Analytics',
  'Data Analysis',
  'Data Visualization',
  'Programming Fundamentals',
];

const About = memo(function About() {
  return (
    <section id="about" className="py-24 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/50 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-wider">
            <User className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-heading">
            Transforming raw datasets into strategic business insights.
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            Here is a snapshot of my academic journey at University of Calicut, my hands-on internship experience, and my goals in Data Analytics.
          </p>
        </motion.div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 glass-card rounded-2xl p-6 sm:p-8 space-y-6 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center gap-3 border-b border-gray-800/80 pb-4">
              <div className="p-3 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
                <BarChart className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white font-heading">Who I Am</h3>
                <p className="text-xs text-gray-400">BCA Student & Data Analytics Enthusiast</p>
              </div>
            </div>

            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              Hello! I'm <strong className="text-white font-semibold">AJVAD K</strong>, a Bachelor in Computer Applications (BCA) student at the <strong className="text-blue-400 font-semibold">University of Calicut</strong> with a strong passion for data analytics, business intelligence, and data-driven decision-making. I enjoy exploring datasets, uncovering trends, and creating meaningful visualizations that help businesses make smarter decisions.
            </p>

            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              During my internship at <strong className="text-purple-400 font-semibold">SMEC Technologies</strong>, I gained practical exposure to data science concepts, data preprocessing, analysis, and reporting. I'm constantly improving my analytical skills and expanding my knowledge in modern data technologies. My goal is to become a skilled Data Analyst who can solve real-world business challenges using data.
            </p>

            {/* Quick Focus Badges */}
            <div className="pt-4 border-t border-gray-800/80 space-y-3">
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Core Coursework
              </div>
              <div className="flex flex-wrap gap-2">
                {COURSES.map((course) => (
                  <span
                    key={course}
                    className="px-3 py-1 rounded-full bg-gray-900 border border-gray-800 text-xs text-indigo-300 font-medium"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Education & Internship Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-4"
          >
            {HIGHLIGHTS.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.12 }}
                className="glass-card rounded-2xl p-6 hover:border-gray-700 transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-gray-900 border border-gray-800 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      {item.title}
                    </span>
                    <h4 className="text-lg font-bold text-white font-heading">
                      {item.subtitle}
                    </h4>
                    <p className="text-sm text-gray-300 leading-relaxed pt-1">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
});

export default About;

