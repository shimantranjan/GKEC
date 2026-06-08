'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, Mail, MapPin, BookOpen, ArrowRight } from 'lucide-react';

export default function Footer() {
  const pathname = usePathname();

  // Hide Footer on Admin dashboard pages
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 border-t border-border text-brand-text">
      {/* Top Footer Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Column 1: Brand, Mission, CTA */}
          <div className="space-y-5">
            <Link href="/" className="flex items-center space-x-3 group min-h-[48px] py-1">
              <div className="bg-secondary p-2 rounded-lg text-white shadow-md">
                <BookOpen className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold font-heading leading-none">
                  Gyan Kunj
                </span>
                <span className="text-xs text-secondary font-medium tracking-widest uppercase mt-0.5">
                  Evening Classes
                </span>
              </div>
            </Link>
            <p className="text-sm font-body text-muted leading-relaxed">
              Building Strong Foundations for Academic Excellence. Daudnagar&apos;s premier coaching classes for school curriculums and board examinations.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <Link
                href="/contact?admission=true"
                className="inline-flex items-center space-x-2 bg-secondary hover:bg-secondary/90 text-white font-bold font-body text-xs px-4 py-2.5 rounded-lg shadow-sm transition-all min-h-[40px] cursor-pointer"
              >
                <span>Register Online</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
              
              <div className="flex space-x-3.5 pt-1 sm:pt-0">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-secondary transition-colors p-1" aria-label="Facebook">
                  <svg className="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v-6.987C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-secondary transition-colors p-1" aria-label="Instagram">
                  <svg className="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.008 3.74.052 1.036.047 1.6.22 1.974.366.495.192.847.419 1.218.79.37.371.597.723.79 1.218.146.374.32.938.366 1.974.044.956.052 1.29.052 3.74s-.008 2.784-.052 3.74c-.047 1.036-.22 1.6-.366 1.974-.192.495-.419.847-.79 1.218-.371.37-.723.597-1.218.79-.374.146-.938.32-1.974.366-.956.044-1.29.052-3.74.052s-2.784-.008-3.74-.052c-1.036-.047-1.6-.22-1.974-.366-.495-.192-.847-.419-1.218-.79-.37-.371-.597-.723-.79-1.218-.146-.374-.32-.938-.366-1.974-.044-.956-.052-1.29-.052-3.74s.008-2.784.052-3.74c.047-1.036.22-1.6.366-1.974.192-.495.419-.847.79-1.218.371-.37.723-.597 1.218-.79.374-.146.938-.32 1.974-.366.956-.044 1.29-.052 3.74-.052zm0 1.936c-2.39 0-2.674.01-3.618.052-.868.04-1.34.184-1.652.307-.414.16-.708.352-.1.02-.712.313-.312.504-.5.712-.16.414-.352.708-.504.1.313-.868-.04-1.34-.184-1.652-.307-.312-.16-.504-.352-.712-.504-.414-.16-.708-.352-1.102-.313-.868-.04-1.34-.184-1.652-.307-.312.16-.504.352-.712.504s-.504.352-.712.504c-.313.123-.784.267-1.652.307-.944.043-1.228.052-3.618.052s-2.674-.01-3.618-.052c-.868-.04-1.34-.184-1.652-.307-.312-.16-.504-.352-.712-.504-.414-.16-.708-.352-1.102-.313-.868.04-1.34.184-1.652.307-.312.16-.504.352-.712.504s-.504.352-.712.504c-.313.123-.784.267-1.652.307-.944.043-1.228.052-3.618.052zm0 2.9c-2.827 0-5.12 2.293-5.12 5.12s2.293 5.12 5.12 5.12 5.12-2.293 5.12-5.12-2.293-5.12-5.12-5.12zm0 8.304c-1.758 0-3.184-1.426-3.184-3.184 0-1.758 1.426-3.184 3.184-3.184 1.758 0 3.184 1.426 3.184 3.184 0 1.758-1.426 3.184-3.184 3.184zm5.823-8.87a1.18 1.18 0 11-2.36 0 1.18 1.18 0 012.36 0z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-secondary transition-colors p-1" aria-label="YouTube">
                  <svg className="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.815c-.23.861-.907 1.538-1.768 1.768C18.255 19.998 15 20 15 20s-3.255 0-4.815-.418c-.861-.23-1.538-.907-1.768-1.768C8.002 15.255 8 12 8 12s0-3.255.418-4.815c.23-.861.907-1.538 1.768-1.768C10.745 5.002 14 5 14 5s3.255 0 4.812.418zM9.75 15.02l5.75-3.02-5.75-3.02v6.04z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-secondary transition-colors p-1" aria-label="LinkedIn">
                  <svg className="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-brand-text font-bold font-heading text-sm uppercase tracking-wider mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3.5 font-body text-sm text-muted">
              <li>
                <Link href="/" className="hover:text-secondary transition-colors">
                  Home Page
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-secondary transition-colors">
                  About Our Mission
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-secondary transition-colors">
                  Programs & Courses
                </Link>
              </li>
              <li>
                <Link href="/results" className="hover:text-secondary transition-colors">
                  Academic Results
                </Link>
              </li>
              <li>
                <Link href="/faculty" className="hover:text-secondary transition-colors">
                  Meet Our Faculty
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-secondary transition-colors">
                  Classroom Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-secondary transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Programs */}
          <div>
            <h3 className="text-brand-text font-bold font-heading text-sm uppercase tracking-wider mb-6">
              Programs
            </h3>
            <ul className="space-y-3.5 font-body text-sm text-muted">
              <li>
                <Link href="/courses?tab=foundation" className="hover:text-secondary transition-colors">
                  Foundation (Classes 6–8)
                </Link>
              </li>
              <li>
                <Link href="/courses?tab=excellence" className="hover:text-secondary transition-colors">
                  Academic Excellence (Classes 9–10)
                </Link>
              </li>
              <li>
                <Link href="/courses?tab=secondary" className="hover:text-secondary transition-colors">
                  Senior Secondary (Classes 11–12 Science)
                </Link>
              </li>
              <li>
                <Link href="/courses?tab=secondary" className="hover:text-secondary transition-colors">
                  Senior Secondary (Classes 11–12 Commerce)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Google Maps */}
          <div className="space-y-6">
            <div>
              <h3 className="text-brand-text font-bold font-heading text-sm uppercase tracking-wider mb-4">
                Contact
              </h3>
              <ul className="space-y-3.5 font-body text-sm text-muted">
                <li className="flex items-start">
                  <MapPin className="h-4 w-4 text-secondary shrink-0 mr-3 mt-1" />
                  <span>
                    Gyan Kunj Evening Classes,
                    <br />Daudnagar, Aurangabad,
                    <br />Bihar, India - 824113
                  </span>
                </li>
                <li className="flex items-center">
                  <Phone className="h-4 w-4 text-secondary shrink-0 mr-3" />
                  <a href="tel:+917488787648" className="hover:text-secondary transition-colors">
                    +91 74887 87648
                  </a>
                </li>
                <li className="flex items-center">
                  <Mail className="h-4 w-4 text-secondary shrink-0 mr-3" />
                  <a href="mailto:info@gyankunjclasses.com" className="hover:text-secondary transition-colors">
                    info@gyankunjclasses.com
                  </a>
                </li>
              </ul>
            </div>

            {/* Google Maps Button Box */}
            <div className="rounded-xl overflow-hidden border border-border shadow-sm bg-card p-3 relative flex items-center justify-center">
              <div className="text-center w-full">
                <span className="text-[11px] text-muted font-body block mb-2">Location: Daudnagar, Bihar</span>
                <a
                  href={process.env.NEXT_PUBLIC_GOOGLE_MAP_URL || "https://maps.google.com/?q=Gyan+Kunj+Evening+Classes+Daudnagar+Aurangabad+Bihar"}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full text-center inline-flex items-center justify-center space-x-1 text-xs font-semibold bg-secondary hover:bg-secondary/90 text-white py-2 rounded-lg transition-colors cursor-pointer min-h-[36px]"
                >
                  <MapPin className="h-3.5 w-3.5 mr-1" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Footer Section */}
      <div className="border-t border-border bg-slate-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center text-xs text-muted font-body">
          <p>
            &copy; {currentYear} Gyan Kunj Evening Classes. Daudnagar, Aurangabad, Bihar.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0 items-center">
            <Link href="/login" className="hover:text-slate-900 transition-colors">
              Admin Portal
            </Link>
            <span>|</span>
            <span className="text-muted font-medium">Built for Academic Excellence</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
