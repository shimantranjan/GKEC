'use client';

import { Award, GraduationCap, CalendarClock, BookOpen, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const teachers = [
  {
    name: 'R. K. Verma',
    role: 'Senior Faculty & Director',
    subject: 'Mathematics (Class 9 - 12)',
    experience: '12+ Years',
    qualification: 'M.Sc. in Mathematics',
    description: 'Expert in Algebra, Trigonometry, and Calculus. Verma sir has coached over 500+ students in Daudnagar to achieve high distinction marks.',
    avatar: '🔢'
  },
  {
    name: 'S. K. Singh',
    role: 'Co-Founder & Faculty',
    subject: 'Physics (Class 10 - 12)',
    experience: '10+ Years',
    qualification: 'B.Tech (Mechanical Engineering)',
    description: 'Specializes in mechanics, electrostatics, and wave theory. Focuses heavily on conceptual derivations and practical numerical sheets.',
    avatar: '⚡'
  },
  {
    name: 'Dr. A. P. Pandey',
    role: 'Visiting Faculty',
    subject: 'Chemistry (Class 11 - 12)',
    experience: '8+ Years',
    qualification: 'Ph.D. in Chemistry',
    description: 'Brings academic research experience to intermediate students, clarifying Organic & Inorganic Chemistry mechanisms with illustrative notes.',
    avatar: '🧪'
  },
  {
    name: 'M. D. Alam',
    role: 'Commerce Head',
    subject: 'Accountancy & Business (Class 11 - 12)',
    experience: '9+ Years',
    qualification: 'M.Com, CA-Inter Cleared',
    description: 'Alam sir teaches Accountancy, Economics, and Business Studies. He has helped commerce students secure perfect 100/100 marks in accounts.',
    avatar: '📈'
  },
  {
    name: 'Neha Kumari',
    role: 'Junior Faculty',
    subject: 'English & Social Science (Class 6 - 10)',
    experience: '6+ Years',
    qualification: 'M.A. in English Literature',
    description: 'Dedicated educator who builds grammar logic in middle-schoolers and assists Class 10 candidates in preparing detailed social studies notes.',
    avatar: '✍️'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' as const }
  }
};

export default function FacultyPage() {
  return (
    <div className="bg-surface section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header Refactor */}
        <div className="section-header text-center max-w-[760px] mx-auto mb-12">
          <span className="section-badge text-secondary">
            OUR EDUCATORS
          </span>
          <h2 className="text-section text-brand-text mt-6">
            Mentors Committed
            <br />
            To Your Success
          </h2>
          <p className="text-body-custom mt-6">
            Learn from experienced subject matter experts who simplify complex concepts and track student understanding.
          </p>
        </div>

        {/* Teachers Cards Grid: Desktop (3), Tablet (2), Mobile (1), Gap (32px / gap-8) */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {teachers.map((teacher, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -6, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
              className="bg-card rounded-2xl p-6 md:p-8 shadow-md border border-border flex flex-col justify-between h-full transition-shadow duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
            >
              <div className="space-y-6">
                {/* Header: Avatar, Name, Role */}
                <div className="flex items-center space-x-4">
                  <div className="bg-surface h-16 w-16 rounded-2xl flex items-center justify-center text-3xl border border-border shrink-0">
                    {teacher.avatar}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold font-heading text-brand-text">
                      {teacher.name}
                    </h3>
                    <span className="text-[10px] font-bold text-secondary tracking-widest uppercase font-body block mt-0.5">
                      {teacher.role}
                    </span>
                  </div>
                </div>

                {/* Info List */}
                <div className="space-y-2.5 font-body text-xs text-brand-text bg-surface p-4 rounded-xl border border-border">
                  <div className="flex items-center">
                    <BookOpen className="h-4 w-4 text-secondary shrink-0 mr-3" />
                    <span><strong>Subject:</strong> {teacher.subject}</span>
                  </div>
                  <div className="flex items-center">
                    <GraduationCap className="h-4 w-4 text-secondary shrink-0 mr-3" />
                    <span><strong>Education:</strong> {teacher.qualification}</span>
                  </div>
                  <div className="flex items-center">
                    <CalendarClock className="h-4 w-4 text-secondary shrink-0 mr-3" />
                    <span><strong>Experience:</strong> {teacher.experience}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs font-body text-muted leading-relaxed">
                  {teacher.description}
                </p>
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-6 mt-6 border-t border-border flex items-center justify-between text-[11px] font-body text-muted">
                <span className="flex items-center text-secondary font-medium">
                  <Award className="h-3.5 w-3.5 mr-1" /> Board Evaluator
                </span>
                <span className="text-muted font-semibold bg-surface px-2.5 py-1 rounded-md border border-border">
                  Regular Staff
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Counseling Section */}
        <div className="bg-primary text-white rounded-3xl p-8 md:p-12 shadow-xl mt-12 flex flex-col md:flex-row gap-8 items-center justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-blue-600/10 pointer-events-none"></div>
          <div className="space-y-3 max-w-2xl text-center md:text-left relative z-10">
            <h3 className="text-2xl font-bold font-heading text-white">Want to Discuss Your Child&apos;s Studies?</h3>
            <p className="text-slate-300 font-body text-sm leading-relaxed">
              Our directors are always available to meet parents and discuss academic performance, target mapping, and customized batch schedules.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 bg-white hover:bg-slate-100 text-slate-900 font-bold font-body px-6 py-3.5 rounded-xl shadow-md transition-all flex items-center relative z-10 min-h-[48px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <MessageSquare className="h-4 w-4 mr-2" /> Book a Consultation
          </Link>
        </div>

      </div>
    </div>
  );
}
