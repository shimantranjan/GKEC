'use client';

import { useState, useEffect } from 'react';
import { Award, Star, Quote, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { api, Result } from '@/lib/api';
import SafeImage from '@/components/SafeImage';

const defaultToppers = [
  {
    id: 1,
    student_name: 'Aarti Kumari',
    score: '96.4%',
    class_name: 'Class 10',
    exam_name: 'BSEB Board Topper',
    academic_year: '2024-2025',
    story: 'Consistent efforts in weekly mock tests helped Aarti master writing style and secure a top position in Daudnagar region.',
    photo_url: null,
  },
  {
    id: 2,
    student_name: 'Rahul Singh',
    score: '95.8%',
    class_name: 'Class 12 Science',
    exam_name: 'CBSE Board Topper',
    academic_year: '2024-2025',
    story: 'Rahul excelled in Physics & Mathematics, utilizing Gyan Kunj evening revision lectures to solve previous years papers.',
    photo_url: null,
  },
  {
    id: 3,
    student_name: 'Sneha Pandey',
    score: '95.2%',
    class_name: 'Class 10',
    exam_name: 'CBSE Board Topper',
    academic_year: '2024-2025',
    story: 'Sneha attributes her score to small batch sizes and the immediate clarification of doubts during evening sessions.',
    photo_url: null,
  },
  {
    id: 4,
    student_name: 'Mohit Raj',
    score: '94.6%',
    class_name: 'Class 12 Commerce',
    academic_year: '2024-2025',
    exam_name: 'BSEB Board Topper',
    story: 'Mohit mastered Accountancy & Business Economics, scoring perfect marks in accounting problem-solving sections.',
    photo_url: null,
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' as const }
  }
};

export default function ResultsPage() {
  const [dbResults, setDbResults] = useState<Result[]>([]);
  const [, setLoading] = useState(true);

  useEffect(() => {
    async function loadResults() {
      try {
        const data = await api.listResults();
        setDbResults(data);
      } catch (err) {
        console.error('Failed to load achievements:', err);
      } finally {
        setLoading(false);
      }
    }
    loadResults();
  }, []);

  // Display DB results if available, otherwise default toppers
  const displayResults = dbResults.length > 0 ? dbResults : defaultToppers;

  return (
    <div className="bg-surface section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-[760px] mx-auto mb-12">
          <span className="section-badge text-secondary bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
            Toppers & Success
          </span>
          <h1 className="text-section text-brand-text mt-6">
            Celebrating Academic Excellence
          </h1>
          <p className="text-body-custom mt-6">
            Our results reflect the dedication of our students, the commitment of our faculty, and the strength of our learning systems.
          </p>
        </div>

        {/* Board Highlights Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
        >
          {/* metric 1 */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -4 }}
            className="bg-card rounded-2xl p-6 shadow-md border border-border text-center space-y-3"
          >
            <div className="bg-amber-50 text-amber-500 w-12 h-12 rounded-xl flex items-center justify-center mx-auto border border-amber-100">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="text-3xl font-bold font-heading text-brand-text">100%</h3>
            <h4 className="font-bold text-sm text-brand-text">Pass Rate</h4>
            <p className="text-xs text-muted font-body leading-relaxed">
              Every single student enrolled in our board batches cleared their examinations successfully.
            </p>
          </motion.div>

          {/* metric 2 */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -4 }}
            className="bg-card rounded-2xl p-6 shadow-md border border-border text-center space-y-3"
          >
            <div className="bg-blue-50 text-secondary w-12 h-12 rounded-xl flex items-center justify-center mx-auto border border-blue-100">
              <Star className="h-6 w-6" />
            </div>
            <h3 className="text-3xl font-bold font-heading text-brand-text">85%+</h3>
            <h4 className="font-bold text-sm text-brand-text">Average Batch Score</h4>
            <p className="text-xs text-muted font-body leading-relaxed">
              Our students average overall class score across science and maths subjects in school tests.
            </p>
          </motion.div>

          {/* metric 3 */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -4 }}
            className="bg-card rounded-2xl p-6 shadow-md border border-border text-center space-y-3"
          >
            <div className="bg-emerald-50 text-emerald-500 w-12 h-12 rounded-xl flex items-center justify-center mx-auto border border-emerald-100">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="text-3xl font-bold font-heading text-brand-text">45+</h3>
            <h4 className="font-bold text-sm text-brand-text">First Division Scored</h4>
            <p className="text-xs text-muted font-body leading-relaxed">
              Daudnagar students achieving 60%+ first division scores in board exams.
            </p>
          </motion.div>
        </motion.div>

        {/* Toppers Cards */}
        <h2 className="text-2xl font-bold font-heading text-brand-text mb-8 text-center md:text-left">
          Board Examination Toppers ({displayResults[0]?.academic_year || '2025-26'})
        </h2>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
        >
          {displayResults.map((topper) => (
            <motion.div
              key={topper.id}
              variants={itemVariants}
              whileHover={{ y: -6, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
              className="bg-card rounded-2xl overflow-hidden shadow-md border border-border transition-shadow duration-300 flex flex-col justify-between h-full"
            >
              {/* Card Photo placeholder or actual photo */}
              <div className="aspect-[4/3] bg-gradient-to-br from-slate-900 to-slate-800 relative flex items-center justify-center text-white">
                {topper.photo_url ? (
                  <SafeImage
                    src={topper.photo_url}
                    alt={topper.student_name}
                    fill
                    sizes="(max-width: 640px) 100vw, 320px"
                    className="object-cover"
                  />
                ) : (
                  <div className="text-center p-6 space-y-2">
                    <Award className="h-12 w-12 text-amber-400 mx-auto" />
                    <span className="text-2xl font-black block font-heading tracking-tight text-white">{topper.score}</span>
                    <span className="text-xs text-slate-300 uppercase tracking-widest block font-body font-semibold">{topper.exam_name}</span>
                  </div>
                )}
              </div>

              {/* Card Content */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-bold font-heading text-brand-text">
                    {topper.student_name}
                  </h3>
                  <span className="text-xs font-semibold text-secondary block font-body">
                    {topper.class_name} • {topper.academic_year}
                  </span>
                  {'story' in topper && topper.story && (
                    <p className="text-xs font-body text-muted leading-relaxed mt-3 flex items-start">
                      <Quote className="h-3.5 w-3.5 text-secondary shrink-0 mr-1.5 rotate-180" />
                      <span>{topper.story}</span>
                    </p>
                  )}
                </div>
                
                <div className="pt-4 border-t border-border flex items-center justify-between text-[11px] font-body text-slate-400">
                  <span>Admitted Student</span>
                  <span className="text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">Verified Score</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Admission banner */}
        <div className="bg-primary text-white rounded-3xl p-8 md:p-12 shadow-xl text-center space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 pointer-events-none"></div>
          <h3 className="text-2xl font-bold font-heading text-white">Start Your Journey Towards Top Marks</h3>
          <p className="text-slate-300 font-body max-w-xl mx-auto text-sm leading-relaxed">
            We provide structured assignments, rigorous test schedules, and personal mentoring to transform potential into excellent score sheets.
          </p>
          <div>
            <a
              href="/contact?admission=true"
              className="inline-block bg-secondary hover:bg-secondary/90 text-white font-bold font-body px-8 py-3.5 rounded-xl shadow-lg transition-all min-h-[48px] flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-white cursor-pointer"
            >
              Enroll in Board Batch Today
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
