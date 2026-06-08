'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { MessageSquare, X, BookOpen } from 'lucide-react';

interface Message {
  sender: 'user' | 'assistant';
  text: string;
}

const PRESETS = [
  {
    id: 'courses',
    label: '📚 Course Info',
    question: 'What courses and subjects do you offer?',
    answer: 'We provide structured evening coaching programs designed for school and board exam excellence:\n\n• **Foundation Program (Classes 6–8)**: Core concepts in Mathematics, General Science, and English.\n• **Academic Excellence Program (Classes 9–10)**: Rigorous training targeting CBSE & Bihar Board Exams for Math, Science, Social Science, and English.\n• **Senior Secondary Program (Classes 11–12)**: \n  - *Science Stream*: Physics, Chemistry, Math, Biology, English.\n  - *Commerce Stream*: Accountancy, Business Studies, Economics, English.'
  },
  {
    id: 'fees',
    label: '💰 Fee Structure',
    question: 'What is the fee structure?',
    answer: 'Our fee structure is affordable and structured to support local families in Daudnagar:\n\n• **Foundation (Classes 6–8)**: Budget-friendly monthly packages.\n• **Board Preparation (Classes 9–10)**: Subject-wise or comprehensive package options.\n• **Intermediate (Classes 11–12)**: Stream-wise packages.\n\n*Note: We offer special concessions for toppers and meritorious students. To get a detailed quote tailored to your subject selection, please request a callback or visit our center.*'
  },
  {
    id: 'admission',
    label: '📝 Admission Process',
    question: 'How can I enroll or get admission?',
    answer: 'Admissions for the current academic session 2026-27 are open. Here is our simple process:\n\n1. **Register Online**: Fill out the quick form on our **Contact** page.\n2. **Counseling Meeting**: Visit our Daudnagar center with the student\'s past report sheets for a short performance review.\n3. **Seat Allocation**: Based on batch limits, we allocate seats. We maintain strict batch caps to ensure personal focus.'
  },
  {
    id: 'timings',
    label: '🕒 Class Timings',
    question: 'What are the class timings?',
    answer: 'All our classes are held in the evening to accommodate school hours:\n\n• **Classes 6–8**: 03:30 PM - 05:00 PM\n• **Classes 9–10**: 05:00 PM - 06:30 PM\n• **Classes 11–12**: 06:30 PM - 08:00 PM\n\nClasses run **Monday through Saturday** with scheduled weekly mock tests on weekends.'
  },
  {
    id: 'faculty',
    label: '👨‍🏫 Faculty Info',
    question: 'Who are the teachers at Gyan Kunj?',
    answer: 'Our students are mentored by experienced subject experts:\n\n• **R. K. Verma** (Director & Mathematics Faculty - 12+ years experience)\n• **S. K. Singh** (Co-Founder & Physics Faculty - B.Tech, 10+ years experience)\n• **Dr. A. P. Pandey** (Chemistry Faculty - Ph.D., 8+ years experience)\n• **M. D. Alam** (Commerce Head - CA-Inter, 9+ years experience)\n• **Neha Kumari** (English & Social Science Faculty - M.A., 6+ years experience)'
  },
  {
    id: 'whatsapp',
    label: '💬 Chat on WhatsApp',
    question: 'Can I chat with an admission counselor directly?',
    answer: 'Yes! Click the button below to text our admission desk on WhatsApp directly. We can help clarify schedule timings, syllabus queries, and fee details.\n\n👉 [Open WhatsApp Chat](https://wa.me/917488787648?text=Hello%20I%20have%20an%20admission%20enquiry)'
  },
  {
    id: 'contact',
    label: '📞 Call / Location',
    question: 'What is your contact number and address?',
    answer: 'You can contact us or visit our Daudnagar office:\n\n• **Phone**: +91 74887 87648\n• **Email**: info@gyankunjclasses.com\n• **Address**: Gyan Kunj Evening Classes, Daudnagar, Aurangabad, Bihar - 824113\n• **Timings**: 03:00 PM - 08:00 PM (Monday - Saturday)'
  }
];

export default function GKAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'assistant',
      text: 'Hello! I am **GK Assistant** for Gyan Kunj Evening Classes. Click one of the quick options below to get instant information about our courses, timings, and fees.'
    }
  ]);
  const pathname = usePathname();
  const chatEndRef = useRef<HTMLDivElement>(null);
  const isAdminPath = pathname?.startsWith('/admin');

  // Scroll to bottom of chat when messages change
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  if (isAdminPath) {
    return null;
  }

  const handlePresetClick = (preset: typeof PRESETS[0]) => {
    // Add User Message
    const userMsg: Message = { sender: 'user', text: preset.question };
    
    // Add Assistant Message
    const assistantMsg: Message = { sender: 'assistant', text: preset.answer };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
  };

  return (
    <div className="fixed bottom-24 right-6 z-40 font-body">
      
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center justify-center h-14 w-14 rounded-full bg-secondary hover:bg-secondary/90 text-white shadow-2xl hover:scale-105 transform transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer"
          aria-label="Open GK Assistant Chatbot"
        >
          <MessageSquare className="h-6 w-6" />
          <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold h-5 px-1.5 rounded-full flex items-center justify-center animate-pulse">
            Help
          </span>
        </button>
      )}

      {/* Chat window panel */}
      {isOpen && (
        <div className="w-[350px] sm:w-[380px] h-[500px] rounded-2xl border border-border bg-white shadow-2xl flex flex-col overflow-hidden animate-fadeIn backdrop-blur-md">
          
          {/* Header */}
          <div className="bg-secondary p-4 flex items-center justify-between text-white shrink-0">
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 p-2 rounded-lg">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-base font-heading tracking-wide leading-tight">GK Assistant</h3>
                <span className="text-[11px] text-blue-200 font-medium flex items-center">
                  <span className="h-2 w-2 bg-emerald-400 rounded-full inline-block mr-1.5 animate-pulse"></span>
                  Admissions Helper (Online)
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              aria-label="Close GK Assistant"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-slate-50/50">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3.5 text-sm leading-relaxed shadow-sm font-body ${
                    msg.sender === 'user'
                      ? 'bg-secondary text-white rounded-br-none'
                      : 'bg-white border border-border text-brand-text rounded-bl-none'
                  }`}
                >
                  <p className="whitespace-pre-line text-xs sm:text-sm">
                    {msg.text.split('\n').map((line, idx) => {
                      // Custom markdown parser for bold links and simple lists
                      let content: React.ReactNode = line;
                      if (line.includes('**')) {
                        const parts = line.split('**');
                        content = parts.map((part, i) => i % 2 === 1 ? <strong key={i} className="font-bold">{part}</strong> : part);
                      }
                      
                      // Match markdown links: [text](url)
                      const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/;
                      if (typeof content === 'string' && linkRegex.test(content)) {
                        const match = content.match(linkRegex);
                        if (match) {
                          const [full, text, url] = match;
                          const parts = content.split(full);
                          content = (
                            <>
                              {parts[0]}
                              <a
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-secondary font-bold hover:underline"
                              >
                                {text}
                              </a>
                              {parts[1]}
                            </>
                          );
                        }
                      }

                      return <span key={idx} className="block mt-0.5">{content}</span>;
                    })}
                  </p>
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Preset options block */}
          <div className="p-3 border-t border-border bg-white shrink-0">
            <span className="text-[11px] font-bold text-muted uppercase tracking-wider block mb-2 px-1">
              Select a Topic to Ask:
            </span>
            <div className="flex flex-wrap gap-1.5 max-h-[120px] overflow-y-auto pb-1">
              {PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => handlePresetClick(preset)}
                  className="bg-slate-50 hover:bg-blue-50 text-secondary border border-border hover:border-secondary/40 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
