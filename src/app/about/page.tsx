'use client';

import { Award, Target, Eye, PhoneCall } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function AboutPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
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

  return (
    <div className="bg-surface section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-[760px] mx-auto mb-12">
          <span className="section-badge text-secondary bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
            Who We Are
          </span>
          <h1 className="text-section text-brand-text mt-6">
            Empowering the Next Generation of Thinkers
          </h1>
          <p className="text-body-custom mt-6">
            At Gyan Kunj Evening Classes, we believe in learning that goes beyond textbooks, focusing on clarity, rigor, and strong academic foundations.
          </p>
        </div>

        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* Mission */}
          <div className="bg-card rounded-2xl p-8 sm:p-10 shadow-md border border-border flex flex-col items-start space-y-5 h-full justify-between hover:shadow-lg transition-shadow duration-300">
            <div className="space-y-5">
              <div className="bg-blue-50 p-4 rounded-2xl text-secondary border border-blue-100 inline-block">
                <Target className="h-8 w-8" />
              </div>
              <h2 className="text-card-title text-brand-text">Our Mission</h2>
              <p className="text-muted font-body leading-relaxed text-sm">
                To provide affordable, high-quality education and personalized mentorship to students in Daudnagar and surrounding regions. We strive to remove learning barriers, nurture curiosity, and build self-discipline within every student.
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className="bg-card rounded-2xl p-8 sm:p-10 shadow-md border border-border flex flex-col items-start space-y-5 h-full justify-between hover:shadow-lg transition-shadow duration-300">
            <div className="space-y-5">
              <div className="bg-blue-50 p-4 rounded-2xl text-secondary border border-blue-100 inline-block">
                <Eye className="h-8 w-8" />
              </div>
              <h2 className="text-card-title text-brand-text">Our Vision</h2>
              <p className="text-muted font-body leading-relaxed text-sm">
                To become one of Bihar&apos;s most trusted academic institutions for school and board examination preparation. We envision a learning environment that shapes not only academic toppers but also independent learners equipped for future challenges.
              </p>
            </div>
          </div>

        </div>

        {/* Rebuilt Methodology Section */}
        <section className="bg-card border border-border rounded-3xl p-8 sm:p-12 lg:p-16 shadow-lg relative overflow-hidden mb-12">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            {/* Left Column: Heading and Description */}
            <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
              <div className="inline-block bg-blue-50 border border-blue-100 text-secondary font-bold text-xs uppercase tracking-widest px-3.5 py-1.5 rounded-full font-body">
                Methodology
              </div>
              <h2 className="text-section leading-tight text-brand-text font-extrabold">
                Our Four-Pillar Academic Framework
              </h2>
              <p className="text-muted font-body text-base sm:text-lg leading-relaxed">
                At Gyan Kunj Evening Classes, we reject rote memorization. We have engineered a structured educational approach that bridges cognitive gaps, fosters conceptual fluency, and cultivates disciplined learning habits to help every student achieve their personal best.
              </p>
            </div>
            
            {/* Right Column: 4 Cards */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {/* Pillar 1 */}
              <motion.div 
                variants={cardVariants}
                whileHover={{ y: -4, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.08)' }}
                className="bg-surface border border-border rounded-2xl p-6 space-y-4 hover:bg-white hover:border-blue-200 transition-all duration-300 flex flex-col justify-between h-full"
              >
                <div className="space-y-3">
                  <div className="bg-blue-50 text-secondary w-12 h-12 rounded-xl flex items-center justify-center border border-blue-100 font-bold font-heading text-lg">
                    01
                  </div>
                  <h4 className="font-bold font-heading text-brand-text text-lg leading-snug">Conceptual Foundations</h4>
                  <p className="text-sm text-muted font-body leading-relaxed">
                    We emphasize intuitive clarity in core Mathematics, Physics, and Chemistry principles, teaching the &quot;why&quot; before the &quot;how&quot;.
                  </p>
                </div>
              </motion.div>

              {/* Pillar 2 */}
              <motion.div 
                variants={cardVariants}
                whileHover={{ y: -4, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.08)' }}
                className="bg-surface border border-border rounded-2xl p-6 space-y-4 hover:bg-white hover:border-blue-200 transition-all duration-300 flex flex-col justify-between h-full"
              >
                <div className="space-y-3">
                  <div className="bg-blue-50 text-secondary w-12 h-12 rounded-xl flex items-center justify-center border border-blue-100 font-bold font-heading text-lg">
                    02
                  </div>
                  <h4 className="font-bold font-heading text-brand-text text-lg leading-snug">Curated Batch Limits</h4>
                  <p className="text-sm text-muted font-body leading-relaxed">
                    By strictly limiting batch sizes, our instructors conduct individual notebook audits and solve students&apos; doubts in real-time.
                  </p>
                </div>
              </motion.div>

              {/* Pillar 3 */}
              <motion.div 
                variants={cardVariants}
                whileHover={{ y: -4, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.08)' }}
                className="bg-surface border border-border rounded-2xl p-6 space-y-4 hover:bg-white hover:border-blue-200 transition-all duration-300 flex flex-col justify-between h-full"
              >
                <div className="space-y-3">
                  <div className="bg-blue-50 text-secondary w-12 h-12 rounded-xl flex items-center justify-center border border-blue-100 font-bold font-heading text-lg">
                    03
                  </div>
                  <h4 className="font-bold font-heading text-brand-text text-lg leading-snug">Frequent Diagnostics</h4>
                  <p className="text-sm text-muted font-body leading-relaxed">
                    Weekly mock sheets and chapter-wise tests track micro-performance trends, simulating actual board patterns to build exam grit.
                  </p>
                </div>
              </motion.div>

              {/* Pillar 4 */}
              <motion.div 
                variants={cardVariants}
                whileHover={{ y: -4, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.08)' }}
                className="bg-surface border border-border rounded-2xl p-6 space-y-4 hover:bg-white hover:border-blue-200 transition-all duration-300 flex flex-col justify-between h-full"
              >
                <div className="space-y-3">
                  <div className="bg-blue-50 text-secondary w-12 h-12 rounded-xl flex items-center justify-center border border-blue-100 font-bold font-heading text-lg">
                    04
                  </div>
                  <h4 className="font-bold font-heading text-brand-text text-lg leading-snug">Parent-Teacher Synergy</h4>
                  <p className="text-sm text-muted font-body leading-relaxed">
                    We host parent feedback sessions and share regular performance reports to establish a seamless, academic support ecosystem.
                  </p>
                </div>
              </motion.div>

            </motion.div>
          </div>
        </section>

        {/* Founders / Director Note */}
        <div className="bg-card rounded-2xl p-8 sm:p-12 shadow-md border border-border flex flex-col md:flex-row gap-8 items-center hover:shadow-lg transition-shadow duration-300">
          <div className="bg-surface h-24 w-24 rounded-full flex items-center justify-center shrink-0 border border-border text-secondary">
            <Award className="h-10 w-10" />
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-heading text-brand-text">A Message from the Director</h3>
            <p className="text-muted font-body text-sm leading-relaxed">
              We established Gyan Kunj Evening Classes with a clear focus: to bring quality education and disciplined mentoring to the youth of Daudnagar. For students in Classes 6 to 12, building a solid conceptual base is essential. We treat teaching as a responsibility, mapping daily efforts to academic excellence. We invite you to partner with us for your child&apos;s brighter future.
            </p>
            <div>
              <h5 className="font-bold text-sm text-brand-text">Academic Director</h5>
              <span className="text-xs text-muted font-body">Gyan Kunj Evening Classes</span>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/contact?admission=true"
            className="inline-flex items-center justify-center space-x-2 bg-secondary hover:bg-secondary/90 text-white font-bold font-body px-8 py-4 rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all min-h-[48px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary cursor-pointer"
          >
            <PhoneCall className="h-4 w-4" />
            <span>Schedule an Admissions Meeting</span>
          </Link>
        </div>

      </div>
    </div>
  );
}
