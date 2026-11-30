import React from 'react';
import { CONTENT } from '../data/hotelManagement.content';
import { Sparkles } from 'lucide-react';

export default function CareerPath({ onOpenCounselling }) {
  const { startAs, growInto, otherPaths, statement, packages, experienceNote } = CONTENT.careers;

  return (
    <section id="careers" className="py-24 sm:py-32 bg-[#FAF8F5] border-t border-stone-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-mono tracking-[0.3em] text-[#D97706] uppercase block mb-3 font-bold">
              {CONTENT.careers.badge} · Professional Trajectory
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#111827] font-normal leading-tight">
              {CONTENT.careers.headline}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 max-w-sm font-sans">
            Clear career progression from immediate entry-level launchpad roles to general manager positions and hospitality entrepreneurship.
          </p>
        </div>

        {/* Pinned Salary Packages Statement Banner */}
        <div className="mb-14 p-6 sm:p-8 rounded-sm bg-gradient-to-r from-red-50/70 via-amber-50/70 to-sky-50/70 border border-amber-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-[10px] font-mono tracking-widest uppercase text-[#DC2626] block font-bold">
              Placement Benchmark
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#111827]">
              {statement}
            </h3>
            <p className="text-xs sm:text-sm text-stone-700 font-sans max-w-xl">
              Career packages range from <strong className="text-[#DC2626] font-bold">{packages.range}</strong>, {packages.qualifier}
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="text-center px-4 py-2.5 bg-white border border-sky-200 rounded-sm shadow-2xs">
              <span className="text-[10px] font-mono text-[#0284C7] uppercase block font-bold">Starting</span>
              <span className="font-serif text-lg text-[#111827] font-bold">₹2.64 LPA</span>
            </div>
            <div className="text-center px-4 py-2.5 bg-white border border-red-200 rounded-sm shadow-2xs">
              <span className="text-[10px] font-mono text-[#DC2626] uppercase block font-bold">Top Package</span>
              <span className="font-serif text-xl text-[#DC2626] font-bold">₹20.00 LPA</span>
            </div>
          </div>
        </div>

        {/* Three Stage Career Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Stage 1: Start your career as (Ocean Blue) */}
          <div className="p-6 sm:p-8 bg-white border-t-4 border-t-[#0284C7] border border-stone-200 rounded-sm shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-1 bg-sky-50 text-[#0284C7] font-mono text-[10px] uppercase tracking-wider rounded-sm font-bold">
                  Stage 01
                </span>
                <span className="text-xs font-mono text-[#0284C7] font-bold">Day One Launch</span>
              </div>
              <h3 className="font-serif text-2xl text-[#111827] mb-2 font-medium">
                Start your career as:
              </h3>
              <p className="text-xs text-stone-500 mb-6 font-sans">
                Immediate positions across 5-star hotel divisions upon graduation.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {startAs.map((role) => (
                  <div
                    key={role}
                    className="p-2.5 rounded-sm bg-sky-50/40 border border-sky-100 text-xs font-sans text-stone-800 font-medium"
                  >
                    {role}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-stone-200 text-[11px] font-mono text-stone-500">
              12 direct verified entry pathways.
            </div>
          </div>

          {/* Stage 2: Grow into (Crimson Red) */}
          <div className="p-6 sm:p-8 bg-white border-t-4 border-t-[#DC2626] border border-red-200 rounded-sm shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-1 bg-red-50 text-[#DC2626] font-mono text-[10px] uppercase tracking-wider rounded-sm font-bold">
                  Stage 02
                </span>
                <span className="text-xs font-mono text-[#DC2626] font-bold">Leadership</span>
              </div>
              <h3 className="font-serif text-2xl text-[#111827] mb-2 font-medium">
                Grow into:
              </h3>
              <p className="text-xs text-stone-500 mb-6 font-sans italic">
                {experienceNote}
              </p>

              <div className="space-y-2">
                {growInto.map((role) => (
                  <div
                    key={role}
                    className="p-2.5 rounded-sm bg-red-50/40 border border-red-100 text-xs font-sans text-stone-900 font-semibold flex items-center justify-between"
                  >
                    <span>{role}</span>
                    <span className="text-[10px] font-mono text-[#DC2626] uppercase font-bold">Executive</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-stone-200 text-[11px] font-mono text-stone-500">
              8 executive leadership and general manager designations.
            </div>
          </div>

          {/* Stage 3: Other paths (Emerald Green) */}
          <div className="p-6 sm:p-8 bg-white border-t-4 border-t-[#16A34A] border border-stone-200 rounded-sm shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-1 bg-emerald-50 text-[#16A34A] font-mono text-[10px] uppercase tracking-wider rounded-sm font-bold">
                  Stage 03
                </span>
                <span className="text-xs font-mono text-[#16A34A] font-bold">Beyond Hotels</span>
              </div>
              <h3 className="font-serif text-2xl text-[#111827] mb-2 font-medium">
                Other paths:
              </h3>
              <p className="text-xs text-stone-500 mb-6 font-sans">
                Postgraduate university studies and culinary business ownership.
              </p>

              <div className="space-y-3">
                {otherPaths.map((path, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-sm bg-emerald-50/40 border border-emerald-100 text-xs font-sans text-stone-800 leading-relaxed flex items-start gap-2.5"
                  >
                    <Sparkles className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                    <span>{path}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-stone-200">
              <button
                onClick={() => onOpenCounselling()}
                className="w-full py-3 bg-gradient-to-r from-[#16A34A] to-[#0284C7] hover:from-[#15803D] hover:to-[#0369A1] text-white font-mono text-xs uppercase tracking-wider font-bold rounded-sm transition-all shadow-xs"
              >
                Discuss Career Goals with Placement Team
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
