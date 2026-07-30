import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck, CheckCircle2, FileText, X, Download } from 'lucide-react';

const CERTIFICATIONS = [
  {
    id: 'simplilearn-google-ads',
    title: 'Introduction to Google Ads',
    issuer: 'Simplilearn SkillUp',
    date: '23rd July 2026',
    credentialId: '10504266',
    certificateImage: '/google-ads-certificate.svg',
    skills: [
      'Google Ads',
      'Search Engine Marketing (SEM)',
      'PPC Advertising',
      'Digital Marketing Strategy',
      'Campaign Optimization',
      'Ad Targeting & Keywords',
      'Conversion Tracking',
      'Performance Analytics',
    ],
    description: 'Official Certificate of Completion for Introduction to Google Ads course on the Simplilearn SkillUp portal. Demonstrated initiative and expertise in search engine marketing, ad targeting, campaign optimization, and performance analytics.',
    gradient: 'from-amber-500/25 to-blue-600/25',
    featured: true,
  },
  {
    id: 'simplilearn-excel',
    title: 'Business Analytics with Excel',
    issuer: 'Simplilearn | Powered by Microsoft SkillUp',
    date: '22nd July 2026',
    credentialId: '10500710',
    certificateImage: '/simplilearn-certificate.svg',
    skills: [
      'Data Analysis',
      'Data Visualization',
      'Business Intelligence',
      'Excel Formulas',
      'Pivot Tables',
      'KPI Dashboards',
      'Data Preprocessing',
      'Reporting',
    ],
    description: 'Official Declaration of Completion for Microsoft Course on the Simplilearn SkillUp portal. Demonstrated initiative and commitment in business analytics, data exploration, and excel reporting.',
    gradient: 'from-blue-600/25 to-purple-600/25',
    featured: true,
  },
  {
    id: 'smec-internship',
    title: 'Data Science & Preprocessing Internship Certificate',
    issuer: 'SMEC Technologies',
    date: 'Issued 2024',
    credentialId: 'SMEC-DS-2024-892',
    certificateImage: null,
    skills: ['Data Science', 'Data Preprocessing', 'Exploratory Data Analysis', 'Reporting'],
    description: 'Practical internship certificate covering data preprocessing methods, exploratory analysis, and building data reporting solutions.',
    gradient: 'from-purple-600/20 to-indigo-600/20',
    featured: false,
  },
];

export default function Certifications() {
  const [selectedCertId, setSelectedCertId] = useState(null);

  const selectedCert = useMemo(
    () => CERTIFICATIONS.find((cert) => cert.id === selectedCertId) || null,
    [selectedCertId]
  );

  return (
    <section id="certifications" className="py-24 relative bg-gray-950/40 scroll-mt-20 border-t border-gray-900">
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
            <Award className="w-3.5 h-3.5" />
            <span>Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-heading">
            Licenses & Certifications
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            Official certificates and verified industry credentials earned by AJVAD K.
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -6 }}
              className={`glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between border ${
                cert.featured
                  ? 'border-purple-500/50 hover:border-purple-400 shadow-lg shadow-purple-500/10'
                  : 'border-gray-800 hover:border-blue-500/40'
              } transition-all group relative overflow-hidden`}
            >
              {/* Background Glow */}
              <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${cert.gradient} rounded-full blur-2xl pointer-events-none -z-10`} />

              <div className="space-y-4">
                {/* Header Icon & Date Badge */}
                <div className="flex items-start justify-between gap-4">
                  <div className="p-3 rounded-2xl bg-gray-900 border border-gray-800 text-purple-400 group-hover:scale-110 group-hover:border-purple-500/40 transition-all">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-2">
                    {cert.featured && (
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40">
                        Microsoft | Simplilearn
                      </span>
                    )}
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-950/70 border border-purple-500/30 text-purple-300">
                      {cert.date}
                    </span>
                  </div>
                </div>

                {/* Title & Issuer */}
                <div className="space-y-1.5 pt-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-purple-300 transition-colors font-heading">
                    {cert.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm font-semibold text-blue-400">
                    <CheckCircle2 className="w-4 h-4 text-blue-400" />
                    <span>{cert.issuer}</span>
                  </div>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed pt-1">
                  {cert.description}
                </p>

                {/* Skills tags */}
                <div className="space-y-2 pt-2">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">
                    Demonstrated Skills:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md bg-gray-900 border border-gray-800 text-xs font-medium text-blue-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Credential Details & Modal Trigger Button */}
              <div className="pt-6 mt-6 border-t border-gray-800/80 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-purple-400" />
                  <span className="text-xs text-gray-400 font-mono">
                    Code: <strong className="text-gray-200">{cert.credentialId}</strong>
                  </span>
                </div>

                <button
                  onClick={() => setSelectedCertId(cert.id)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600/30 to-purple-600/30 hover:from-blue-600/50 hover:to-purple-600/50 border border-purple-500/40 text-purple-200 text-xs font-semibold flex items-center gap-1.5 transition-all group/btn cursor-pointer shadow-md"
                >
                  <span>Show Original Certificate</span>
                  <ExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Original Certificate Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90vh] bg-gray-900 border border-gray-800 rounded-3xl p-4 sm:p-6 shadow-2xl overflow-y-auto flex flex-col justify-between"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between border-b border-gray-800 pb-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white font-heading">
                      {selectedCert.title}
                    </h3>
                    <p className="text-xs text-gray-400">
                      {selectedCert.issuer} • Code: {selectedCert.credentialId}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {selectedCert.certificateImage && (
                    <a
                      href={selectedCert.certificateImage}
                      download="AJVAD_K_Business_Analytics_Excel_Certificate.svg"
                      className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-semibold border border-gray-700 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </a>
                  )}
                  <button
                    onClick={() => setSelectedCertId(null)}
                    className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white transition-colors cursor-pointer"
                    aria-label="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Certificate Image View Container */}
              <div className="w-full flex items-center justify-center p-2 bg-gray-950 rounded-2xl border border-gray-800 overflow-hidden shadow-inner">
                {selectedCert.certificateImage ? (
                  <img
                    src={selectedCert.certificateImage}
                    alt={selectedCert.title}
                    className="w-full max-h-[65vh] object-contain rounded-xl shadow-2xl"
                  />
                ) : (
                  <div className="py-16 text-center space-y-3">
                    <FileText className="w-12 h-12 text-purple-400 mx-auto" />
                    <h4 className="text-xl font-bold text-white">Internship Certificate</h4>
                    <p className="text-sm text-gray-400 max-w-md">
                      Issued by SMEC Technologies for completion of Data Science & Preprocessing internship.
                    </p>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="mt-4 pt-4 border-t border-gray-800 flex items-center justify-between text-xs text-gray-400">
                <span>Verified Credential for AJVAD K</span>
                <button
                  onClick={() => setSelectedCertId(null)}
                  className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-white font-semibold cursor-pointer transition-colors"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

