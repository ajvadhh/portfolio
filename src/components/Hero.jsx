import React, { useCallback, memo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, GraduationCap, Mail } from 'lucide-react';
import Hero3DCube from './Hero3DCube';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const Hero = memo(function Hero() {
  const handleScroll = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden"
    >
      {/* Background Subtle Gradient Lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-blue-600/15 to-purple-600/15 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-7 space-y-6 text-center lg:text-left z-10"
        >
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm font-medium backdrop-blur-md shadow-inner shadow-emerald-500/10"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Open for Data Analyst, Business Analyst & Data Science Internships</span>
          </motion.div>

          {/* Heading / Name */}
          <div className="space-y-2">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-gray-400 font-heading text-lg sm:text-xl font-medium tracking-wide"
            >
              Hello, I'm
            </motion.h2>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white font-heading"
            >
              AJVAD K
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-xl sm:text-2xl font-bold text-gradient font-heading"
            >
              BCA Student | Aspiring Data Analyst | Business Analytics Enthusiast
            </motion.p>
          </div>

          {/* Intro text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed"
          >
            I'm a Bachelor in Computer Applications (BCA) student passionate about data analysis, business intelligence, and transforming raw data into meaningful insights. I enjoy building analytical solutions and continuously learning new technologies to solve real-world problems.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
          >
            <button
              onClick={() => handleScroll('projects')}
              className="group px-7 py-3.5 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-sm sm:text-base shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-300 flex items-center gap-2 cursor-pointer hover:scale-105"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => handleScroll('contact')}
              className="px-7 py-3.5 rounded-full bg-gray-900/80 hover:bg-gray-800 border border-gray-700/80 text-gray-200 hover:text-white font-semibold text-sm sm:text-base backdrop-blur-md transition-all duration-300 cursor-pointer hover:scale-105"
            >
              Contact Me
            </button>
          </motion.div>

          {/* Quick Info & Social Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-gray-400 border-t border-gray-800/60"
          >
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/ajvadhh"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-gray-900/80 border border-gray-800 hover:border-blue-500/50 text-gray-300 hover:text-blue-400 hover:bg-gray-800 transition-all"
                aria-label="GitHub"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/ajvadk"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-gray-900/80 border border-gray-800 hover:border-purple-500/50 text-gray-300 hover:text-purple-400 hover:bg-gray-800 transition-all"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a
                href="mailto:ajvadhh@gmail.com"
                className="p-2.5 rounded-xl bg-gray-900/80 border border-gray-800 hover:border-indigo-500/50 text-gray-300 hover:text-indigo-400 hover:bg-gray-800 transition-all"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>

            <div className="h-6 w-[1px] bg-gray-800 hidden sm:block" />

            <div className="flex items-center gap-2 text-sm text-gray-400">
              <GraduationCap className="w-4 h-4 text-purple-400" />
              <span>Bachelor in Computer Applications (BCA) • University of Calicut (2026)</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Rotating 3D Cube Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="lg:col-span-5 flex justify-center items-center relative"
        >
          <div className="relative w-full max-w-md">
            {/* Glowing background ring behind canvas */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-3xl blur-2xl -z-10" />
            <Hero3DCube />
          </div>
        </motion.div>
      </div>
    </section>
  );
});

export default Hero;

