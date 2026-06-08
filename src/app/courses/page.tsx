'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  BookOpen, 
  Clock, 
  Calendar, 
  CheckCircle, 
  ArrowRight,
  GraduationCap
} from 'lucide-react';

const courses = [
  {
    id: 'foundation',
    grade: 'Classes 6–8',
    title: 'Foundation Program',
    tagline: 'Building Analytical & Mathematical Reasoning',
    duration: '1 Year Academic Session',
    timings: '03:30 PM - 05:00 PM',
    days: 'Monday to Saturday',
    subjects: ['Mathematics', 'Science', 'English'],
    features: [
      'Focus on basic logic and numerical fluency',
      'Daily doubt solving sessions',
      'English grammar & comprehension building exercises',
      'Monthly parent-teacher interaction'
    ],
    bgClass: 'from-blue-50/50 to-indigo-50/10 border-blue-100',
    badgeClass: 'bg-blue-100 text-blue-800'
  },
  {
    id: 'excellence',
    grade: 'Classes 9–10',
    title: 'Academic Excellence Program',
    tagline: 'Board Examination Focused Preparation',
    duration: '1 Year Academic Session',
    timings: '05:00 PM - 06:30 PM',
    days: 'Monday to Saturday',
    subjects: ['Mathematics', 'Science', 'Social Science', 'English'],
    features: [
      'Syllabus alignment with BSEB (Bihar Board) & CBSE guidelines',
      'Rigorous weekly tests simulating board exam patterns',
      'Special sessions for answer-writing presentation',
      'Previous 10-year question papers solving'
    ],
    bgClass: 'from-blue-50/80 to-blue-100/20 border-secondary/30 ring-2 ring-secondary/5',
    badgeClass: 'bg-secondary text-white'
  },
  {
    id: 'secondary',
    grade: 'Classes 11–12',
    title: 'Senior Secondary Program',
    tagline: 'Specialized Intermediate Streams',
    duration: '2 Years Board Program',
    timings: '06:30 PM - 08:00 PM',
    days: 'Monday to Saturday',
    streams: [
      {
        name: 'Science Stream',
        subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English']
      },
      {
        name: 'Commerce Stream',
        subjects: ['Accountancy', 'Business Studies', 'Economics', 'English']
      }
    ],
    features: [
      'In-depth conceptual lectures per topic',
      'Practical problem-solving worksheets',
      'Specialized subject faculties',
      'Regular test analysis to identify weak areas'
    ],
    bgClass: 'from-slate-50/80 to-slate-100/20 border-border',
    badgeClass: 'bg-border text-brand-text'
  }
];

export default function CoursesPage() {
  const tabs: Array<'all' | 'foundation' | 'excellence' | 'secondary'> = [
    'all',
    'foundation',
    'excellence',
    'secondary'
  ];

  const [activeTab, setActiveTab] = useState<typeof tabs[number]>('all');

  const filteredCourses = activeTab === 'all' 
    ? courses 
    : courses.filter(c => c.id === activeTab);

  return (
    <div className="bg-surface section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-[760px] mx-auto mb-12">
          <span className="section-badge text-secondary bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
            Our Programs
          </span>
          <h1 className="text-section text-brand-text mt-6">
            Choose the Path to Academic Success
          </h1>
          <p className="text-body-custom mt-6">
            We provide structured, age-appropriate educational coaching designed to help students master syllabus concepts and excel in evaluations.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-semibold font-body capitalize transition-all min-h-[44px] min-w-[44px] flex items-center justify-center whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary cursor-pointer ${
                activeTab === tab
                  ? 'bg-secondary text-white shadow-md'
                  : 'bg-card text-brand-text hover:bg-slate-100 border border-border'
              }`}
            >
              {tab === 'all' ? 'All Grades' : tab === 'secondary' ? 'Classes 11-12' : tab === 'excellence' ? 'Classes 9-10' : 'Classes 6-8'}
            </button>
          ))}
        </div>

        {/* Courses Cards Layout */}
        <div className="space-y-12">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className={`bg-card rounded-3xl p-8 md:p-12 shadow-xl border flex flex-col lg:flex-row gap-8 lg:gap-12 relative overflow-hidden bg-gradient-to-br h-full ${course.bgClass}`}
            >
              {/* Left Column: Grade, Title, Timings */}
              <div className="lg:w-5/12 space-y-6">
                <div>
                  <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider font-body whitespace-nowrap ${course.badgeClass}`}>
                    {course.grade}
                  </span>
                  <h2 className="text-card-title md:text-[28px] font-bold font-heading text-brand-text mt-4 mb-2 max-w-md text-wrap-balance leading-[1.1] min-h-[56px] flex items-center">
                    {course.title}
                  </h2>
                  <p className="text-sm font-semibold text-secondary font-body">
                    {course.tagline}
                  </p>
                </div>

                <div className="space-y-3 font-body text-sm text-brand-text bg-card/65 p-4 rounded-2xl border border-border/40">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 text-secondary shrink-0 mr-3" />
                    <span><strong>Duration:</strong> {course.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 text-secondary shrink-0 mr-3" />
                    <span><strong>Timings:</strong> {course.timings}</span>
                  </div>
                  <div className="flex items-center">
                    <BookOpen className="h-4 w-4 text-secondary shrink-0 mr-3" />
                    <span><strong>Days:</strong> {course.days}</span>
                  </div>
                </div>

                {/* Subjects Column */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-brand-text uppercase tracking-widest font-heading">Subjects Covered</h4>
                  
                  {course.subjects ? (
                    <div className="flex flex-wrap gap-2">
                      {course.subjects.map((sub, i) => (
                        <span key={i} className="bg-card border border-border text-brand-text text-xs font-medium px-3.5 py-1.5 rounded-lg font-body">
                          📘 {sub}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {course.streams?.map((stream, idx) => (
                        <div key={idx} className="bg-card/80 p-4 rounded-xl border border-border/50">
                          <h5 className="font-bold text-xs text-brand-text font-heading flex items-center mb-2">
                            <GraduationCap className="h-4 w-4 text-secondary mr-2" />
                            {stream.name}
                          </h5>
                          <div className="flex flex-wrap gap-1.5">
                            {stream.subjects.map((sub, i) => (
                              <span key={i} className="bg-surface border border-border text-muted text-xxs px-2.5 py-1 rounded-md font-body">
                                {sub}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Features & CTA */}
              <div className="lg:w-7/12 flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-brand-text uppercase tracking-widest font-heading">Program Features</h4>
                  <ul className="space-y-3">
                    {course.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-sm font-body text-muted">
                        <CheckCircle className="h-5 w-5 text-secondary shrink-0 mr-3 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-center sm:text-left">
                    <span className="text-xs text-muted block font-body">Academic Term</span>
                    <span className="text-sm font-bold text-brand-text font-body">Session 2026 - 2027</span>
                  </div>
                  <Link
                    href={`/contact?admission=true&class=${encodeURIComponent(course.grade)}`}
                    className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-secondary hover:bg-secondary/90 text-white font-bold font-body px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all min-h-[48px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
                  >
                    <span>Register Online</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom CTA info */}
        <div className="bg-primary text-white rounded-3xl p-8 md:p-12 shadow-xl mt-12 text-center space-y-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-blue-600/10 pointer-events-none"></div>
          <h3 className="text-2xl font-bold font-heading text-white">Confused About Stream Selection?</h3>
          <p className="text-slate-300 font-body max-w-xl mx-auto text-sm leading-relaxed">
            Our experienced counselors help students evaluate strengths and select matching science or commerce streams in Class 11.
          </p>
          <div>
            <Link
              href="/contact"
              className="inline-block bg-white hover:bg-slate-100 text-slate-900 font-bold font-body px-6 py-3 rounded-xl transition-all min-h-[48px] flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              Book Counseling Session
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
