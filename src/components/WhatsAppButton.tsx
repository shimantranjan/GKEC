'use client';

import { usePathname } from 'next/navigation';

export default function WhatsAppButton() {
  const pathname = usePathname();

  // Hide WhatsApp floating button on Admin pages
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '917488787648'; // Region code 91 + Daudnagar number
  const message = 'Hello, I would like to enquire about admission at Gyan Kunj Evening Classes.';
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 group">
      {/* Tooltip */}
      <div className="absolute right-16 bottom-2 bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap font-body">
        Ask on WhatsApp 💬
      </div>
      
      {/* Pulse effect */}
      <span className="absolute inline-flex h-14 w-14 rounded-full bg-emerald-400 opacity-75 animate-ping"></span>
      
      {/* Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center h-14 w-14 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xl hover:scale-110 transform transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-300"
        aria-label="Enquire on WhatsApp"
      >
        <svg
          className="h-7 w-7 fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436.002 9.858-4.384 9.86-9.778.002-2.613-1.015-5.069-2.863-6.92C16.621 2.056 14.167 1.04 11.56 1.04 6.123 1.04 1.701 5.427 1.699 10.82c0 1.695.452 3.352 1.309 4.83l-.986 3.6 3.693-.97c1.547.844 3.09 1.274 4.632 1.274zM17.65 14.86c-.3-.15-1.77-.874-2.046-.975-.276-.101-.476-.15-.676.15-.2.3-.775.975-.95 1.175-.175.2-.35.225-.65.075-.3-.15-1.265-.467-2.41-1.485-.89-.795-1.49-1.77-1.665-2.07-.175-.3-.019-.462.13-.612.135-.135.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.676-1.628-.926-2.228-.244-.588-.492-.508-.676-.517-.175-.008-.375-.01-.575-.01-.2 0-.525.075-.8.375-.276.3-1.05 1.025-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.11 3.224 5.11 4.525.714.31 1.27.495 1.704.633.717.228 1.37.195 1.887.118.575-.085 1.77-.724 2.02-1.388.25-.663.25-1.23.175-1.35-.075-.12-.275-.17-.575-.32z" />
        </svg>
      </a>
    </div>
  );
}
