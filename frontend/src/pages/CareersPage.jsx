import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ExternalLink } from 'lucide-react';

const openings = [
  {
    title: 'Full Stack Developer',
    location: 'Pune / Remote',
    type: 'Full-time',
    link: 'https://codesip.com/careers/full-stack-developer'
  },
  {
    title: 'Python Full Stack Intern',
    location: 'Navi Mumbai / Hybrid',
    type: 'Internship',
    link: 'https://codesip.com/careers/python-full-stack-intern'
  },
  {
    title: 'Blockchain Developer',
    location: 'Pune / Remote',
    type: 'Full-time',
    link: 'https://codesip.com/careers/blockchain-developer'
  },
  {
    title: 'Application Development Intern',
    location: 'Navi Mumbai / Hybrid',
    type: 'Internship',
    link: 'https://codesip.com/careers/application-development-intern'
  }
];

const CareersPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full min-h-screen relative font-sans bg-primary text-white overflow-hidden"
    >
      <section className="relative pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
              <Briefcase size={18} /> Careers & Openings
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Explore current openings</h1>
            <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg">
              Browse our hiring pipeline and click through to the official company listing for each role.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {openings.map((opening, index) => (
              <div key={index} className="group rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.25)] transition duration-300 hover:border-secondary/40 hover:bg-white/10">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-sm uppercase tracking-[0.25em] text-secondary font-semibold">{opening.type}</span>
                    <h2 className="mt-4 text-2xl font-bold text-white">{opening.title}</h2>
                    <p className="mt-3 text-gray-400">{opening.location}</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-secondary/10 text-secondary">
                    <Briefcase size={22} />
                  </div>
                </div>
                <div className="mt-8 flex items-center justify-between gap-4">
                  <a
                    href={opening.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-4 py-3 text-sm font-semibold text-secondary transition hover:bg-secondary/20"
                  >
                    View Opening
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-3xl border border-white/10 bg-white/5 p-8 text-gray-300">
            <h3 className="text-xl font-semibold text-white mb-3">How it works</h3>
            <ul className="space-y-3 text-gray-400">
              <li>• Click any role to visit the official company career page.</li>
              <li>• Each opening redirects to the full details and application form.</li>
              <li>• We update this list regularly with new roles across tech, product, and internship tracks.</li>
            </ul>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default CareersPage;
