import React, { useCallback, memo } from 'react';
import { Mail, ArrowUp, BarChart3 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

const Footer = memo(function Footer() {
  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <footer className="bg-gray-950 border-t border-gray-800/80 py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand & Copyright */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold">
            <BarChart3 className="w-4 h-4" />
          </div>
          <p className="text-gray-400 text-sm">
            © {CURRENT_YEAR} AJVAD K. All rights reserved.
          </p>
        </div>

        {/* Quick Social Links */}
        <div className="flex items-center gap-4 text-gray-400">
          <a
            href="https://github.com/ajvadhh"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg hover:bg-gray-900 hover:text-blue-400 transition-colors"
            aria-label="GitHub"
          >
            <GithubIcon className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/ajvadk"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg hover:bg-gray-900 hover:text-purple-400 transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="w-5 h-5" />
          </a>
          <a
            href="mailto:ajvadhh@gmail.com"
            className="p-2 rounded-lg hover:bg-gray-900 hover:text-indigo-400 transition-colors"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>

        {/* Back to Top */}
        <button
          onClick={scrollToTop}
          className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 hover:border-gray-700 text-gray-400 hover:text-white transition-all cursor-pointer flex items-center gap-2 text-xs font-semibold"
          aria-label="Scroll to top"
        >
          <span>Back to top</span>
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
});

export default Footer;

