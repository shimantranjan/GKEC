'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import SafeImage from '@/components/SafeImage';
import { HERO_IMAGE_URL } from '@/lib/images';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Users, 
  CheckCircle, 
  TrendingUp, 
  ArrowRight, 
  Bell, 
  Star,
  FileText,
  Calendar,
  Sparkles,
  Quote
} from 'lucide-react';
import { api, Notice } from '@/lib/api';

const metrics = [
  { label: 'Grades Offered', value: 'Classes 6–12', icon: BookOpen, desc: 'CBSE & Bihar Board' },
  { label: 'Batch Focus', value: 'Small Batches', icon: Users, desc: 'Personal Attention' },
  { label: 'Assessment Frequency', value: 'Weekly Tests', icon: CheckCircle, desc: 'Performance Tracking' },
  { label: 'Core Philosophy', value: 'Mentorship', icon: TrendingUp, desc: 'Discipline & Guidance' },
];

const highlights = [
  {
    title: 'Individual Attention',
    desc: 'Each student receives tailored support, clarifying core doubts at their own learning pace.',
    icon: Star,
  },
  {
    title: 'Small Batch Sizes',
    desc: 'We limit class capacity to maintain interactive lectures and close teacher supervision.',
    icon: Users,
  },
  {
    title: 'Regular Testing',
    desc: 'Weekly mock exams and chapter assessments to gauge progress and build exam confidence.',
    icon: FileText,
  },
  {
    title: 'Parent Communication',
    desc: 'Regular updates and feedback meetings with parents to sync on student academic growth.',
    icon: Calendar,
  },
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

export default function HomePage() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [isLoadingNotices, setLoadingNotices] = useState(true);

  useEffect(() => {
    async function fetchNotices() {
      try {
        const data = await api.listNotices(true);
        setNotices(data);
      } catch (err) {
        console.error('Failed to load notices:', err);
      } finally {
        setLoadingNotices(false);
      }
    }
    fetchNotices();
  }, []);

  return (
    <div className="flex flex-col bg-background text-brand-text">
      
      {/* Dynamic Announcement Ticker */}
      {isLoadingNotices ? (
        <div className="bg-secondary text-white py-3 px-4 shadow-inner relative overflow-hidden shrink-0">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center shrink-0 mr-3 font-semibold text-xs tracking-wider uppercase bg-white/20 px-2.5 py-1 rounded-md">
              <Bell className="h-3.5 w-3.5 mr-1.5 animate-bounce" />
              Loading notices
            </div>
            <div className="h-3 w-32 rounded-full bg-white/40 animate-pulse" />
          </div>
        </div>
      ) : notices.length > 0 ? (
        <div className="bg-secondary text-white py-3 px-4 shadow-inner relative overflow-hidden shrink-0">
          <div className="max-w-7xl mx-auto flex items-center">
            <div className="flex items-center shrink-0 mr-3 font-semibold text-xs tracking-wider uppercase bg-white/20 px-2.5 py-1 rounded-md">
              <Bell className="h-3.5 w-3.5 mr-1.5 animate-bounce" />
              Notice:
            </div>
            <div className="relative w-full overflow-hidden h-5">
              <div className="absolute flex space-x-12 animate-marquee whitespace-nowrap text-sm font-medium">
                {notices.map((notice, idx) => (
                  <span key={notice.id || idx} className="hover:underline cursor-pointer font-body">
                    📢 {notice.title} {notice.content ? `— ${notice.content}` : ''}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-surface py-16 sm:py-24 border-b border-border">
        {/* Animated Background Gradients & Particles */}
        <div className="gradient-bg-glow">
          <div className="glow-circle-1"></div>
          <div className="glow-circle-2"></div>
        </div>
        
        {/* Low-opacity Academic Particles */}
        <div className="absolute inset-0 pointer-events-none select-none z-0">
          <span className="absolute top-12 left-10 text-4xl opacity-15 font-heading font-extrabold animate-pulse">∑</span>
          <span className="absolute top-1/4 right-[15%] text-5xl opacity-10 animate-bounce" style={{ animationDuration: '6s' }}>🎓</span>
          <span className="absolute bottom-16 left-[20%] text-4xl opacity-15 animate-pulse" style={{ animationDuration: '5s' }}>📚</span>
          <span className="absolute bottom-24 right-10 text-3xl opacity-20 font-heading animate-bounce" style={{ animationDuration: '4s' }}>+</span>
          <span className="absolute top-1/3 left-1/3 text-3xl opacity-10 font-bold">π</span>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Hero Content Column */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8">
              
              {/* Glass container behind text content for premium readability */}
              <div className="glass p-6 sm:p-10 rounded-3xl shadow-xl space-y-6 text-center lg:text-left">
                <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-1.5 text-secondary text-xs sm:text-sm font-semibold tracking-wide">
                  <Sparkles className="h-4 w-4 text-blue-500 animate-spin" />
                  <span>Admissions Open for Academic Year 2026-27</span>
                </div>
                
                <h1 className="text-hero leading-[1.15] pb-1">
                  Quality Education.
                  <br />
                  <span className="text-secondary">Personal Attention.</span>
                  <br />
                  Proven Results.
                </h1>
                
                <p className="text-body-custom max-w-2xl mx-auto lg:mx-0">
                  Helping students from Classes 6–12 build academic excellence through structured learning, doubt-solving sessions, regular assessments, and expert guidance in Daudnagar.
                </p>

                <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
                  <Link
                    href="/contact?admission=true"
                    className="px-8 py-4 rounded-xl text-base font-bold font-body bg-secondary text-white hover:bg-secondary/90 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all text-center min-h-[48px] flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary cursor-pointer"
                  >
                    Enroll Now
                  </Link>
                  <Link
                    href="/contact"
                    className="px-8 py-4 rounded-xl text-base font-bold font-body bg-card border border-border text-brand-text hover:bg-surface shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all text-center min-h-[48px] flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary cursor-pointer"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>

            </div>

            {/* Hero Image Column */}
            <div className="lg:col-span-5 relative w-full aspect-square sm:aspect-[4/3] lg:aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-card transform hover:rotate-1 hover:scale-[1.01] transition-all duration-300">
              <SafeImage
                src={HERO_IMAGE_URL}
                alt="Students studying at Gyan Kunj Evening Classes"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="bg-background py-12 relative z-20 -mt-8 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="bg-card rounded-2xl shadow-lg border border-border p-6 sm:p-10 grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <motion.div 
                key={idx} 
                variants={itemVariants}
                className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-2"
              >
                <div className="bg-blue-50 p-3 rounded-xl text-secondary border border-blue-100">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-2xl font-bold font-heading text-brand-text mt-2">
                  {metric.value}
                </span>
                <span className="text-sm font-semibold font-body text-brand-text">
                  {metric.label}
                </span>
                <span className="text-xs text-muted font-body">
                  {metric.desc}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Core Philosophy Section */}
      <section className="section-padding bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-[760px] mx-auto mb-12">
            <span className="section-badge">METHODOLOGY</span>
            <h2 className="text-section text-brand-text mt-6">
              Where Discipline, Guidance, and Success Meet
            </h2>
            <p className="text-body-custom mt-6">
              Gyan Kunj Evening Classes is designed specifically to meet the academic needs of school students in Daudnagar. We bridge learning gaps and build confident foundations.
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div 
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -4, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.08)' }}
                  className="bg-card rounded-xl border border-border p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between h-full"
                >
                  <div className="space-y-4">
                    <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center text-secondary border border-blue-100">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-card-title">
                      {item.title}
                    </h3>
                    <p className="text-sm font-body text-muted leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Programs Preview Section */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="space-y-3">
              <span className="section-badge">Our Programs</span>
              <h2 className="text-section text-brand-text mt-2">Structured Curriculum For All Grades</h2>
            </div>
            <Link 
              href="/courses" 
              className="text-secondary font-bold font-body text-sm flex items-center hover:underline mt-4 md:mt-0 min-h-[44px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary rounded"
            >
              View Detailed Courses <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            
            {/* Card 1 */}
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="border border-border rounded-2xl p-8 bg-surface hover:bg-card hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full min-h-[500px]"
            >
              <div>
                <span className="bg-border text-brand-text text-xs font-semibold px-3 py-1 rounded-full font-body uppercase">Grades 6–8</span>
                <h3 className="text-card-title text-brand-text mt-6 mb-2 max-w-xs text-wrap-balance leading-[1.1] min-h-[56px] flex items-center">
                  Foundation Program
                </h3>
                <p className="text-muted font-body text-sm leading-relaxed mb-6">
                  Builds basic logic and numerical fluency. Focuses heavily on Math, Science, and English to prepare children for high school rigor.
                </p>
                <ul className="space-y-2.5 text-sm text-brand-text font-body mb-8">
                  <li className="flex items-center">✅ Mathematics (Arithmetic & Geometry)</li>
                  <li className="flex items-center">✅ General Science (Physics & Biology)</li>
                  <li className="flex items-center">✅ English Grammar & Writing Skills</li>
                </ul>
              </div>
              <Link href="/courses" className="text-secondary font-bold text-sm flex items-center hover:underline min-h-[44px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary rounded">
                Explore subjects <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="border-2 border-secondary rounded-2xl p-8 bg-card shadow-md relative flex flex-col justify-between h-full min-h-[500px]"
            >
              <div className="absolute -top-3 right-6 bg-secondary text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider font-body">
                Popular
              </div>
              <div>
                <span className="bg-blue-100 text-secondary text-xs font-semibold px-3 py-1 rounded-full font-body uppercase">Grades 9–10</span>
                <h3 className="text-card-title text-brand-text mt-6 mb-2 max-w-xs text-wrap-balance leading-[1.1] min-h-[56px] flex items-center">
                  Academic Excellence Program
                </h3>
                <p className="text-muted font-body text-sm leading-relaxed mb-6">
                  Comprehensive training targeting Board Examination preparation. Instills analytical understanding and answers layout practice.
                </p>
                <ul className="space-y-2.5 text-sm text-brand-text font-body mb-8">
                  <li className="flex items-center">✅ Board Syllabus Mastery (Math & Science)</li>
                  <li className="flex items-center">✅ Social Sciences & Humanities</li>
                  <li className="flex items-center">✅ Weekly Mock Tests & Writing Feedback</li>
                </ul>
              </div>
              <Link href="/courses" className="text-secondary font-bold text-sm flex items-center hover:underline min-h-[44px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary rounded">
                Explore subjects <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="border border-border rounded-2xl p-8 bg-surface hover:bg-card hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full min-h-[500px]"
            >
              <div>
                <span className="bg-border text-brand-text text-xs font-semibold px-3 py-1 rounded-full font-body uppercase">Grades 11–12</span>
                <h3 className="text-card-title text-brand-text mt-6 mb-2 max-w-xs text-wrap-balance leading-[1.1] min-h-[56px] flex items-center">
                  Senior Secondary Program
                </h3>
                <p className="text-muted font-body text-sm leading-relaxed mb-6">
                  Specialized intermediate streams. Designed to maximize score cards in BSEB / CBSE exams and build competitive foundation.
                </p>
                <ul className="space-y-2.5 text-sm text-brand-text font-body mb-8">
                  <li className="flex items-center">✅ Science Stream (PCMB Syllabus)</li>
                  <li className="flex items-center">✅ Commerce Stream (Accountancy, Economics)</li>
                  <li className="flex items-center">✅ Previous Year Question Papers Solving</li>
                </ul>
              </div>
              <Link href="/courses" className="text-secondary font-bold text-sm flex items-center hover:underline min-h-[44px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary rounded">
                Explore subjects <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* Trust & Testimonial Section (Upgraded contrast and layout) */}
      <section className="section-padding bg-surface border-t border-b border-border relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-100 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-[760px] mx-auto mb-12">
            <span className="section-badge">Testimonials</span>
            <h2 className="text-section text-brand-text mt-6">
              What Parents & Students Say
            </h2>
            <p className="text-body-custom mt-6">
              Hear directly from the families of Daudnagar who have trusted us with their academic journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Testimonial 1 */}
            <div className="bg-card border border-border rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden">
              <Quote className="absolute top-6 right-6 text-blue-100/60 h-12 w-12 pointer-events-none shrink-0" />
              <div className="relative z-10">
                <div className="flex text-amber-500 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="text-brand-text font-body text-sm italic mb-8 leading-relaxed">
                  &quot;The weekly tests and personal attention my son received here helped him score 92% in his Class 10 Board exams. The environment is extremely disciplined.&quot;
                </p>
              </div>
              <div className="pt-4 border-t border-border flex items-center space-x-3.5">
                <div className="bg-blue-50 text-secondary border border-blue-100 rounded-full h-10 w-10 flex items-center justify-center font-bold text-sm shrink-0">
                  RK
                </div>
                <div>
                  <h4 className="text-brand-text font-bold font-heading text-sm">Rajesh Kumar</h4>
                  <span className="text-[11px] text-muted font-body block">Parent of Class 10 Student</span>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-card border border-border rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden">
              <Quote className="absolute top-6 right-6 text-blue-100/60 h-12 w-12 pointer-events-none shrink-0" />
              <div className="relative z-10">
                <div className="flex text-amber-500 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="text-brand-text font-body text-sm italic mb-8 leading-relaxed">
                  &quot;I was struggling with Physics and Mathematics in Class 11. The teacher here explains basic concepts so well and clarifies my doubts even after class hours.&quot;
                </p>
              </div>
              <div className="pt-4 border-t border-border flex items-center space-x-3.5">
                <div className="bg-blue-50 text-secondary border border-blue-100 rounded-full h-10 w-10 flex items-center justify-center font-bold text-sm shrink-0">
                  SK
                </div>
                <div>
                  <h4 className="text-brand-text font-bold font-heading text-sm">Sneha Kumari</h4>
                  <span className="text-[11px] text-muted font-body block">Class 12 Science Student</span>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-card border border-border rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden">
              <Quote className="absolute top-6 right-6 text-blue-100/60 h-12 w-12 pointer-events-none shrink-0" />
              <div className="relative z-10">
                <div className="flex text-amber-500 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="text-brand-text font-body text-sm italic mb-8 leading-relaxed">
                  &quot;Small batch size makes a huge difference. Teachers check our notebooks daily and track whether we submit assignments on time. Highly recommended coaching.&quot;
                </p>
              </div>
              <div className="pt-4 border-t border-border flex items-center space-x-3.5">
                <div className="bg-blue-50 text-secondary border border-blue-100 rounded-full h-10 w-10 flex items-center justify-center font-bold text-sm shrink-0">
                  AA
                </div>
                <div>
                  <h4 className="text-brand-text font-bold font-heading text-sm">Amir Alam</h4>
                  <span className="text-[11px] text-muted font-body block">Parent of Class 8 Student</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Rebuilt WhatsApp Bot Section */}
      <section className="section-padding bg-card border-b border-border text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 relative z-10">
          <span className="section-badge text-emerald-600 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-100 inline-block">
            Support Desk
          </span>
          <h2 className="text-section text-brand-text">
            Need Instant Help?
          </h2>
          <p className="text-body-custom max-w-xl mx-auto">
            Chat directly with our admission assistant on WhatsApp to get information about courses, schedules, admissions, and counseling.
          </p>
          <div className="pt-4">
            <a
              href="https://wa.me/917488787648?text=Hello%20Gyan%20Kunj%20Classes%20I%20have%20an%20admission%20enquiry"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl text-base font-bold font-body bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all inline-flex items-center space-x-2.5 min-h-[48px] cursor-pointer"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436.002 9.858-4.384 9.86-9.778.002-2.613-1.015-5.069-2.863-6.92C16.621 2.056 14.167 1.04 11.56 1.04 6.123 1.04 1.701 5.427 1.699 10.82c0 1.695.452 3.352 1.309 4.83l-.986 3.6 3.693-.97c1.547.844 3.09 1.274 4.632 1.274zM17.65 14.86c-.3-.15-1.77-.874-2.046-.975-.276-.101-.476-.15-.676.15-.2.3-.775.975-.95 1.175-.175.2-.35.225-.65.075-.3-.15-1.265-.467-2.41-1.485-.89-.795-1.49-1.77-1.665-2.07-.175-.3-.019-.462.13-.612.135-.135.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.676-1.628-.926-2.228-.244-.588-.492-.508-.676-.517-.175-.008-.375-.01-.575-.01-.2 0-.525.075-.8.375-.276.3-1.05 1.025-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.11 3.224 5.11 4.525.714.31 1.27.495 1.704.633.717.228 1.37.195 1.887.118.575-.085 1.77-.724 2.02-1.388.25-.663.25-1.23.175-1.35-.075-.12-.275-.17-.575-.32z" />
              </svg>
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Enrollment Call to Action */}
      <section className="section-padding bg-blue-50 border-t border-b border-blue-100 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-section text-brand-text">
            Ready to Build a Strong Foundation?
          </h2>
          <p className="text-body-custom max-w-xl mx-auto">
            Admissions for the current academic session are actively ongoing. Register online today to secure a seat.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Link
              href="/contact?admission=true"
              className="px-8 py-3.5 rounded-lg text-sm font-bold font-body bg-secondary text-white hover:bg-secondary/90 shadow-md transform hover:-translate-y-0.5 transition-all min-h-[48px] flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary cursor-pointer"
            >
              Fill Admission Form
            </Link>
            <Link
              href="tel:+917488787648"
              className="px-8 py-3.5 rounded-lg text-sm font-bold font-body bg-card border border-border text-brand-text hover:bg-surface shadow-sm transform hover:-translate-y-0.5 transition-all min-h-[48px] flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary cursor-pointer"
            >
              Call Admission Office
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
