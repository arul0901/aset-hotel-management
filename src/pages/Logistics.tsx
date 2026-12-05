import React, { useState, useRef, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  type MotionValue,
} from 'motion/react';
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Play,
  X,
  Volume2,
  VolumeX,
  BadgeCheck,
  Building2,
  Users,
  Clock,
  Plus,
  Minus,
  Check,
  CheckCircle2,
  Compass,
  Phone,
  Mail,
  MapPin,
  FileCheck2,
  Sparkles,
  GraduationCap,
  Globe,
} from 'lucide-react';

// Brand Assets & Video
const logisticsBgVideo = '';
const warehouseAirCargoImg = '/assets/images/warehouse-air-cargo.png';
const smartClassroomImg = '/assets/images/smart-classroom.png';
const portTectIndustryVisitImg = '/assets/images/port-tect-industry-visit.png';
const internationalStudentImg = '/assets/images/aset-student-logistics.png';
const industryAcademicPartnershipsImg = '/assets/images/industry-and-academic-partnerships.png';
const asetStudentsGroup = '/assets/images/aset-student-logistics.png';
const boatLogo = '/assets/images/boat-logo-clean.png';
const campusVideo = '';

// Student Success Stories Avatars
const lgAlumniArun = '/assets/images/aset-student-logistics.png';
const lgAlumniMeharaj = '/assets/images/aset-student-logistics.png';
const lgAlumniVarsha = '/assets/images/aset-student-logistics.png';
const homeStory1 = '/assets/images/life-team.jpg';
const homeStory2 = '/assets/images/life-visit.jpg';

// Recruiter & Partner Logos (fallback to local brand assets if external pack not present)
const logoMaersk = '/assets/brands/hm-logo-msc.webp';
const logoDhl = '/assets/brands/brand-emblem.webp';
const logoMsc = '/assets/brands/hm-logo-msc.webp';
const logoDbSchenker = '/assets/brands/brand-emblem.webp';
const logoTvs = '/assets/brands/brand-emblem.webp';
const logoDelhivery = '/assets/brands/brand-emblem.webp';
const logoAiSats = '/assets/brands/brand-emblem.webp';
const logoVsa = '/assets/brands/brand-emblem.webp';
const logoGalleon = '/assets/brands/brand-emblem.webp';
const logoPlanys = '/assets/brands/brand-emblem.webp';
const logoHaesok = '/assets/brands/brand-emblem.webp';

// Industry & Academic Partner Logos
const intiLogo = '/assets/images/boat-logo-clean.png';
const msuLogo = '/assets/brands/brand-emblem.webp';
const lscLogo = '/assets/images/boat-logo-clean.png';
const aaiLogo = '/assets/brands/brand-emblem.webp';
const muscatLogo = '/assets/brands/brand-emblem.webp';

// Import Logistics CSS Stylesheet
import './Logistics.css';

// Import Home Page Typography Components
import {
  ScrollHeading,
  ScrollParagraph,
  ScrollEyebrow,
  ScrollAction,
} from './ScrollTypography';

interface LogisticsProps {
  onOpenAdmissions?: () => void;
}

const BOOM = {
  stiffness: 620,
  damping: 15,
  stagger: 0.034,
};

function BoomText({
  text,
  className,
  startDelay = 0,
  reduce,
  accent = false,
}: {
  text: string;
  className?: string;
  startDelay?: number;
  reduce: boolean;
  accent?: boolean;
}) {
  const words = text.split(' ');
  let cursor = 0;

  return (
    <span className={className}>
      {words.map((word, wi) => {
        const letters = Array.from(word);
        const wordStart = cursor;
        cursor += letters.length + 1;
        return (
          <span
            key={`${word}-${wi}`}
            className={wi < words.length - 1 ? 'inline-block mr-[0.28em]' : 'inline-block'}
          >
            {letters.map((ch, li) => {
              const delay = startDelay + (wordStart + li) * BOOM.stagger;
              return (
                <motion.span
                  key={`${ch}-${li}`}
                  className={accent ? 'text-gradient-title inline-block' : 'inline-block'}
                  initial={reduce ? false : { opacity: 0, scale: 0.12, y: '0.65em' }}
                  animate={
                    reduce
                      ? { opacity: 1, scale: 1, y: 0 }
                      : { opacity: 1, scale: [0.12, 1.22, 1], y: 0 }
                  }
                  transition={
                    reduce
                      ? { duration: 0 }
                      : {
                          opacity: { duration: 0.16, delay },
                          y: { type: 'spring', stiffness: BOOM.stiffness, damping: BOOM.damping, delay },
                          scale: {
                            duration: 0.46,
                            delay,
                            times: [0, 0.52, 1],
                            ease: [0.16, 1, 0.3, 1],
                          },
                        }
                  }
                >
                  {ch}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}

interface LearningCardData {
  id: string;
  num: string;
  prefix: string;
  highlight: string;
  fullTitle: string;
  desc: string;
  tag: string;
  highlights: string[];
  img: string;
  imgPos: string;
  partners?: { name: string; logo: string | null }[];
}

function LearningStageCard({
  item,
  index,
  progress,
  reduce,
}: {
  item: LearningCardData;
  index: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  // Dwell-and-slide intervals so each card 01 -> 05 slides cleanly up over
  // the previous card and completely fills the single card frame.
  const slideRanges: [number, number][] = [
    [0, 0],
    [0.10, 0.22],
    [0.34, 0.46],
    [0.58, 0.70],
    [0.82, 0.92],
  ];
  const [start, end] = slideRanges[index] || [0, 0];
  const y = useTransform(progress, [start, end], index === 0 ? ['0%', '0%'] : ['100%', '0%']);

  return (
    <motion.div
      style={{
        y: reduce || index === 0 ? '0%' : y,
        zIndex: 10 + index,
      }}
      className={`absolute inset-0 bg-white p-4 sm:p-6 lg:p-5 xl:p-6 text-stone-950 flex flex-col lg:items-stretch overflow-y-auto lg:overflow-hidden will-change-transform ${
        index > 0 ? 'border-t border-stone-300/90 rounded-t-[1.75rem] sm:rounded-t-[2.25rem]' : ''
      }`}
    >
      <div className="relative z-10 w-full h-full flex flex-col lg:grid lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-6 items-stretch">
        {/* LEFT SIDE: Content & Pills (Red, Black & Orange) */}
        <div className="lg:col-span-5 shrink-0 lg:py-2 lg:pl-4 xl:pl-6 lg:flex lg:flex-col lg:justify-center space-y-2.5 sm:space-y-3 lg:space-y-3.5 xl:space-y-4 order-2 lg:order-1">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
              {item.tag}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl md:text-[1.75rem] lg:text-[2.1rem] xl:text-[2.45rem] font-serif font-semibold tracking-tight text-stone-950 leading-[1.14]">
            {item.prefix}{' '}
            <span className="text-gradient-title font-medium">{item.highlight}</span>
          </h3>

          <p className="text-xs sm:text-sm lg:text-[15.5px] text-stone-800 leading-relaxed font-sans max-w-xl sm:max-w-none lg:max-w-xl">
            {item.desc}
          </p>

          {item.partners ? (
            <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-0.5">
              {item.partners.map((partner) => (
                <div
                  key={partner.name}
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[#faf8f5] border border-stone-200/90 text-[10px] sm:text-xs font-sans font-semibold text-stone-900 shadow-2xs"
                >
                  {partner.logo && (
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="h-3.5 sm:h-4 w-auto max-w-[40px] object-contain shrink-0"
                    />
                  )}
                  <span>{partner.name}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-0.5">
              {item.highlights.map((hl) => (
                <span
                  key={hl}
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[#faf8f5] border border-stone-200/90 text-[10px] sm:text-xs font-sans font-semibold text-stone-900"
                >
                  <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#dc2626] shrink-0" />
                  <span>{hl}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT SIDE: Framed Image */}
        <div className="lg:col-span-7 order-1 lg:order-2 flex-1 min-h-[210px] sm:min-h-[260px] lg:h-full flex flex-col">
          <div className="relative w-full h-full flex-1 rounded-2xl sm:rounded-3xl overflow-hidden bg-stone-100 border border-stone-200/90 group">
            <img
              src={item.img}
              alt={item.fullTitle}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
              style={{ objectPosition: item.imgPos }}
              className="w-full h-full object-cover select-none transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none"
            />

            <div className="absolute top-3 right-3 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#dc2626] border border-red-400/50 shadow-md flex items-center justify-center text-[10px] sm:text-[11px] font-mono font-bold text-white">
              {item.num}
            </div>

            <div className="absolute bottom-3 left-4 right-4 z-10 flex items-center justify-between gap-2 pointer-events-none">
              <span className="text-xs sm:text-sm font-serif font-semibold text-white/95 drop-shadow-sm truncate">
                {item.fullTitle}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Section 3: Courses Offered (Exact Courses & Eligibility from Spec)
interface CourseItem {
  id: string;
  category: 'ug' | 'pg' | 'diploma' | 'professional';
  name: string;
  duration: string;
  eligibility: string;
}

const COURSES_DATA: CourseItem[] = [
  {
    id: 'bba-sl',
    category: 'ug',
    name: 'BBA – Shipping & Logistics',
    duration: '3 years',
    eligibility: '12th standard (Science, Commerce, Arts or Vocational).',
  },
  {
    id: 'mba-sl',
    category: 'pg',
    name: 'MBA – Shipping & Logistics',
    duration: '2 years',
    eligibility: 'Any degree.',
  },
  {
    id: 'diploma-sl',
    category: 'diploma',
    name: 'Diploma in Shipping & Logistics',
    duration: '1 year',
    eligibility: '10th standard. (The webpage also promotes a Professional Diploma in Logistics in its introductory course list; a duration and eligibility detail for this programme are not specified in the extracted course table.)',
  },
];

// Section 6: Student Testimonials (Exact 5 from Spec)
const TESTIMONIALS = [
  {
    id: 'arunachalesawaran',
    brand: 'Vinayak Shipping Agencies',
    brandLogo: logoVsa,
    quote:
      'My MBA in Logistics & Shipping helped me understand the shipping industry from both operational and business perspectives. It strengthened my communication and industry knowledge, which are essential when working with clients.',
    authorName: 'Arunachalesawaran',
    authorRole: 'Vinayak Shipping Agencies',
    department: 'Logistics & Shipping',
    image: lgAlumniArun,
    videoUrl: campusVideo,
  },
  {
    id: 'meharaj',
    brand: 'Galleon Shipping Agencies Sdn Bhd',
    brandLogo: logoGalleon,
    quote:
      'My MBA in Logistics & Shipping gave me a strong understanding of export processes and documentation. It helped me build confidence in handling shipping documents with greater accuracy and responsibility. Today, I apply those skills every day in my role as an Export Documentation Executive.',
    authorName: 'Meharaj S.',
    authorRole: 'Export Documentation Executive · Galleon Shipping Agencies Sdn Bhd',
    department: 'Logistics & Shipping',
    image: lgAlumniMeharaj,
    videoUrl: campusVideo,
  },
  {
    id: 'nirmal',
    brand: 'DHL Supply Chain Pvt Ltd',
    brandLogo: logoDhl,
    quote:
      'The hands-on learning and career opportunities at ASET gave me the confidence to prepare for my future.',
    authorName: 'Nirmal Kumar P',
    authorRole: 'DHL Supply Chain Pvt Ltd',
    department: 'Logistics & Shipping',
    image: homeStory2,
    videoUrl: campusVideo,
  },
  {
    id: 'firdhouse',
    brand: 'Haesok Shipping Private Limited',
    brandLogo: logoHaesok,
    quote:
      'ASET gave me the right guidance and practical exposure to build my confidence and take the next step in my career.',
    authorName: 'Firdhouse Ahamed',
    authorRole: 'Haesok Shipping Private Limited',
    department: 'Logistics & Shipping',
    image: homeStory1,
    videoUrl: campusVideo,
  },
  {
    id: 'varsha',
    brand: 'Planys Technology',
    brandLogo: logoPlanys,
    quote:
      'My MBA in Logistics & Shipping gave me a clear understanding of how procurement and logistics work together. The course helped me develop a practical approach to sourcing, coordination, and movement of materials. These skills have been valuable in my current role as a Procurement & Logistics Executive.',
    authorName: 'Varsha M.',
    authorRole: 'Procurement & Logistics Executive · Planys Technology',
    department: 'Logistics & Shipping',
    image: lgAlumniVarsha,
    videoUrl: campusVideo,
  },
];

// Section 9: 8 Official FAQs from Spec
const FAQ_ITEMS = [
  {
    q: 'What Logistics and Shipping courses does ASET offer?',
    a: 'BBA – Shipping & Logistics, MBA – Shipping & Logistics and Diploma in Shipping & Logistics.',
  },
  {
    q: 'Does ASET offer BBA Logistics in Chennai and Coimbatore?',
    a: 'The page states that ASET offers BBA – Shipping & Logistics at its institution in Tamil Nadu.',
  },
  {
    q: 'Does ASET offer MBA Shipping and Logistics?',
    a: 'Yes. MBA – Shipping & Logistics is listed under the Shipping & Logistics department.',
  },
  {
    q: 'What is an MBA in Logistics and Supply Chain Management?',
    a: 'The page identifies the programme as MBA – Shipping & Logistics.',
  },
  {
    q: 'Is MBA Shipping and Logistics available at ASET?',
    a: 'Yes. It is listed among the department’s programmes, with industry-driven training and career-oriented learning.',
  },
  {
    q: 'Does ASET offer a Diploma in Shipping & Logistics?',
    a: 'Yes. The listed duration is one year, with eligibility from 10th standard.',
  },
  {
    q: 'What are the career benefits of studying Shipping and Logistics?',
    a: 'The page highlights career paths across global supply chains and logistics operations, supported by career-readiness learning.',
  },
  {
    q: 'Why choose ASET for Shipping and Logistics?',
    a: 'The page cites industry visits, workshops, seminars, internships, conferences, professional projects and career support.',
  },
];

export const Logistics: React.FC<LogisticsProps> = ({ onOpenAdmissions }) => {
  const reduce = useReducedMotion() ?? false;
  const lineOne = 'ASET moves the freight the';
  const lineTwo = 'world relies on.';

  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (heroVideoRef.current) {
      heroVideoRef.current.play().catch(() => {});
    }
  }, []);

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isDesktopContact, setIsDesktopContact] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktopContact(window.innerWidth >= 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Section 7: Admission Process State & Refs
  const admissionSectionRef = useRef<HTMLDivElement | null>(null);
  const admissionTimelineRef = useRef<HTMLDivElement | null>(null);

  const card1Ref = useRef<HTMLDivElement | null>(null);
  const card2Ref = useRef<HTMLDivElement | null>(null);
  const card3Ref = useRef<HTMLDivElement | null>(null);
  const card4Ref = useRef<HTMLDivElement | null>(null);

  const path1Ref = useRef<SVGPathElement | null>(null);
  const path2Ref = useRef<SVGPathElement | null>(null);
  const path3Ref = useRef<SVGPathElement | null>(null);

  const [activeAdmissionStep, setActiveAdmissionStep] = useState(0);
  const [path1D, setPath1D] = useState('');
  const [path2D, setPath2D] = useState('');
  const [path3D, setPath3D] = useState('');

  const [len1, setLen1] = useState(0);
  const [len2, setLen2] = useState(0);
  const [len3, setLen3] = useState(0);

  const [seg1Progress, setSeg1Progress] = useState(0);
  const [seg2Progress, setSeg2Progress] = useState(0);
  const [seg3Progress, setSeg3Progress] = useState(0);

  const [truckState, setTruckState] = useState<{
    x: number;
    y: number;
    angle: number;
    visible: boolean;
  }>({
    x: 0,
    y: 0,
    angle: 90,
    visible: false,
  });

  const updateAdmissionCurve = () => {
    if (
      !admissionTimelineRef.current ||
      !card1Ref.current ||
      !card2Ref.current ||
      !card3Ref.current ||
      !card4Ref.current
    ) {
      return;
    }

    const containerRect = admissionTimelineRef.current.getBoundingClientRect();
    const isMobile = window.innerWidth < 1024;

    const r1 = card1Ref.current.getBoundingClientRect();
    const r2 = card2Ref.current.getBoundingClientRect();
    const r3 = card3Ref.current.getBoundingClientRect();
    const r4 = card4Ref.current.getBoundingClientRect();

    const c1 = {
      left: r1.left - containerRect.left,
      right: r1.right - containerRect.left,
      top: r1.top - containerRect.top,
      bottom: r1.bottom - containerRect.top,
      width: r1.width,
      height: r1.height,
    };
    const c2 = {
      left: r2.left - containerRect.left,
      right: r2.right - containerRect.left,
      top: r2.top - containerRect.top,
      bottom: r2.bottom - containerRect.top,
      width: r2.width,
      height: r2.height,
    };
    const c3 = {
      left: r3.left - containerRect.left,
      right: r3.right - containerRect.left,
      top: r3.top - containerRect.top,
      bottom: r3.bottom - containerRect.top,
      width: r3.width,
      height: r3.height,
    };
    const c4 = {
      left: r4.left - containerRect.left,
      right: r4.right - containerRect.left,
      top: r4.top - containerRect.top,
      bottom: r4.bottom - containerRect.top,
      width: r4.width,
      height: r4.height,
    };

    if (isMobile) {
      const x = Math.max(16, c1.left + 24);
      setPath1D(`M ${x} ${c1.bottom} V ${c2.top}`);
      setPath2D(`M ${x} ${c2.bottom} V ${c3.top}`);
      setPath3D(`M ${x} ${c3.bottom} V ${c4.top}`);
    } else {
      // Flowing multi-wave S-curve starting higher beside Step 01, staying in each card's
      // opposite open lane without touching any card border.
      const centerGap = Math.max(24, c2.left - c1.right);
      const safeMargin = Math.max(22, centerGap * 0.35);
      const rightNearX = c1.right + safeMargin;
      const leftNearX = c2.left - safeMargin;
      const outerReach = Math.min(c2.width * 0.34, Math.max(58, centerGap * 0.95));
      const rightPeakX = c2.left + outerReach;
      const leftPeakX = c1.right - outerReach;

      const y1 = c1.top + Math.min(34, c1.height * 0.16);
      const y1Mid = c1.top + c1.height * 0.56;
      const y2 = c2.top + c2.height * 0.5;
      const y3 = c3.top + c3.height * 0.5;
      const y4Mid = c4.top + c4.height * 0.36;
      const y4 = c4.top + Math.min(c4.height - 28, c4.height * 0.72);
      const tailStartX = leftPeakX + (leftNearX - leftPeakX) * 0.62;

      const gapY12 = (c1.bottom + c2.top) * 0.5;
      const gapY23 = (c2.bottom + c3.top) * 0.5;
      const gapY34 = (c3.bottom + c4.top) * 0.5;

      const p1 = `M ${rightNearX} ${y1} C ${rightNearX} ${(y1 + y1Mid) * 0.5}, ${rightPeakX} ${(y1 + y1Mid) * 0.5}, ${rightPeakX} ${y1Mid} C ${rightPeakX} ${gapY12 + 12}, ${leftPeakX} ${gapY12 - 12}, ${leftPeakX} ${y2}`;
      const p2 = `M ${leftPeakX} ${y2} C ${leftPeakX} ${gapY23 + 16}, ${rightPeakX} ${gapY23 - 16}, ${rightPeakX} ${y3}`;
      const p3 = `M ${rightPeakX} ${y3} C ${rightPeakX} ${gapY34 + 14}, ${leftPeakX} ${gapY34 - 14}, ${leftPeakX} ${y4Mid} C ${leftPeakX} ${y4}, ${(leftPeakX + tailStartX) * 0.5} ${y4}, ${tailStartX} ${y4} L ${leftNearX} ${y4}`;

      setPath1D(p1);
      setPath2D(p2);
      setPath3D(p3);
    }
  };

  useEffect(() => {
    const timer = setTimeout(updateAdmissionCurve, 100);
    const handleResize = () => updateAdmissionCurve();
    window.addEventListener('resize', handleResize);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && admissionTimelineRef.current) {
      observer = new ResizeObserver(() => updateAdmissionCurve());
      observer.observe(admissionTimelineRef.current);
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      if (observer) observer.disconnect();
    };
  }, []);

  useEffect(() => {
    let l1 = 0;
    let l2 = 0;
    let l3 = 0;
    if (path1Ref.current) {
      try {
        l1 = path1Ref.current.getTotalLength();
        setLen1(l1);
      } catch {}
    }
    if (path2Ref.current) {
      try {
        l2 = path2Ref.current.getTotalLength();
        setLen2(l2);
      } catch {}
    }
    if (path3Ref.current) {
      try {
        l3 = path3Ref.current.getTotalLength();
        setLen3(l3);
      } catch {}
    }

    if (path1Ref.current && l1 > 0) {
      const pt = path1Ref.current.getPointAtLength(0);
      const startAngle = calcAngle(path1Ref.current, 0, l1);
      setTruckState({
        x: pt.x,
        y: pt.y,
        angle: startAngle,
        visible: true,
      });
    }
  }, [path1D, path2D, path3D]);

  const { scrollYProgress: admissionScrollProgress } = useScroll({
    target: admissionSectionRef,
    offset: ['start 65%', 'end 75%'],
  });

  const smoothAdmissionProgress = useSpring(admissionScrollProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  const mobileTruckTop = useTransform(smoothAdmissionProgress, [0, 1], ['0%', '100%']);

  // boat-logo points right (+X) natively, so atan2(dy, dx) aligns the bow with forward travel
  const calcAngle = (pathEl: SVGPathElement, dist: number, totalLen: number) => {
    const delta = 3;
    const pBefore = pathEl.getPointAtLength(Math.max(0, dist - delta));
    const pAfter = pathEl.getPointAtLength(Math.min(totalLen, dist + delta));
    const dx = pAfter.x - pBefore.x;
    const dy = pAfter.y - pBefore.y;
    if (dx === 0 && dy === 0) return 0;
    return Math.atan2(dy, dx) * (180 / Math.PI);
  };

  useMotionValueEvent(smoothAdmissionProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));

    // Mark each card Completed the moment the ship crosses past its row midpoint
    if (clamped < 0.16) {
      setActiveAdmissionStep(0);
    } else if (clamped < 0.49) {
      setActiveAdmissionStep(1);
    } else if (clamped < 0.83) {
      setActiveAdmissionStep(2);
    } else if (clamped < 0.96) {
      setActiveAdmissionStep(3);
    } else {
      setActiveAdmissionStep(4);
    }

    const p1 = Math.min(1, Math.max(0, clamped / 0.33));
    const p2 = clamped <= 0.33 ? 0 : Math.min(1, Math.max(0, (clamped - 0.33) / 0.33));
    const p3 = clamped <= 0.66 ? 0 : Math.min(1, Math.max(0, (clamped - 0.66) / 0.34));

    setSeg1Progress(p1);
    setSeg2Progress(p2);
    setSeg3Progress(p3);

    let activePath: SVGPathElement | null = null;
    let activeLen = 0;
    let activeProgress = 0;

    if (clamped <= 0.33) {
      activePath = path1Ref.current;
      activeLen = len1;
      activeProgress = p1;
    } else if (clamped <= 0.66) {
      activePath = path2Ref.current;
      activeLen = len2;
      activeProgress = p2;
    } else {
      activePath = path3Ref.current;
      activeLen = len3;
      activeProgress = p3;
    }

    if (activePath && activeLen > 0) {
      const dist = activeProgress * activeLen;
      const pt = activePath.getPointAtLength(dist);
      const angle = calcAngle(activePath, dist, activeLen);

      setTruckState({
        x: pt.x,
        y: pt.y,
        angle,
        visible: true,
      });
    }
  });

  // Section 8: Campus Addresses Fan-Out Animation
  const contactSectionRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: contactScrollProgress } = useScroll({
    target: contactSectionRef,
    offset: ['start 95%', 'start 55%'],
  });

  const smoothContactProgress = useSpring(contactScrollProgress, {
    stiffness: 130,
    damping: 24,
    mass: 0.6,
    restDelta: 0.001,
  });

  const contactChennaiX = useTransform(smoothContactProgress, [0, 1], ['calc(100% + 2rem)', '0%']);
  const contactGeneralX = useTransform(smoothContactProgress, [0, 1], ['calc(-100% - 2rem)', '0%']);
  const contactChennaiY = useTransform(smoothContactProgress, [0, 1], ['calc(100% + 1.5rem)', '0%']);
  const contactGeneralY = useTransform(smoothContactProgress, [0, 1], ['calc(-100% - 1.5rem)', '0%']);
  const contactSideScale = useTransform(smoothContactProgress, [0, 1], [0.94, 1]);
  const contactSideOpacity = useTransform(smoothContactProgress, [0, 0.35, 1], [0.65, 0.9, 1]);

  // Section 4: Learning Beyond the Classroom (Pinned 100vh Stage 01 -> 05)
  const learningStageRef = useRef<HTMLDivElement | null>(null);
  const [activeLearningIdx, setActiveLearningIdx] = useState(0);

  const learningBeyondItems: LearningCardData[] = [
    {
      id: 'warehouse-air-cargo',
      num: '01',
      prefix: 'Warehouse &',
      highlight: 'Air Cargo Labs',
      fullTitle: 'Warehouse and air cargo labs',
      desc: 'Practice using warehouse models, air-cargo models and simulation labs.',
      tag: 'Simulation & Cargo Models',
      highlights: ['Warehouse Models', 'Air-Cargo Models', 'Simulation Labs'],
      img: warehouseAirCargoImg,
      imgPos: 'center 30%',
    },
    {
      id: 'smart-classrooms',
      num: '02',
      prefix: 'Smart',
      highlight: 'Classrooms',
      fullTitle: 'Smart classrooms',
      desc: 'Air-conditioned classrooms equipped for technology-led logistics and supply-chain teaching.',
      tag: 'Technology-Led Teaching',
      highlights: ['Air-Conditioned Classrooms', 'Technology-Led Instruction', 'Supply-Chain Systems'],
      img: smartClassroomImg,
      imgPos: 'center 35%',
    },
    {
      id: 'industrial-visits',
      num: '03',
      prefix: 'Port & Tech',
      highlight: 'Industrial Visits',
      fullTitle: 'Industrial visits',
      desc: 'Visits to the ports of Chennai, Cochin, Krishnapatnam and Chidambaram. Also includes Antartical and L&T EduTech.',
      tag: 'Major Seaports & Tech Visits',
      highlights: ['Chennai & Cochin Ports', 'Krishnapatnam & Chidambaram', 'Antartical & L&T EduTech'],
      img: portTectIndustryVisitImg,
      imgPos: 'center 25%',
    },
    {
      id: 'student-exchange',
      num: '04',
      prefix: 'International',
      highlight: 'Student Exchange',
      fullTitle: 'International student exchange',
      desc: 'Exchange programme with INTI University, Malaysia.',
      tag: 'Global Exposure · Malaysia',
      highlights: ['INTI University, Malaysia', 'Cross-Border Exchange', 'Global Logistics Exposure'],
      img: internationalStudentImg,
      imgPos: 'center 25%',
    },
    {
      id: 'industry-partnerships',
      num: '05',
      prefix: 'Industry & Academic',
      highlight: 'Partnerships',
      fullTitle: 'Industry and academic partnerships',
      desc: 'NITTTR, Narayana Business School, L&T EduTech, Logistics Sector Skill Council, Management and Science University (Malaysia), and Modern College of Business and Science.',
      tag: 'Global Universities & Skill Councils',
      highlights: [
        'NITTTR',
        'Narayana Business School',
        'L&T EduTech',
        'Logistics Sector Skill Council',
        'Management and Science University (Malaysia)',
        'Modern College of Business and Science',
      ],
      img: industryAcademicPartnershipsImg,
      imgPos: 'center 30%',
      partners: [
        { name: 'NITTTR', logo: null },
        { name: 'Narayana Business School', logo: null },
        { name: 'L&T EduTech', logo: null },
        { name: 'Logistics Sector Skill Council', logo: lscLogo },
        { name: 'Management and Science University (Malaysia)', logo: msuLogo },
        { name: 'Modern College of Business and Science', logo: muscatLogo },
        { name: 'INTI University, Malaysia', logo: intiLogo },
      ],
    },
  ];

  const { scrollYProgress: learningRawProgress } = useScroll({
    target: learningStageRef,
    offset: ['start start', 'end end'],
  });

  const smoothLearningProgress = useSpring(learningRawProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.4,
    restDelta: 0.001,
  });

  useMotionValueEvent(learningRawProgress, 'change', (p) => {
    if (p < 0.16) setActiveLearningIdx(0);
    else if (p < 0.40) setActiveLearningIdx(1);
    else if (p < 0.64) setActiveLearningIdx(2);
    else if (p < 0.86) setActiveLearningIdx(3);
    else setActiveLearningIdx(4);
  });

  const scrollToLearningCard = (idx: number) => {
    const midpoints = [0.04, 0.28, 0.52, 0.76, 0.96];
    if (!learningStageRef.current) return;
    const rect = learningStageRef.current.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const totalScroll = learningStageRef.current.scrollHeight - window.innerHeight;
    const targetY = containerTop + (midpoints[idx] ?? 0) * totalScroll;
    if (window.__lenis) {
      window.__lenis.scrollTo(targetY, { duration: 0.9 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  // Section 7: 4 Admission Steps strictly matching Spec
  const admissionProcessSteps = [
    {
      step: 'Step 01',
      milestone: 'Milestone 01',
      title: 'Eligibility check',
      details:
        'Submit 10th or 12th marksheets for BBA logistics and diploma programmes, or a degree certificate for MBA Shipping & Logistics.',
      icon: FileCheck2,
      cardRef: card1Ref,
      hasEntranceTop: false,
    },
    {
      step: 'Step 02',
      milestone: 'Milestone 02',
      title: 'Course guidance',
      details:
        'Receive guidance on BBA, MBA and diploma options suited to your goals.',
      icon: Compass,
      cardRef: card2Ref,
      hasEntranceTop: true,
    },
    {
      step: 'Step 03',
      milestone: 'Milestone 03',
      title: 'Personal counselling',
      details:
        'Attend a one-to-one session with the Logistics & Shipping Head.',
      icon: Users,
      cardRef: card3Ref,
      hasEntranceTop: true,
    },
    {
      step: 'Step 04',
      milestone: 'Milestone 04',
      title: 'Enrollment',
      details:
        'Complete enrollment for the 2026–2027 intake. Limited seats per batch for practical training.',
      icon: GraduationCap,
      cardRef: card4Ref,
      hasEntranceTop: true,
    },
  ];

  // Testimonials Carousel State
  const [currentTestimonialIdx, setCurrentTestimonialIdx] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isTestimonialMuted, setIsTestimonialMuted] = useState(false);
  const [isTestimonialPaused, setIsTestimonialPaused] = useState(false);
  const [testimonialDirection, setTestimonialDirection] = useState(1);
  const testimonialVideoRef = useRef<HTMLVideoElement | null>(null);

  const currentTestimonial = TESTIMONIALS[currentTestimonialIdx];

  const nextTestimonial = () => {
    setTestimonialDirection(1);
    setCurrentTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setTestimonialDirection(-1);
    setCurrentTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  useEffect(() => {
    if (isTestimonialPaused || isVideoOpen) return;
    const interval = setInterval(() => {
      setTestimonialDirection(1);
      setCurrentTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);

    return () => clearInterval(interval);
  }, [isTestimonialPaused, isVideoOpen]);

  const touchTestimonialStartXRef = useRef<number | null>(null);

  const handleTestimonialTouchStart = (e: React.TouchEvent) => {
    touchTestimonialStartXRef.current = e.touches[0].clientX;
  };

  const handleTestimonialTouchEnd = (e: React.TouchEvent) => {
    if (touchTestimonialStartXRef.current === null) return;
    const diffX = touchTestimonialStartXRef.current - e.changedTouches[0].clientX;
    if (diffX > 45) {
      nextTestimonial();
    } else if (diffX < -45) {
      prevTestimonial();
    }
    touchTestimonialStartXRef.current = null;
  };

  return (
    <div className="lg-page selection:bg-red-800 selection:text-white">
      {/* ========================================================= */}
      {/* 1. OVERVIEW / HERO BANNER SECTION                         */}
      {/* ========================================================= */}
      <section id="logistics" className="lg-hero">
        {logisticsBgVideo ? (
          <video
            ref={heroVideoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="lg-hero-media object-[65%_center]"
          >
            <source src={logisticsBgVideo} type="video/mp4" />
          </video>
        ) : (
          <img
            src={warehouseAirCargoImg}
            alt="ASET School of Logistics and Shipping"
            className="lg-hero-media object-cover object-[65%_center]"
          />
        )}

        {/* Front Shade Gradients for Text Readability */}
        <div aria-hidden="true" className="lg-hero-shade-left" />
        <div aria-hidden="true" className="lg-hero-shade-bottom" />
        <div aria-hidden="true" className="lg-hero-shade-scrim" />

        <div className="lg-hero-inner">
          <div className="lg-hero-container">
            <div className="lg-hero-content">
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className="flex items-center gap-2 text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-400 mb-4"
              >
                <span>Admissions: 2026–2027 | Department of Shipping &amp; Logistics</span>
              </motion.p>

              <h1 className="lg-hero-title">
                <BoomText text={lineOne} reduce={reduce} startDelay={0.12} />
                <span className="mt-1 block sm:mt-2">
                  <BoomText
                    text={lineTwo}
                    reduce={reduce}
                    accent
                    startDelay={0.12 + (lineOne.length + 1) * BOOM.stagger}
                  />
                </span>
              </h1>

              <motion.p
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.95 }}
                className="lg-hero-subtitle text-base sm:text-lg text-stone-200/90 max-w-2xl font-sans leading-relaxed"
              >
                ASET College of Science and Technology promotes career-focused education in Shipping &amp; Logistics at
                its Chennai and Coimbatore campuses. The department lists BBA, MBA and Diploma programmes, with
                practical training, industry exposure, internship opportunities and placement assistance.
              </motion.p>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.12 }}
                className="lg-hero-actions"
              >
                <button
                  type="button"
                  onClick={onOpenAdmissions}
                  className="lg-btn-primary"
                >
                  Apply 2026–2027
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <a href="#courses-offered" className="lg-btn-glass">
                  View Courses
                  <ArrowRight className="h-4 w-4" />
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. WHY CHOOSE ASET (Bento Grid)                           */}
      {/* ========================================================= */}
      <section id="why-choose-us" className="py-20 sm:py-28 lg:py-32 bg-[#faf8f5]">
        <div className="lg-section-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 mb-10 sm:mb-14 border-b border-stone-200">
            <div className="space-y-3 max-w-2xl">
              <ScrollEyebrow delay={0.04} className="flex items-center">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                  WHY CHOOSE ASET
                </span>
              </ScrollEyebrow>
              <ScrollHeading
                delay={0.12}
                className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight text-stone-900 leading-tight"
              >
                Practical exposure,{' '}
                <span className="text-gradient-title font-medium">from monthly facility visits.</span>
              </ScrollHeading>
            </div>

            <div className="max-w-xl space-y-2 text-xs sm:text-sm text-stone-700 leading-relaxed font-sans">
              <p>
                <strong className="font-bold text-stone-950">Programmes highlighted:</strong>{' '}
                BBA Shipping &amp; Logistics; MBA Shipping &amp; Logistics; Diploma in Shipping &amp; Logistics;
                Professional Diploma in Logistics.
              </p>
              <p>
                <strong className="font-bold text-stone-950">Admissions:</strong>{' '}
                2026–2027.
              </p>
              <p>
                The webpage describes the programmes as preparation for work across ports, warehouses, air cargo,
                freight forwarding and global supply chains.
              </p>
            </div>
          </div>

          <div className="lg-bento-grid">
            {/* Card 1: Left Tall Image Card */}
            <div className="lg-bento-card-tall group">
              <img
                src={asetStudentsGroup}
                alt="ASET College Shipping & Logistics students"
                className="absolute inset-0 w-full h-full object-cover object-[center_18%] transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/45 to-transparent"
              />

              <div className="relative z-10 text-white">
                <h3 className="text-2xl sm:text-3xl font-serif font-semibold tracking-tight text-white mb-4 leading-snug">
                  One department,{' '}
                  <span className="text-gradient-title font-medium">end-to-end logistics readiness.</span>
                </h3>
                <div className="pt-4 border-t border-white/20 flex items-center gap-2 text-sm text-stone-200 font-sans font-medium">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>100% internships · Monthly visits · Global certifications</span>
                </div>
              </div>
            </div>

            {/* Right 2x2 Bento Boxes (4 official Why Choose ASET pillars) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              {/* Column 1: White Cards */}
              <div className="flex flex-col gap-5 sm:gap-6 justify-between">
                {/* Box 1: Internship opportunities */}
                <div className="lg-bento-card-white">
                  <div>
                    <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                      Practical exposure and industrial visits
                    </span>
                    <div className="my-2">
                      <h4 className="text-xl sm:text-2xl xl:text-3xl font-serif font-semibold text-stone-900 tracking-tight leading-snug">
                        Industry Insights
                      </h4>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                    The college says students gain industry insights through monthly hands-on visits to supply-chain and logistics facilities.Organisations mentioned include NAPS, Air Cargo, DHL and Maersk.
                  </p>
                </div>

                {/* Box 2: Industry-experienced faculty */}
                <div className="lg-bento-card-white">
                  <div>
                    <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                      Internship opportunities
                    </span>
                    <div className="my-2">
                      <h4 className="text-xl sm:text-2xl xl:text-3xl font-serif font-semibold text-stone-900 tracking-tight leading-snug">
                        Real-World Mentors
                      </h4>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                    The webpage states that the department offers 100% internship opportunities. It names DHL, Blue Dart, Flipkart and Air Cargo AAI as organisations where students are placed
                  </p>
                </div>
              </div>

              {/* Column 2: Colored Cards */}
              <div className="flex flex-col gap-5 sm:gap-6 justify-between">
                {/* Box 3: Practical exposure and industrial visits (Red Card) */}
                <div className="lg-bento-card-red">
                  <div>
                    <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-red-100">
                      Industry-experienced faculty
                    </span>
                    <div className="my-2">
                      <h4 className="text-xl sm:text-2xl xl:text-3xl font-serif font-semibold text-white tracking-tight leading-snug">
                        Monthly Facility Visits
                      </h4>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-red-100/90 leading-relaxed font-sans">
                    Faculty experience cited on the page includes Ramco Systems, NTC Logistics and Om Vishkar Exports.
                  </p>
                </div>

                {/* Box 4: Certifications (Orange Card) */}
                <div className="lg-bento-card-orange">
                  <div>
                    <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-100">
                      CERTIFICATIONS
                    </span>
                    <div className="my-2">
                      <h4 className="text-xl sm:text-2xl xl:text-3xl font-serif font-semibold text-white tracking-tight leading-snug">
                        Simulation &amp; Air Cargo
                      </h4>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-orange-100/90 leading-relaxed font-sans">
                    The page mentions logistics-management certifications using simulation software, a diploma in air cargo, and additional learning through SWAYAM NPTEL, LinkedIn and Coursera.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. COURSES OFFERED (Table Format)                         */}
      {/* ========================================================= */}
      <section id="courses-offered" className="pt-20 sm:pt-24 lg:pt-32 pb-12 sm:pb-16 lg:pb-24 bg-white border-t border-stone-200/90">
        <div className="lg-section-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 sm:pb-10 mb-8 sm:mb-12 border-b border-stone-200">
            <div className="space-y-3 max-w-2xl">
              <ScrollEyebrow delay={0.04} className="flex items-center">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                  COURSES OFFERED
                </span>
              </ScrollEyebrow>
              <ScrollHeading
                delay={0.12}
                className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight text-stone-900 leading-tight"
              >
                Shipping &amp; Logistics Courses{' '}
                <span className="text-gradient-title font-medium">Offered</span>
              </ScrollHeading>
            </div>
          </div>

          <div className="lg-table-card">
            <div className="overflow-x-auto">
              <table className="w-full md:table-fixed text-left border-collapse">
                <thead>
                  <tr className="lg-table-header">
                    <th scope="col" className="py-4 px-6 sm:px-8 md:w-[36%]">Course</th>
                    <th scope="col" className="py-4 px-6 sm:px-8 w-40 sm:w-48 md:w-[18%] whitespace-nowrap">Duration</th>
                    <th scope="col" className="py-4 px-6 sm:px-8 md:w-[46%]">Eligibility</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200/80 text-xs sm:text-sm">
                  {COURSES_DATA.map((course) => (
                    <tr key={course.id} className="lg-table-row group cursor-pointer">
                      <td className="py-4 sm:py-5 px-6 sm:px-8 font-medium text-stone-900 group-hover:text-white transition-colors duration-200">
                        <div className="flex flex-col gap-1">
                          <span className="font-serif text-sm sm:text-base text-stone-900 group-hover:text-white transition-colors leading-snug">
                            {course.name}
                          </span>
                          <span className="text-[0.7rem] font-mono uppercase tracking-[0.16em] text-stone-900 group-hover:text-red-100 font-bold transition-colors">
                            {course.category === 'ug'
                              ? 'Undergraduate Degree'
                              : course.category === 'pg'
                                ? 'Postgraduate Programme'
                                : course.category === 'diploma'
                                  ? 'Diploma Programme'
                                  : 'Professional Programme'}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 sm:py-5 px-6 sm:px-8 whitespace-nowrap">
                        <span className="lg-duration-pill group-hover:bg-white group-hover:text-[#dc2626] group-hover:border-white transition-all duration-200">
                          <Clock className="w-3.5 h-3.5 shrink-0 group-hover:text-[#dc2626] transition-colors" />
                          {course.duration}
                        </span>
                      </td>

                      <td className="py-4 sm:py-5 px-6 sm:px-8 text-stone-700 group-hover:text-white font-sans leading-relaxed transition-colors duration-200">
                        {course.eligibility}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. LEARNING BEYOND THE CLASSROOM (Pinned Single-Card Stage) */}
      {/* Cards 01 -> 05 slide one by one into a single card frame; */}
      {/* once 05 finishes, the stage unpins into the next section. */}
      {/* ========================================================= */}
      <section
        id="learning-beyond"
        className="relative pb-6 sm:pb-8 lg:pb-20 bg-[#faf8f5] text-stone-900 border-t border-stone-200/90"
      >
        <div ref={learningStageRef} className="relative h-[520vh] sm:h-[460vh] lg:h-[620vh]">
          <div className="sticky top-0 h-auto lg:h-screen w-full flex flex-col justify-start lg:justify-center pt-22 sm:pt-24 lg:pt-24 pb-6 sm:pb-8 lg:pb-6 overflow-hidden bg-[#faf8f5]">
            <div className="lg-section-container w-full">
              {/* Compact Header + Progress Dots */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 sm:pb-5 lg:pb-4 mb-5 sm:mb-6 lg:mb-5 border-b border-stone-200">
                <div className="space-y-1.5">
                  <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600 block">
                    HANDS-ON PEDAGOGY
                  </span>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-semibold tracking-tight text-stone-900 leading-tight">
                    Learning Beyond{' '}
                    <span className="text-gradient-title font-medium">the Classroom</span>
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    {learningBeyondItems.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => scrollToLearningCard(idx)}
                        aria-label={`Go to ${item.fullTitle}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          activeLearningIdx === idx
                            ? 'w-6 sm:w-7 bg-gradient-to-r from-orange-600 to-rose-600'
                            : 'w-1.5 sm:w-2 bg-stone-300 hover:bg-stone-400'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-mono font-bold text-stone-600 ml-1">
                    0{activeLearningIdx + 1} / 0{learningBeyondItems.length}
                  </span>
                </div>
              </div>

              {/* Single-Card Stage Frame: Cards 01 -> 05 slide cleanly one over another */}
              <div className="relative w-full h-[560px] xs:h-[580px] sm:h-[clamp(560px,calc(100svh-14rem),1040px)] lg:h-[430px] xl:h-[470px] rounded-[1.75rem] sm:rounded-[2.25rem] overflow-hidden bg-white border border-stone-200/90">
                {learningBeyondItems.map((item, idx) => (
                  <LearningStageCard
                    key={item.id}
                    item={item}
                    index={idx}
                    progress={smoothLearningProgress}
                    reduce={reduce}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. CAREER OPPORTUNITIES & EMPLOYMENT DESTINATIONS         */}
      {/* ========================================================= */}
      <section className="py-14 sm:py-18 lg:py-32 bg-white border-t border-stone-200/90">
        <div className="lg-section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            {/* Left Column: 10 Career Areas from Spec */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <ScrollEyebrow delay={0.04} className="flex items-center">
                  <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                    CAREER OPPORTUNITIES
                  </span>
                </ScrollEyebrow>
                <ScrollHeading
                  delay={0.12}
                  className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight text-stone-900 leading-tight"
                >
                  Shipping &amp; Logistics{' '}
                  <span className="text-gradient-title font-medium">Career Areas</span>
                </ScrollHeading>
                <ScrollParagraph
                  delay={0.22}
                  className="text-sm sm:text-base text-stone-600 font-sans leading-relaxed pt-1"
                >
                  Graduates of ASET’s Shipping &amp; Logistics programmes are prepared for specialized career tracks across ports, warehouses, air cargo, freight forwarding, and global supply chains.
                </ScrollParagraph>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'Supply Chain Management',
                  'Warehouse Operations',
                  'Shipping & Port Operations',
                  'Air Cargo & Freight Forwarding',
                  'Inventory & Materials Management',
                  'Transportation & Fleet Management',
                  'Customs & Export-Import Documentation',
                  'Procurement & Vendor Management',
                  'Logistics Analytics',
                  'E-commerce & Last-Mile Delivery',
                ].map((area, idx) => (
                  <div key={idx} className="lg-role-pill group">
                    <CheckCircle2 className="w-4 h-4 text-[#dc2626] group-hover:text-white transition-all duration-300 group-hover:scale-110 shrink-0" />
                    <span className="transition-colors duration-300 group-hover:text-white">{area}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Employment Destinations & Partners */}
            <div className="lg:col-span-6 bg-[#faf8f5] rounded-3xl border border-stone-200/90 p-8 sm:p-10 flex flex-col justify-between gap-8 h-full">
              <div>
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600 block mb-2">
                  POTENTIAL EMPLOYMENT DESTINATIONS
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-stone-900 tracking-tight leading-tight mb-3">
                  Global Logistics &amp;{' '}
                  <span className="text-gradient-title font-medium">Air Cargo Recruiters</span>
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                  Companies named as internship and potential employment destinations include <strong>DHL, Blue Dart, Flipkart and Air Cargo AAI</strong>, alongside global maritime and supply chain leaders:
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 items-center">
                <div className="lg-logo-card">
                  <img src={logoDhl} alt="DHL" className="max-h-7 w-auto object-contain" />
                </div>
                <div className="lg-logo-card">
                  <img src={aaiLogo} alt="Air Cargo AAI" className="max-h-8 w-auto object-contain" />
                </div>
                <div className="lg-logo-card">
                  <img src={logoMaersk} alt="Maersk" className="max-h-8 w-auto object-contain" />
                </div>
                <div className="lg-logo-card">
                  <img src={logoMsc} alt="MSC" className="max-h-8 w-auto object-contain" />
                </div>
                <div className="lg-logo-card">
                  <img src={logoDbSchenker} alt="DB Schenker" className="max-h-7 w-auto object-contain" />
                </div>
                <div className="lg-logo-card">
                  <img src={logoDelhivery} alt="Delhivery" className="max-h-7 w-auto object-contain" />
                </div>
              </div>

              <div className="pt-6 border-t border-stone-200">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-stone-500 block mb-3">
                  EMPLOYMENT &amp; INTERNSHIP DESTINATIONS
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    'DHL',
                    'Blue Dart',
                    'Flipkart',
                    'Air Cargo AAI',
                    'Maersk',
                    'TVS Supply Chain',
                    'NAPS',
                  ].map((partner, pIdx) => (
                    <span
                      key={pIdx}
                      className="px-3.5 py-1.5 rounded-full bg-white border border-stone-300 text-xs font-semibold text-stone-800 transition-all duration-300 hover:scale-105 hover:bg-[#dc2626] hover:text-white hover:border-[#dc2626] hover:shadow-md hover:shadow-red-500/25 cursor-pointer"
                    >
                      {partner}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. STUDENT TESTIMONIALS                                   */}
      {/* ========================================================= */}
      <section
        id="testimonials"
        className="relative w-full py-16 sm:py-20 lg:py-28 bg-[#faf8f5] text-stone-900 font-serif font-semibold overflow-hidden border-t border-b border-stone-200/90 select-none"
        onTouchStart={handleTestimonialTouchStart}
        onTouchEnd={handleTestimonialTouchEnd}
        onMouseEnter={() => setIsTestimonialPaused(true)}
        onMouseLeave={() => setIsTestimonialPaused(false)}
      >
        <div className="w-full max-w-7xl lg:max-w-[1380px] xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10 pb-8 sm:pb-10 border-b border-stone-200">
            <div className="space-y-3 max-w-2xl">
              <ScrollEyebrow delay={0.04} className="flex items-center">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                  STUDENT TESTIMONIALS
                </span>
              </ScrollEyebrow>
              <ScrollHeading
                delay={0.12}
                className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight text-stone-900 leading-tight"
              >
                Alumni <span className="text-gradient-title font-medium">Success Stories</span>
              </ScrollHeading>
            </div>
          </div>

          <div className="relative rounded-[2rem] sm:rounded-[2.6rem] bg-[#141416] border border-stone-800/80 p-3.5 sm:p-5 lg:p-6 shadow-[0_24px_70px_rgba(0,0,0,0.32)] overflow-hidden">
            <div className="flex flex-col md:flex-row items-stretch md:min-h-[440px] lg:min-h-[470px] xl:min-h-[500px] gap-4 sm:gap-5 lg:gap-6">
              {/* LEFT CARD: Portrait */}
              <div className="w-full md:w-[310px] lg:w-[370px] xl:w-[410px] shrink-0 relative rounded-[1.6rem] sm:rounded-[2rem] overflow-hidden bg-stone-900 aspect-[4/5] xs:aspect-[4/5] sm:aspect-[16/11] md:aspect-auto md:h-auto min-h-[300px] xs:min-h-[350px] md:min-h-0 shadow-inner group">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentTestimonial.id + '-img'}
                    src={currentTestimonial.image}
                    alt={currentTestimonial.authorName}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full object-cover object-top select-none transition-transform duration-700 group-hover:scale-105"
                  />
                </AnimatePresence>

                <div className="absolute top-3.5 sm:top-4 left-3.5 sm:left-4 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-950/75 backdrop-blur-md border border-white/15 text-white shadow-lg">
                  <BadgeCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-[11px] font-semibold tracking-wide">
                    {currentTestimonial.department}
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none"
                />

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => setIsVideoOpen(true)}
                  className="absolute bottom-3.5 sm:bottom-4 left-3.5 sm:left-4 right-3.5 sm:right-4 bg-stone-950/75 hover:bg-stone-900/90 backdrop-blur-xl border border-white/20 hover:border-white/40 text-white rounded-full py-2.5 sm:py-3 px-4 sm:px-5 flex items-center justify-between transition-all duration-300 shadow-2xl cursor-pointer select-none group/btn"
                  aria-label={`Watch testimonial video of ${currentTestimonial.authorName}`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs sm:text-sm font-semibold tracking-wide text-white/95">
                      Watch Testimonial
                    </span>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-white/15 group-hover/btn:bg-white/25 flex items-center justify-center transition-all duration-300">
                    <Play className="w-3.5 h-3.5 fill-white text-white ml-0.5" />
                  </span>
                </motion.button>
              </div>

              {/* RIGHT CARD: Quote Box & Controls */}
              <div className="flex-1 relative rounded-[1.6rem] sm:rounded-[2rem] bg-[#18181b] border border-white/5 p-5 sm:p-7 lg:p-9 xl:p-10 flex flex-col justify-between text-white overflow-hidden">
                <div className="space-y-4 sm:space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="h-9 sm:h-11 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md flex items-center justify-center">
                        <img
                          src={currentTestimonial.brandLogo}
                          alt={`${currentTestimonial.brand} logo`}
                          className="h-6 sm:h-8 w-auto max-w-[130px] sm:max-w-[160px] object-contain brightness-105"
                        />
                      </div>
                      <div>
                        <div className="text-[11px] font-mono text-orange-400 uppercase tracking-wider font-bold">
                          Hiring Partner
                        </div>
                        <div className="text-sm sm:text-base font-extrabold text-white tracking-tight">
                          {currentTestimonial.brand}
                        </div>
                      </div>
                    </div>

                    <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>Campus Placement Drive</span>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentTestimonial.id + '-quote'}
                      initial={{ opacity: 0, x: testimonialDirection * 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: testimonialDirection * -16 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-4"
                    >
                      <p className="text-base sm:text-lg lg:text-xl xl:text-[21px] font-normal text-stone-100 leading-relaxed tracking-normal select-text">
                        &ldquo;{currentTestimonial.quote}&rdquo;
                      </p>

                      <div className="pt-2">
                        <h4 className="font-serif font-semibold text-white text-lg sm:text-xl tracking-tight flex items-center gap-2">
                          <span>— {currentTestimonial.authorName}</span>
                          <BadgeCheck className="w-4 h-4 text-orange-500 inline-block" />
                        </h4>
                        <p className="text-xs sm:text-sm font-sans tracking-normal mt-0.5 text-stone-300">
                          <span className="text-orange-400 font-semibold">{currentTestimonial.authorRole}</span>
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex items-center justify-between pt-6 mt-4 border-t border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs sm:text-sm font-bold text-stone-400 tracking-wider">
                      <span className="text-white text-sm sm:text-base font-extrabold">
                        {String(currentTestimonialIdx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-stone-600 mx-1">/</span>
                      <span>{String(TESTIMONIALS.length).padStart(2, '0')}</span>
                    </span>

                    <div className="w-16 sm:w-28 h-1.5 rounded-full bg-white/10 overflow-hidden hidden xs:block">
                      <motion.div
                        className="h-full bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 rounded-full"
                        initial={false}
                        animate={{
                          width: `${((currentTestimonialIdx + 1) / TESTIMONIALS.length) * 100}%`,
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3">
                    <button
                      type="button"
                      onClick={prevTestimonial}
                      className="w-10 sm:w-11 h-10 sm:h-11 rounded-full border border-white/20 hover:border-orange-500 hover:text-orange-400 hover:bg-orange-500/10 flex items-center justify-center text-white transition-all duration-200 active:scale-95 cursor-pointer focus:outline-hidden"
                      aria-label="Previous testimonial"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextTestimonial}
                      className="w-10 sm:w-11 h-10 sm:h-11 rounded-full border border-white/20 hover:border-orange-500 hover:text-orange-400 hover:bg-orange-500/10 flex items-center justify-center text-white transition-all duration-200 active:scale-95 cursor-pointer focus:outline-hidden"
                      aria-label="Next testimonial"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Video Spotlight Modal */}
        <AnimatePresence>
          {isVideoOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-2xl"
              onClick={() => setIsVideoOpen(false)}
            >
              <motion.div
                initial={{ scale: 0.94, opacity: 0, y: 16 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.94, opacity: 0, y: 16 }}
                transition={{ type: 'spring', damping: 28, stiffness: 320 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl bg-[#141416] rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
              >
                <div className="flex items-center justify-between p-4 sm:p-5 border-b border-white/10 bg-black/40">
                  <div className="flex items-center gap-2.5">
                    <span className="font-serif font-semibold text-white text-sm sm:text-base">
                      {currentTestimonial.authorName} · Verified Alumni Spotlight
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (testimonialVideoRef.current) {
                          testimonialVideoRef.current.muted = !isTestimonialMuted;
                          setIsTestimonialMuted(!isTestimonialMuted);
                        }
                      }}
                      className="p-1.5 rounded-full hover:bg-white/10 text-stone-300 hover:text-white transition-colors cursor-pointer"
                      aria-label={isTestimonialMuted ? 'Unmute video' : 'Mute video'}
                    >
                      {isTestimonialMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsVideoOpen(false)}
                      className="p-1.5 rounded-full hover:bg-white/10 text-stone-300 hover:text-white transition-colors cursor-pointer"
                      aria-label="Close video"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="relative aspect-video bg-black flex items-center justify-center">
                  <video
                    ref={testimonialVideoRef}
                    src={currentTestimonial.videoUrl}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="p-4 sm:p-5 bg-stone-950/80 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={currentTestimonial.image}
                      alt={currentTestimonial.authorName}
                      className="w-10 h-10 rounded-full object-cover object-top border border-white/20"
                    />
                    <div>
                      <h4 className="font-bold text-white text-sm sm:text-base">{currentTestimonial.authorName}</h4>
                      <p className="text-xs text-stone-400">{currentTestimonial.authorRole}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <img
                      src={currentTestimonial.brandLogo}
                      alt={currentTestimonial.brand}
                      className="h-6 w-auto max-w-[100px] object-contain brightness-105"
                    />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* ========================================================= */}
      {/* 7. ADMISSION PROCESS – 2026–2027                          */}
      {/* ========================================================= */}
      <section
        ref={admissionSectionRef}
        id="how-it-works"
        className="relative w-full overflow-hidden bg-[#faf8f5] text-stone-900 py-20 sm:py-24 lg:py-32 select-none border-t border-b border-stone-200/90"
      >
        <div id="admissions-process" className="absolute -top-24 pointer-events-none" />
        <div id="admissions" className="absolute -top-24 pointer-events-none" />

        <div
          aria-hidden="true"
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[650px] rounded-full bg-gradient-to-br from-orange-500/10 via-rose-500/8 to-transparent blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 left-10 w-[450px] h-[450px] rounded-full bg-orange-500/8 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-10 right-10 w-[480px] h-[480px] rounded-full bg-rose-500/8 blur-3xl pointer-events-none"
        />

        <svg
          className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
          viewBox="0 0 1440 1200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M-50 100 C 400 300, 800 150, 1500 250 C 1300 650, 900 850, 1450 1150 C 950 1050, 600 1180, 200 1100 C 450 750, 100 500, -50 100 Z"
            fill="url(#lgLightWaveGrad)"
          />
          <defs>
            <radialGradient id="lgLightWaveGrad" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#ea580c" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#e1144b" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>

        <div className="relative z-10 w-full max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between pb-3.5 border-b border-stone-200/90 mb-8 sm:mb-10">
            <span className="text-xs sm:text-sm font-sans uppercase tracking-widest text-stone-500 font-bold">
              Admissions Process
            </span>
            <span className="text-xs sm:text-sm font-sans font-bold text-amber-800">
              2026–2027 Session
            </span>
          </div>

          <div className="grid lg:grid-cols-[minmax(0,1fr)_360px] gap-8 lg:gap-14 items-end mb-10 sm:mb-14 lg:mb-16">
            <div className="max-w-3xl space-y-3">
            <ScrollEyebrow delay={0.04} className="flex items-center">
              <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                ADMISSION WORKFLOW &amp; ENROLMENT STAGES
              </span>
            </ScrollEyebrow>

            <ScrollHeading
              delay={0.12}
              className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight text-stone-900 leading-tight"
            >
              Your Step-by-Step Pathway to{' '}
              <span className="text-gradient-title font-medium">
                Admission Process – 2026–2027
              </span>
            </ScrollHeading>

            <ScrollParagraph
              delay={0.2}
              className="text-sm sm:text-base text-stone-600 leading-relaxed font-sans max-w-2xl"
            >
              From eligibility check to enrollment confirmation, limited seats per batch ensure focused practical training across ports, warehouses, air cargo, and global supply chains.
            </ScrollParagraph>

            <ScrollAction
              delay={0.28}
              className="pt-2 grid sm:grid-cols-2 gap-x-5 gap-y-2 text-xs sm:text-sm font-sans text-stone-600"
            >
              <div className="flex items-start gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-medium">Academically supported by Alagappa University</span>
              </div>
              <div className="flex items-start gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-medium">100% internship opportunities</span>
              </div>
              <div className="flex items-start gap-1.5 sm:col-span-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-medium">Limited seats per batch for practical training</span>
              </div>
            </ScrollAction>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-white/85 p-5 sm:p-6 shadow-[0_12px_30px_rgba(28,25,23,0.06)] backdrop-blur-sm">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <p className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-orange-600">Your roadmap</p>
                  <p className="mt-1 text-lg font-serif font-semibold text-stone-900">4 clear stages</p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
                  <Compass className="h-5 w-5" />
                </div>
              </div>
              <div className="grid grid-cols-4 gap-1.5" aria-label="Admission progress">
                {admissionProcessSteps.map((step, index) => (
                  <div key={step.step} className="space-y-1.5">
                    <div className={`h-1.5 rounded-full ${index === 0 ? 'bg-red-600' : 'bg-stone-200'}`} />
                    <span className="block text-[10px] font-mono font-semibold text-stone-500">{step.step.replace('Step ', '')}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-stone-500">Check eligibility, submit your details, connect with admissions, and confirm your seat.</p>
            </div>
          </div>

          <div className="relative" ref={admissionTimelineRef}>
            {/* MOBILE & TABLET: Vertical Spine Line */}
            <div
              aria-hidden="true"
              className="lg:hidden absolute left-4 sm:left-6 md:left-8 -translate-x-1/2 top-4 bottom-8 w-[3px] pointer-events-none z-10"
            >
              <div className="w-[2px] h-full mx-auto bg-stone-300/80 rounded-full" />
              <motion.div
                style={{
                  scaleY: smoothAdmissionProgress,
                  transformOrigin: 'top',
                  willChange: 'transform',
                }}
                className="absolute inset-0 w-full h-full bg-red-600 rounded-full"
              />
            </div>

            {/* MOBILE & TABLET: Cargo Ship Traveling Unit */}
            <div
              aria-hidden="true"
              className="lg:hidden absolute left-4 sm:left-6 md:left-8 -translate-x-1/2 top-4 bottom-8 w-0 pointer-events-none z-30 overflow-visible flex justify-center"
            >
              <motion.div
                style={{
                  top: mobileTruckTop,
                  willChange: 'top',
                }}
                className="absolute left-0 -translate-x-1/2 -translate-y-2 pointer-events-none select-none flex flex-col items-center overflow-visible"
              >
                <div className="relative select-none pointer-events-none overflow-visible flex items-center justify-center w-12 sm:w-14 md:w-16 h-auto">
                  <img
                    src={boatLogo}
                    alt="Cargo Ship"
                    className="w-12 sm:w-14 md:w-16 h-auto object-contain rotate-90 select-none pointer-events-none filter drop-shadow-[0_4px_10px_rgba(220,38,38,0.45)]"
                  />
                </div>
              </motion.div>
            </div>

            {/* DESKTOP ONLY: SVG Connector Lines Overlay */}
            <svg
              aria-hidden="true"
              className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
            >
              <defs>
                <marker
                  id="lg-arrow-guide"
                  viewBox="0 0 10 10"
                  refX="5"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto"
                >
                  <path d="M 0 1 L 8 5 L 0 9 z" fill="#a8a29e" />
                </marker>
                <marker
                  id="lg-arrow-active"
                  viewBox="0 0 10 10"
                  refX="5"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto"
                >
                  <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626" />
                </marker>
              </defs>

              {path1D && (
                <>
                  <path
                    d={path1D}
                    fill="none"
                    stroke="#d6d3d1"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                  />
                  <path
                    ref={path1Ref}
                    d={path1D}
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray={len1 || 1000}
                    strokeDashoffset={(1 - seg1Progress) * (len1 || 1000)}
                  />
                </>
              )}

              {path2D && (
                <>
                  <path
                    d={path2D}
                    fill="none"
                    stroke="#d6d3d1"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                  />
                  <path
                    ref={path2Ref}
                    d={path2D}
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray={len2 || 1000}
                    strokeDashoffset={(1 - seg2Progress) * (len2 || 1000)}
                  />
                </>
              )}

              {path3D && (
                <>
                  <path
                    d={path3D}
                    fill="none"
                    stroke="#d6d3d1"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                    markerEnd="url(#lg-arrow-guide)"
                  />
                  <path
                    ref={path3Ref}
                    d={path3D}
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray={len3 || 1000}
                    strokeDashoffset={(1 - seg3Progress) * (len3 || 1000)}
                    markerEnd={seg3Progress > 0.96 ? 'url(#lg-arrow-active)' : undefined}
                  />
                </>
              )}
            </svg>

            {/* DESKTOP ONLY: Cargo Ship Traveling Unit */}
            {truckState.visible && (
              <div
                style={{
                  position: 'absolute',
                  left: `${truckState.x}px`,
                  top: `${truckState.y}px`,
                  transform: `translate(-50%, -50%) rotate(${truckState.angle}deg)`,
                  willChange: 'transform, left, top',
                  transition: 'transform 0.04s linear',
                }}
                className="hidden lg:flex pointer-events-none z-30 select-none overflow-visible items-center justify-center"
              >
                <div className="relative select-none pointer-events-none overflow-visible flex items-center justify-center w-16 sm:w-20 md:w-[88px] lg:w-24 h-auto">
                  <img
                    src={boatLogo}
                    alt="Cargo Ship"
                    className="w-16 sm:w-20 md:w-[88px] lg:w-24 h-auto object-contain select-none pointer-events-none filter drop-shadow-[0_4px_10px_rgba(220,38,38,0.45)]"
                  />
                </div>
              </div>
            )}

            {/* 4 Admissions Process Steps */}
            <div className="space-y-6 sm:space-y-8 md:space-y-10 lg:space-y-12">
              {admissionProcessSteps.map((step, idx) => {
                const Icon = step.icon;
                const isEven = idx % 2 === 0;
                const isCurrent = idx === activeAdmissionStep;
                const isPassed = idx < activeAdmissionStep;

                return (
                  <div
                    key={step.step}
                    ref={step.cardRef}
                    className={`w-full lg:w-[46%] lg:max-w-[540px] pl-10 sm:pl-12 md:pl-16 lg:pl-0 relative group ${
                      isEven ? 'lg:mr-auto' : 'lg:ml-auto'
                    }`}
                  >
                    <div className="lg:hidden absolute left-4 sm:left-6 md:left-8 -translate-x-1/2 top-6 -translate-y-1/2 z-20 flex items-center justify-center pointer-events-none">
                      <div
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isCurrent
                            ? 'bg-white border-2 border-red-600 text-red-600 shadow-md shadow-red-600/30 scale-110'
                            : isPassed
                              ? 'bg-red-50 border-2 border-red-600 text-red-700 shadow-xs'
                              : 'bg-white border-2 border-stone-300/90 text-stone-400 shadow-xs'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform" />
                      </div>
                    </div>

                    <div
                      className={`relative p-5 sm:p-6 md:p-6.5 rounded-2xl bg-white border transition-all duration-300 overflow-hidden ${
                        isCurrent
                          ? 'border-red-500/70 shadow-[0_10px_28px_rgba(220,38,38,0.12)] ring-1 ring-red-500/25'
                          : 'border-stone-200/90 shadow-[0_3px_12px_rgba(0,0,0,0.03)] hover:border-red-500/40 hover:shadow-[0_6px_18px_rgba(185,28,28,0.05)]'
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-red-500/5 blur-xl pointer-events-none"
                      />

                      <div className="flex items-center justify-between pb-3 border-b border-stone-100 mb-3 gap-2 flex-wrap">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-serif font-black text-lg sm:text-xl md:text-2xl tracking-tight whitespace-nowrap ${
                              isCurrent ? 'text-red-700' : 'text-stone-900'
                            }`}
                          >
                            {step.step}
                          </span>
                          <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-700 font-semibold border border-stone-200/80 whitespace-nowrap">
                            {step.milestone}
                          </span>
                        </div>

                        {isCurrent ? (
                          <span className="text-[11px] sm:text-xs font-sans font-bold text-red-700 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 border border-red-200/70 whitespace-nowrap">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                            <span>Active Step</span>
                          </span>
                        ) : isPassed ? (
                          <span className="text-[11px] sm:text-xs font-sans font-semibold text-emerald-700 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 whitespace-nowrap">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Completed</span>
                          </span>
                        ) : (
                          <span className="text-[11px] sm:text-xs font-sans font-medium text-stone-400 px-2.5 py-1 rounded-full bg-stone-50 border border-stone-200/60 whitespace-nowrap">
                            Upcoming
                          </span>
                        )}
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <h3 className="text-base sm:text-lg md:text-xl font-serif font-semibold text-stone-900 tracking-tight leading-snug">
                            {step.title}
                          </h3>
                        </div>
                        <p className="text-sm sm:text-[14.5px] text-stone-600 leading-relaxed font-sans">
                          {step.details}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 8. CAMPUS DETAILS & CONTACT                               */}
      {/* ========================================================= */}
      <section className="py-20 sm:py-28 lg:py-32 bg-[#FAF9F5] border-t border-stone-200/90 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-red-500/5 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-amber-500/5 blur-3xl pointer-events-none"
        />

        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 sm:pb-12 border-b border-stone-200/80 mb-10 sm:mb-12">
            <div className="space-y-2 max-w-xl">
              <ScrollEyebrow delay={0.04} className="flex items-center">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                  CAMPUS DETAILS
                </span>
              </ScrollEyebrow>
              <ScrollHeading
                delay={0.12}
                className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight text-stone-900 leading-tight"
              >
                Campus Details &amp;{' '}
                <span className="text-gradient-title font-medium">Contact</span>
              </ScrollHeading>
            </div>
          </div>

          <div
            ref={contactSectionRef}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch max-w-xl lg:max-w-none mx-auto relative"
          >
            {/* Card 1: Chennai Campus */}
            <motion.div
              style={
                reduce
                  ? {}
                  : isDesktopContact
                    ? { x: contactChennaiX, scale: contactSideScale, opacity: contactSideOpacity }
                    : { y: contactChennaiY, scale: contactSideScale, opacity: contactSideOpacity }
              }
              className="rounded-3xl p-7 sm:p-8 lg:p-9 bg-white border border-stone-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:border-stone-300 transition-shadow flex flex-col justify-between relative z-10 will-change-transform"
            >
              <div className="space-y-6">
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-orange-600 flex items-center gap-1.5 mb-2">
                    <MapPin className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                    Campus Location
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-stone-900">
                    Chennai Campus
                  </h3>
                </div>

                <div className="pt-4 border-t border-stone-100 space-y-1.5">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-stone-400 block">
                    Address
                  </span>
                  <p className="text-sm sm:text-[15px] text-stone-700 leading-relaxed font-sans font-medium">
                    No: 28, Irulapalayam, Kuthambakkam, Chennai – 600124
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-100 space-y-1.5">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-stone-400 block">
                    Phone
                  </span>
                  <a
                    href="tel:+919159499973"
                    className="text-base sm:text-lg font-sans font-bold text-stone-900 hover:text-orange-600 transition-colors flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-orange-600 shrink-0" />
                    <span>+91 91594 99973 / 74</span>
                  </a>
                </div>
              </div>

              <div className="pt-8">
                <a
                  href="tel:+919159499973"
                  className="w-full flex items-center justify-between px-6 py-3.5 rounded-full bg-stone-900 hover:bg-stone-800 text-white font-sans font-semibold text-xs sm:text-sm shadow-sm transition-all group"
                >
                  <span>Call Chennai Campus</span>
                  <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                    <Phone className="w-3.5 h-3.5" />
                  </span>
                </a>
              </div>
            </motion.div>

            {/* Card 2: Coimbatore Campus */}
            <div className="rounded-3xl p-7 sm:p-8 lg:p-9 bg-white border border-stone-300/80 shadow-[0_14px_40px_rgba(0,0,0,0.09)] hover:shadow-[0_18px_48px_rgba(0,0,0,0.13)] hover:border-stone-400 transition-all flex flex-col justify-between relative z-20">
              <div className="space-y-6">
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-orange-600 flex items-center gap-1.5 mb-2">
                    <MapPin className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                    Campus Location
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-stone-900">
                    Coimbatore Campus
                  </h3>
                </div>

                <div className="pt-4 border-t border-stone-100 space-y-1.5">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-stone-400 block">
                    Address
                  </span>
                  <p className="text-sm sm:text-[15px] text-stone-700 leading-relaxed font-sans font-medium">
                    Varathaiyangar Palayam, Saravanampatti, Coimbatore – 641110
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-100 space-y-1.5">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-stone-400 block">
                    Phone
                  </span>
                  <a
                    href="tel:+919159499975"
                    className="text-base sm:text-lg font-sans font-bold text-stone-900 hover:text-orange-600 transition-colors flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-orange-600 shrink-0" />
                    <span>+91 91594 99975 / 77</span>
                  </a>
                </div>
              </div>

              <div className="pt-8">
                <a
                  href="tel:+919159499975"
                  className="w-full flex items-center justify-between px-6 py-3.5 rounded-full bg-stone-900 hover:bg-stone-800 text-white font-sans font-semibold text-xs sm:text-sm shadow-sm transition-all group"
                >
                  <span>Call Coimbatore Campus</span>
                  <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                    <Phone className="w-3.5 h-3.5" />
                  </span>
                </a>
              </div>
            </div>

            {/* Card 3: General Contact */}
            <motion.div
              style={
                reduce
                  ? {}
                  : isDesktopContact
                    ? { x: contactGeneralX, scale: contactSideScale, opacity: contactSideOpacity }
                    : { y: contactGeneralY, scale: contactSideScale, opacity: contactSideOpacity }
              }
              className="rounded-3xl p-7 sm:p-8 lg:p-9 bg-gradient-to-br from-[#a8161e] via-[#c21d27] to-[#8b1118] text-white shadow-xl shadow-red-950/20 ring-1 ring-red-400/30 flex flex-col justify-between relative z-10 overflow-hidden will-change-transform"
            >
              <div
                aria-hidden="true"
                className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/10 blur-2xl pointer-events-none"
              />

              <div className="relative z-10 space-y-5">
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-red-200 flex items-center gap-1.5 mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    Central Office
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-white">
                    General contact
                  </h3>
                </div>

                <div className="pt-4 border-t border-white/15 space-y-1.5">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-red-200/80 block">
                    Phone
                  </span>
                  <a
                    href="tel:+919159499973"
                    className="text-base sm:text-lg font-sans font-bold text-white hover:text-amber-200 transition-colors flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>+91 91594 99973</span>
                  </a>
                </div>

                <div className="pt-4 border-t border-white/15 space-y-1.5">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-red-200/80 block">
                    Email
                  </span>
                  <a
                    href="mailto:contact@asetsafety.ac.in"
                    className="text-sm sm:text-base font-sans font-semibold text-white hover:underline flex items-center gap-2 break-all"
                  >
                    <Mail className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>contact@asetsafety.ac.in</span>
                  </a>
                </div>

                <div className="pt-4 border-t border-white/15 space-y-1.5">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-red-200/80 block">
                    Website
                  </span>
                  <a
                    href="https://asetsafety.ac.in/logistics"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base font-sans font-semibold text-white hover:underline flex items-center gap-2 break-all"
                  >
                    <Globe className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>https://asetsafety.ac.in/logistics</span>
                  </a>
                </div>
              </div>

              <div className="pt-8 relative z-10">
                <button
                  type="button"
                  onClick={onOpenAdmissions}
                  className="w-full flex items-center justify-between px-6 py-3.5 rounded-full bg-white hover:bg-stone-100 text-stone-900 font-sans font-bold text-xs sm:text-sm shadow-md transition-all group cursor-pointer"
                >
                  <span>Online Application Form</span>
                  <span className="w-7 h-7 rounded-full bg-[#a8161e] text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 9. FREQUENTLY ASKED QUESTIONS                             */}
      {/* ========================================================= */}
      <section className="py-14 sm:py-18 lg:py-32 bg-white border-t border-stone-200/90">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center pb-8 sm:pb-10 mb-10 sm:mb-14 border-b border-stone-200">
            <ScrollEyebrow delay={0.04} className="flex items-center justify-center">
              <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-orange-600">
                FAQ &amp; ADMISSIONS ADVICE
              </span>
            </ScrollEyebrow>
            <ScrollHeading
              delay={0.12}
              className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight text-stone-900 leading-tight mt-3"
            >
              Frequently Asked <span className="text-gradient-title font-medium">Questions</span>
            </ScrollHeading>
            <ScrollParagraph
              delay={0.22}
              className="text-sm sm:text-base text-stone-600 mt-3 max-w-xl mx-auto font-sans leading-relaxed"
            >
              Straightforward answers to questions candidates and parents ask about ASET’s Shipping &amp; Logistics degree, diploma, and placement programmes.
            </ScrollParagraph>
          </div>

          <div className="space-y-3.5 sm:space-y-4 max-w-4xl mx-auto">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <motion.div
                  key={idx}
                  layout
                  initial={false}
                  animate={{
                    scale: isOpen ? 1.01 : 1,
                  }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className={`group rounded-2xl border transition-all duration-300 overflow-hidden cursor-pointer select-none ${
                    isOpen
                      ? 'bg-gradient-to-br from-[#a8161e] via-[#c21d27] to-[#8b1118] text-white border-red-600 shadow-xl shadow-red-950/25 ring-1 ring-red-400/30'
                      : 'bg-white border-stone-200/90 text-stone-900 shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:border-red-400 hover:shadow-md hover:-translate-y-0.5'
                  }`}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <div className="p-5 sm:p-6 sm:px-7">
                    <div className="w-full flex items-center justify-between text-left gap-4">
                      <h4
                        className={`font-serif text-base sm:text-lg lg:text-[19px] font-semibold leading-snug transition-colors duration-200 ${
                          isOpen ? 'text-white' : 'text-stone-900 group-hover:text-red-600'
                        }`}
                      >
                        {item.q}
                      </h4>
                      <span
                        className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isOpen
                            ? 'bg-white text-[#a8161e] shadow-sm rotate-180'
                            : 'bg-stone-100 text-stone-500 border border-stone-200 group-hover:bg-red-50 group-hover:text-red-600 group-hover:border-red-300'
                        }`}
                      >
                        {isOpen ? <Minus className="w-4 h-4 stroke-[2.5]" /> : <Plus className="w-4 h-4 stroke-[2.5]" />}
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0, y: -4 }}
                          animate={{ height: 'auto', opacity: 1, y: 0 }}
                          exit={{ height: 0, opacity: 0, y: -4 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3.5 mt-3 border-t border-white/20 text-red-50/95 text-xs sm:text-sm lg:text-[15px] leading-relaxed font-sans pr-2">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Logistics;
