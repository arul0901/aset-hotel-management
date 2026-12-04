import React from 'react';
import { CONTENT } from '../data/hotelManagement.content';
import { ArrowUpRight, Compass, Award, Users } from 'lucide-react';

const icons = [Compass, Award, Users];

export default function LearningExperiences() {
  const experiences = CONTENT.practical.experiences; // 07, 08, 09

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-7 sm:mb-12">
          <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] sm:tracking-[0.3em] text-[#8A4938] uppercase block mb-1.5 sm:mb-2 font-semibold">
            Experiential Curriculum
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#171D19] font-normal">
            Learning Experiences Beyond Campus Walls.
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 font-sans mt-1.5 sm:mt-2">
            Structured full-semester internships, property study visits, executive masterclasses, and outbound leadership retreats.
          </p>
        </div>

        {/* 3 Column Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-6">
          {experiences.map((exp, idx) => {
            const Icon = icons[idx] || Compass;

            return (
              <div
                key={exp.id}
                className="p-4 sm:p-7 bg-[#FAF8F5] border border-stone-200 rounded-sm flex flex-col justify-between hover:border-[#8A4938] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5 sm:mb-4">
                    <span className="font-mono text-[11px] sm:text-xs text-[#8A4938] font-bold">
                      Experience {exp.id}
                    </span>
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#8A4938]" />
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl text-[#171D19] mb-1.5 sm:mb-2 font-medium">
                    {exp.name}
                  </h3>

                  <p className="text-xs text-stone-600 font-sans leading-relaxed">
                    {exp.desc}
                  </p>
                </div>

                <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-stone-200/80 space-y-1.5 sm:space-y-2">
                  {exp.links.map((link) => (
                    <a
                      key={link.text}
                      href={link.url}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#8A4938] hover:text-[#723c2d] font-semibold"
                    >
                      <span>{link.text}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
