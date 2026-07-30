import React, { useState, useCallback, memo } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle2, MessageSquare, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

// Live Google Form Action URL & Entry Field IDs parsed from AJVAD K Google Form
const GOOGLE_FORM_ACTION_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSd9GEmqvmAk6u0S-uRHsKqhy95iDOoxP-u3C14WXiLPAnYIKg/formResponse';
const ENTRY_NAME = 'entry.1263876513';
const ENTRY_EMAIL = 'entry.1795922591';
const ENTRY_MESSAGE = 'entry.973982472';

const INITIAL_FORM = { name: '', email: '', message: '' };

const Contact = memo(function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = useCallback((e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    // Build URL-encoded payload matching Google Form entry IDs
    const formBody = new URLSearchParams();
    formBody.append(ENTRY_NAME, formData.name);
    formBody.append(ENTRY_EMAIL, formData.email);
    formBody.append(ENTRY_MESSAGE, formData.message);

    // Silent background dispatch directly to Google Form Response Sheet
    fetch(GOOGLE_FORM_ACTION_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: formBody.toString(),
    }).catch(() => {
      // Catch no-cors silent response
    });

    const timer = setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData(INITIAL_FORM);
      setTimeout(() => setSubmitted(false), 5000);
    }, 800);

    return () => clearTimeout(timer);
  }, [formData]);

  return (
    <section id="contact" className="py-24 relative bg-gray-950/60 scroll-mt-20">
      {/* Hidden iframe fallback for silent Google Form response processing */}
      <iframe name="hidden_google_form_iframe" id="hidden_google_form_iframe" className="hidden" title="Google Form Submit" />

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
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Contact Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-heading">
            Let's Connect & Collaborate
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            Whether you have a Data Analyst internship opportunity, Business Intelligence project, or just want to connect, feel free to drop me a message.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details & Social Links */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-8 space-y-8"
          >
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white font-heading">Get in Touch</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                I am actively seeking Data Analyst, Business Analyst & Data Science internship opportunities.
              </p>
            </div>

            {/* Info Cards */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-900/80 border border-gray-800">
                <div className="p-3 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-medium">Email</div>
                  <a href="mailto:ajvadhh@gmail.com" className="text-sm font-semibold text-gray-200 hover:text-blue-400 transition-colors">
                    ajvadhh@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-900/80 border border-gray-800">
                <div className="p-3 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-medium">Location</div>
                  <div className="text-sm font-semibold text-gray-200">
                    Kerala, India
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-4 border-t border-gray-800/80 space-y-4">
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Follow & Connect
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/ajvadhh"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 p-3 rounded-xl bg-gray-900 border border-gray-800 hover:border-blue-500/40 text-gray-300 hover:text-white flex items-center justify-center gap-2 text-sm font-medium transition-all group"
                >
                  <GithubIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/ajvadk"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 p-3 rounded-xl bg-gray-900 border border-gray-800 hover:border-purple-500/40 text-gray-300 hover:text-white flex items-center justify-center gap-2 text-sm font-medium transition-all group"
                >
                  <LinkedinIcon className="w-5 h-5 group-hover:scale-110 transition-transform text-blue-400" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white font-heading">Message Sent!</h3>
                <p className="text-gray-300 max-w-md mx-auto text-sm">
                  Thank you for reaching out, AJVAD K will respond to your inquiry shortly!
                </p>
              </motion.div>
            ) : (
              <form
                action={GOOGLE_FORM_ACTION_URL}
                method="POST"
                target="hidden_google_form_iframe"
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name={ENTRY_NAME}
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-3 rounded-xl bg-gray-900/90 border border-gray-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-gray-500 outline-none transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name={ENTRY_EMAIL}
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-gray-900/90 border border-gray-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-white placeholder-gray-500 outline-none transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name={ENTRY_MESSAGE}
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hi AJVAD, I'd like to discuss a Data Analyst internship opportunity..."
                    className="w-full px-4 py-3 rounded-xl bg-gray-900/90 border border-gray-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white placeholder-gray-500 outline-none transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:opacity-90 text-white font-semibold text-base shadow-lg shadow-indigo-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="inline-block animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
});

export default Contact;


