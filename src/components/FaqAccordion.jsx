import React, { useState } from 'react';
import { CONTENT } from '../data/hotelManagement.content';
import { Search, ChevronDown, MessageSquare } from 'lucide-react';

export default function FaqAccordion() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openNumber, setOpenNumber] = useState('01');

  const faqs = CONTENT.faqs;

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleAccordion = (number) => {
    setOpenNumber(openNumber === number ? null : number);
  };

  return (
    <section id="faqs" className="py-12 sm:py-24 lg:py-32 bg-white relative border-t border-stone-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-7 sm:mb-12">
          <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] sm:tracking-[0.3em] text-[#8A4938] uppercase block mb-2 sm:mb-3 font-semibold">
            Everything you need to know.
          </span>
          <h2 className="font-serif text-2xl sm:text-5xl text-[#171D19] font-normal leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 max-w-lg mx-auto font-sans mt-2 sm:mt-3">
            All verified facts regarding hotel management courses, durations, lateral entry, facilities, and placements at ASET College.
          </p>

          {/* Search Questions Filter */}
          <div className="mt-5 sm:mt-8 relative max-w-md mx-auto">
            <Search className="w-4 h-4 text-[#8A4938] absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search questions (e.g. lateral, diploma, salary, internship)..."
              className="w-full pl-10 sm:pl-11 pr-4 py-2.5 sm:py-3 bg-[#FAF8F5] border border-stone-300 rounded-sm text-xs font-sans text-[#171D19] placeholder-stone-400 focus:border-[#8A4938] focus:bg-white focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* 11 Item Accordion List */}
        <div className="space-y-2.5 sm:space-y-3">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openNumber === faq.number;

              return (
                <div
                  key={faq.number}
                  className={`border rounded-sm transition-all duration-300 ${
                    isOpen
                      ? 'bg-[#FAF8F5] border-[#8A4938] shadow-xs'
                      : 'bg-white border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(faq.number)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.number}`}
                    className="w-full px-4 sm:px-6 py-3.5 sm:py-5 flex items-center justify-between text-left gap-3 sm:gap-4"
                  >
                    <div className="flex items-center gap-2.5 sm:gap-3.5">
                      <span className="font-mono text-[11px] sm:text-xs text-[#8A4938] font-bold shrink-0">
                        {faq.number}
                      </span>
                      <h3 className="font-serif text-sm sm:text-lg text-[#171D19] font-medium leading-snug">
                        {faq.question}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#8A4938] transition-transform duration-300 shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-answer-${faq.number}`}
                      role="region"
                      className="px-4 sm:px-6 pb-4 sm:pb-5 pt-1 text-xs sm:text-sm text-stone-700 font-sans leading-relaxed border-t border-stone-200/60 animate-fadeIn"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center bg-[#FAF8F5] border border-stone-200 rounded-sm space-y-3">
              <p className="text-sm text-stone-600">
                No questions match your search &ldquo;{searchTerm}&rdquo;.
              </p>
              <div className="pt-2">
                <a
                  href="https://wa.me/919159499973?text=Hi%20ASET%2C%20I%20have%20a%20question%20about%20Hotel%20Management."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono text-[#8A4938] hover:underline font-semibold"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Ask us on WhatsApp or call +91 91594 99973</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
