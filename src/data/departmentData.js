// Central verified dataset for ASET College - Department of Hotel Management & Culinary Arts
// All data extracted directly from the verified reference page (www.asetcollege.ac.in/hotel-management)

export const BRAND_LOGOS = [
  { name: 'Marriott International', file: '/assets/brands/hm-logo-marriott.webp', category: 'Global Luxury Hotels' },
  { name: 'Hilton Hotels & Resorts', file: '/assets/brands/hm-logo-hilton.webp', category: 'International Hospitality' },
  { name: 'Hyatt Hotels', file: '/assets/brands/hm-logo-hyatt.webp', category: 'Luxury Resorts' },
  { name: 'Taj Hotels & Palaces', file: '/assets/brands/hm-logo-taj.webp', category: 'Heritage & Luxury' },
  { name: 'ITC Hotels', file: '/assets/brands/hm-logo-itc.webp', category: 'Responsible Luxury' },
  { name: 'The Oberoi Group', file: '/assets/brands/hm-logo-oberoi.webp', category: 'World Luxury Stays' },
  { name: 'MSC Cruises', file: '/assets/brands/hm-logo-msc.webp', category: 'Global Ocean Cruises' },
  { name: 'Sodexo', file: '/assets/brands/hm-logo-sodexo.webp', category: 'Global Hospitality Services' },
];

export const PROGRAMMES_DATA = [
  {
    id: 'bsc-hm',
    title: 'B.Sc. Catering & Hotel Administration',
    duration: '3 Years (6 Semesters)',
    eligibility: '12th STD (Higher Secondary / Equivalent)',
    badge: 'Flagship Degree',
    image: '/assets/images/prog-bsc.jpg',
    overview: 'A comprehensive, industry-integrated three-year undergraduate programme combining food production, bakery and confectionery, food & beverage service, front office management, accommodation operations, and hotel finance.',
    highlights: [
      'Full Semester VI dedicated industrial internship in leading 5-star properties',
      'Advanced culinary training & classical French kitchen techniques',
      'Beverage management, mixology, and international table service',
      'Hospitality management software, PMS, and revenue principles',
      '100% placement support with packages up to ₹20 LPA'
    ]
  },
  {
    id: 'bsc-lateral',
    title: 'B.Sc. Catering & Hotel Administration (Lateral Entry)',
    duration: '2 Years (Direct 2nd Year Entry)',
    eligibility: 'DOTE 3-Year Diploma in Hotel Management / Catering',
    badge: 'Accelerated Degree',
    image: '/assets/images/prog-lateral.jpg',
    overview: 'Designed exclusively for 3-year polytechnic diploma holders looking to elevate their professional credentials into a recognized Bachelor of Science degree in hotel administration in just 2 years.',
    highlights: [
      'Direct entry to 3rd semester saving one complete academic year',
      'Focus on managerial operations, event production, and resort management',
      'Advanced culinary specialization and F&B cost control',
      'Comprehensive internship and high-paying placement opportunities'
    ]
  },
  {
    id: 'mba-hospitality',
    title: 'MBA Hospitality Management',
    duration: '2 Years (4 Semesters)',
    eligibility: 'Any Recognized Undergraduate (UG) Degree',
    badge: 'Executive Postgraduate',
    image: '/assets/images/prog-mba.jpg',
    overview: 'An advanced postgraduate leadership degree preparing graduates and working professionals for senior executive roles, resort management, hospitality real estate, hotel marketing, and international brand operations.',
    highlights: [
      'Strategic hospitality leadership & global luxury brand management',
      'Hotel financial analytics, revenue yield management & asset strategy',
      'International tourism policy, convention & event management',
      'Direct networking with visiting General Managers and industry leaders'
    ]
  },
  {
    id: 'dip-aviation-hospitality',
    title: 'Professional Diploma in Aviation & Hospitality Management',
    duration: '6 Months',
    eligibility: '10th Std. Pass',
    badge: 'Autonomous Fast-Track',
    image: '/assets/images/prog-diploma.jpg',
    overview: 'An intensive, industry-focused short course designed to equip young aspirants with passenger handling, in-flight hospitality etiquette, airport guest relations, and customer service expertise.',
    highlights: [
      'Fast-track employment pathway in airlines, airports, and luxury hospitality',
      'Cabin hospitality grooming, communication & international etiquette',
      'Ticketing basics, guest reception, and customer relationship training',
      'Practical roleplays and interview grooming sessions'
    ]
  }
];

export const WHY_ASET_REASONS = [
  {
    number: '01',
    title: '100% Placement Support & High Salary Packages',
    desc: 'Structured placement cell with salary packages starting from ₹2.64 LPA up to ₹20 LPA with top hotel chains and luxury cruise liners.',
    image: '/assets/images/career-manager.jpg'
  },
  {
    number: '02',
    title: 'World-Class Infrastructure & Training Labs',
    desc: 'Fully equipped modern culinary kitchens, dedicated bakery & pastry studio, mock front office, and operational training restaurant.',
    image: '/assets/images/lab-culinary.jpg'
  },
  {
    number: '03',
    title: 'Internships & Career Opportunities',
    desc: 'Guaranteed industry exposure with full-semester internships in prestigious 5-star properties across India and abroad.',
    image: '/assets/images/lab-internship.jpg'
  },
  {
    number: '04',
    title: 'Industry-Aligned, Future-Ready Education',
    desc: 'Curriculum designed in consultation with executive chefs and hotel general managers to match modern hospitality demands.',
    image: '/assets/images/lab-restaurant.jpg'
  },
  {
    number: '05',
    title: 'Strong Industry Collaborations',
    desc: 'Active partnerships and recruitment relationships with Marriott, Taj, Oberoi, Hyatt, ITC, Hilton, and MSC Cruises.',
    image: '/assets/images/hero-hospitality.jpg'
  },
  {
    number: '06',
    title: 'Dual Course Option*',
    desc: 'Opportunity to gain complementary certifications alongside your primary degree (subject to university norms).',
    image: '/assets/images/prog-bsc.jpg'
  },
  {
    number: '07',
    title: 'Industry-Preferred Value-Added Certifications',
    desc: 'Specialized credentials in food safety (HACCP/FSSAI), barista arts, mixology, and modern hospitality software.',
    image: '/assets/images/gallery-bar-1.jpg'
  },
  {
    number: '08',
    title: 'Language Proficiency Training',
    desc: 'Professional communication training in English and conversational French tailored for international hospitality careers.',
    image: '/assets/images/lab-grooming.jpg'
  },
  {
    number: '09',
    title: 'Outbound Training Programmes',
    desc: 'Off-campus leadership camps, team-building exercises, and experiential personality development retreats.',
    image: '/assets/images/life-team.jpg'
  },
  {
    number: '10',
    title: 'Soft Skills & Personality Development',
    desc: 'Rigorous coaching in body language, executive presence, dining etiquette, emotional intelligence, and guest engagement.',
    image: '/assets/images/career-beverage.jpg'
  },
  {
    number: '11',
    title: 'Expert-Led Masterclasses & Lectures',
    desc: 'Regular interactive masterclasses conducted by visiting Michelin-starred chefs, corporate hoteliers, and sommeliers.',
    image: '/assets/images/life-workshop.jpg'
  },
  {
    number: '12',
    title: 'Industrial Visits to Luxury Properties',
    desc: 'Curated behind-the-scenes visits to 5-star luxury hotels, flight catering hubs, and heritage resorts.',
    image: '/assets/images/life-visit.jpg'
  },
  {
    number: '13',
    title: 'Seminars, Workshops & Conferences',
    desc: 'Active participation in regional and national hospitality conclaves, food festivals, and culinary summits.',
    image: '/assets/images/life-competition.jpg'
  },
  {
    number: '14',
    title: 'Grooming & Professional Development Kits',
    desc: 'Students receive complete chef whites, service uniforms, professional knives, and grooming kits upon enrollment.',
    image: '/assets/images/hero-chef.jpg'
  }
];

export const PRACTICAL_LABS = [
  {
    id: '01',
    title: 'Modern Food Production Kitchen',
    tagline: 'Chef Mode: ON',
    desc: 'Learn classical and contemporary cooking, commercial food production, butchery, stock preparation, and culinary skills in an industrial-grade kitchen environment.',
    image: '/assets/images/lab-culinary.jpg'
  },
  {
    id: '02',
    title: 'Bakery & Confectionery Lab',
    tagline: 'Precision Patisserie',
    desc: 'Bake, create and impress with hands-on training in artisan breads, Viennoiserie, chocolate tempering, fondant artistry, and plated desserts.',
    image: '/assets/images/lab-bakery.jpg'
  },
  {
    id: '03',
    title: 'Training Restaurant & Bar',
    tagline: 'Flawless Service',
    desc: 'Practise gueridon service, American and French table dining, wine service etiquette, mocktail mixology, and bar operations with real tableware.',
    image: '/assets/images/lab-restaurant.jpg'
  },
  {
    id: '04',
    title: 'Front Office Lab',
    tagline: 'The Face of the Hotel',
    desc: 'Master hotel property management software (PMS), global reservation systems, guest check-in/check-out protocols, concierge desk, and billing.',
    image: '/assets/images/lab-frontoffice.jpg'
  },
  {
    id: '05',
    title: 'Housekeeping Lab & Training Guest Room',
    tagline: 'Standards of Perfection',
    desc: 'Practise room management, linen control, floral design, laundry operations, and hygiene standards in an exact 5-star luxury suite simulation.',
    image: '/assets/images/lab-housekeeping.jpg'
  },
  {
    id: '06',
    title: 'Hospitality Technology & Food Safety',
    tagline: 'Modern Operations',
    desc: 'Comprehensive computer training for hotel management systems, digital point-of-sale (POS), plus food safety, hygiene, and HACCP compliance.',
    image: '/assets/images/lab-technology.jpg'
  },
  {
    id: '07',
    title: 'Internships & Industry Exposure',
    tagline: 'Real-World Immersive',
    desc: 'Structured 6th-semester full-time internships, on-the-job training, live property projects, guest lectures, and executive mentorship.',
    image: '/assets/images/lab-internship.jpg'
  },
  {
    id: '08',
    title: 'Seminars, Workshops & Conferences',
    tagline: 'Industry Network',
    desc: 'Learn directly from celebrated hospitality leaders, master chefs, and industry experts while expanding your professional connections.',
    image: '/assets/images/life-workshop.jpg'
  },
  {
    id: '09',
    title: 'Grooming, Language & Soft Skills',
    tagline: 'Executive Presence',
    desc: 'Professional grooming and development kits, language proficiency in English & French, outbound team building, and interview etiquette.',
    image: '/assets/images/lab-grooming.jpg'
  }
];

export const WHO_IS_THIS_FOR = [
  {
    id: '01',
    title: 'Food, Cooking & Culinary Creativity',
    desc: 'Passionate about flavors, kitchen innovation, plating aesthetics, and the art of professional gastronomy.',
    icon: 'Utensils'
  },
  {
    id: '02',
    title: 'World Travel & Global Mobility',
    desc: 'Desire a high-flying career that opens doors to luxury resorts, international hotel chains, and world cruise liners.',
    icon: 'Compass'
  },
  {
    id: '03',
    title: 'Hotels & Luxury Resorts',
    desc: 'Aspire to lead five-star hotel operations, concierge lounges, grand palaces, and high-end boutique properties.',
    icon: 'Hotel'
  },
  {
    id: '04',
    title: 'Interpersonal & People Skills',
    desc: 'Thrive on connecting with diverse cultures, making guests feel valued, and delivering exceptional customer experiences.',
    icon: 'Users'
  },
  {
    id: '05',
    title: 'Events, Staging & Banquets',
    desc: 'Enthusiastic about orchestrating grand wedding banquets, corporate summits, and high-profile culinary galas.',
    icon: 'Sparkles'
  },
  {
    id: '06',
    title: 'Chef & Hospitality Leadership',
    desc: 'Ready to dedicate yourself to becoming an Executive Chef, General Manager, or Food & Beverage Director.',
    icon: 'Award'
  },
  {
    id: '07',
    title: 'Global Career: India or Abroad',
    desc: 'Aiming for international opportunities across the Middle East, Europe, North America, Southeast Asia, or cruise ships.',
    icon: 'Globe'
  },
  {
    id: '08',
    title: 'Turning Passion into a Profession',
    desc: 'Transforming your love for food, travel, and guest hospitality into a rewarding, highly respected, and lucrative lifetime career.',
    icon: 'Flame'
  }
];

export const CAREER_ROLES = {
  entryLevel: [
    { title: 'Commis Chef', sector: 'Culinary Arts' },
    { title: 'Culinary Assistant', sector: 'Kitchen Operations' },
    { title: 'Bakery & Pastry Assistant', sector: 'Patisserie' },
    { title: 'Food & Beverage Executive', sector: 'F&B Service' },
    { title: 'Front Office Executive', sector: 'Guest Relations' },
    { title: 'Guest Relations Executive', sector: 'Customer Experience' },
    { title: 'Housekeeping Executive', sector: 'Rooms Division' },
    { title: 'Restaurant Supervisor', sector: 'Dining Outlets' },
    { title: 'Banquet Executive', sector: 'Events & Conventions' },
    { title: 'Event Executive', sector: 'Hospitality Staging' },
    { title: 'Hotel Operations Executive', sector: 'Hotel Admin' },
    { title: 'Customer Service Executive', sector: 'Aviation & Travel' }
  ],
  advancedRoles: [
    { title: 'Executive Chef', sector: 'Culinary Leadership' },
    { title: 'Food & Beverage Manager', sector: 'Hospitality Operations' },
    { title: 'Front Office Manager', sector: 'Rooms Division Leadership' },
    { title: 'Housekeeping Manager', sector: 'Property Standards' },
    { title: 'Restaurant Manager', sector: 'Fine Dining Direction' },
    { title: 'Hotel Operations Manager', sector: 'Property Management' },
    { title: 'Resort Manager', sector: 'Luxury Destination' },
    { title: 'General Manager (GM)', sector: 'Executive Leadership' }
  ],
  alternativePaths: [
    'International Luxury Cruise Liners (MSC, Royal Caribbean, Carnival)',
    'Aviation Cabin Crew & Airport Ground Handling',
    'Entrepreneurship: Boutique Cafés, Bakeries, Cloud Kitchens & Fine Dining',
    'Event Staging, Wedding Planning & Luxury Catering Enterprises',
    'Higher Education: MBA Hospitality Management & Global Masters'
  ],
  packageInfo: {
    min: '₹2.64 LPA',
    max: '₹20 LPA',
    note: 'Packages vary depending on role, employer, specialisation, and skills with dedicated 100% placement support from ASET.'
  }
};

export const INFRASTRUCTURE_GALLERY = [
  {
    id: 'kit-1',
    title: 'Commercial Culinary Production Kitchen',
    category: 'Food Production',
    image: '/assets/images/gallery-kitchen-1.jpg',
    description: 'Stainless steel industrial cooking ranges, tandoors, and individual student prep stations.'
  },
  {
    id: 'pas-1',
    title: 'Artisan Bakery & Confectionery Studio',
    category: 'Patisserie & Baking',
    image: '/assets/images/gallery-pastry-1.jpg',
    description: 'Deck ovens, dough sheeters, marble cooling slabs, and chocolate tempering equipment.'
  },
  {
    id: 'bar-1',
    title: 'Mixology & Training Beverage Bar',
    category: 'Beverage Operations',
    image: '/assets/images/gallery-bar-1.jpg',
    description: 'Fully equipped cocktail and mocktail training bar with glassware, shakers, and espresso machines.'
  },
  {
    id: 'sui-1',
    title: '5-Star Simulation Guest Suite',
    category: 'Housekeeping & Rooms',
    image: '/assets/images/gallery-suite-1.jpg',
    description: 'Real-world luxury guest bedroom with en-suite bath for room styling and hygiene protocols.'
  },
  {
    id: 'ban-1',
    title: 'Fine Dining & Banquet Training Hall',
    category: 'F&B Service',
    image: '/assets/images/gallery-banquet-1.jpg',
    description: 'Table covers, fine cutlery, gueridon trolleys, and formal banquet layouts.'
  },
  {
    id: 'ser-1',
    title: 'Gourmet Plating & Presentation Suite',
    category: 'Culinary Arts',
    image: '/assets/images/gallery-service-1.jpg',
    description: 'Contemporary plating stations for modern gastronomy and culinary competition preparation.'
  }
];

export const STUDENT_LIFE_ITEMS = [
  {
    id: 'comp',
    title: 'Inter-College Culinary Competitions',
    category: 'Culinary Battles',
    image: '/assets/images/life-competition.jpg',
    description: 'Students compete in fast-paced live cooking challenges, mystery basket contests, and plating battles evaluated by industry chefs.'
  },
  {
    id: 'work',
    title: 'Masterclasses with Renowned Chefs',
    category: 'Workshops',
    image: '/assets/images/life-workshop.jpg',
    description: 'Interactive sessions on sushi rolling, sugar craft, sourdough fermentation, and modern molecular gastronomy.'
  },
  {
    id: 'visit',
    title: '5-Star Resort Industrial Visits',
    category: 'Industry Exposure',
    image: '/assets/images/life-visit.jpg',
    description: 'Experiential property tours examining front-of-house, back-of-house, centralized kitchens, and laundry logistics.'
  },
  {
    id: 'team',
    title: 'Theme Dinners & Hospitality Galas',
    category: 'Live Projects',
    image: '/assets/images/life-team.jpg',
    description: 'Students independently plan, budget, cook, and host themed dining nights for guests and parents from concept to execution.'
  }
];

export const FAQS_DATA = [
  {
    id: '01',
    question: 'What hotel management courses does ASET offer?',
    answer: 'ASET offers B.Sc Catering & Hotel Administration (3 years), the same programme with lateral entry (2 years), MBA Hospitality Management (2 years), and a short autonomous course: the Professional Diploma in Aviation & Hospitality Management (6 months). All are available at both our Chennai and Coimbatore campuses.'
  },
  {
    id: '02',
    question: 'What is the eligibility for B.Sc Catering & Hotel Administration?',
    answer: 'Students who have passed Higher Secondary (10+2) or an equivalent examination from any recognized board (Science, Commerce, or Arts) can apply. Admission is based on marks obtained in the qualifying examination and interview.'
  },
  {
    id: '03',
    question: 'Can diploma holders join directly in the second year?',
    answer: 'Yes. Eligible diploma holders who have completed a DOTE 3-year diploma in Hotel Management or Catering can join the B.Sc programme directly in the 2nd year through lateral entry, as per university norms.'
  },
  {
    id: '04',
    question: 'What is the duration of the programmes?',
    answer: 'The B.Sc Catering & Hotel Administration is a 3-year, 6-semester programme. Lateral entry takes 2 years (4 semesters), the MBA Hospitality Management takes 2 years (4 semesters), and the Professional Diploma takes 6 months.'
  },
  {
    id: '05',
    question: 'What practical facilities are available?',
    answer: 'Students train in modern commercial food production kitchens, a dedicated bakery & confectionery lab, a food and beverage service lab with a training restaurant and bar, a front office simulation lab, and a housekeeping lab with a full-size training guest room.'
  },
  {
    id: '06',
    question: 'Does ASET provide placement support?',
    answer: 'Yes. ASET offers 100% placement support, including career guidance, grooming, resume building, interview preparation, and placement campus drives. Career packages range from ₹2.64 LPA to ₹20 LPA, depending on role, employer, and individual skills.'
  },
  {
    id: '07',
    question: 'What careers can I start after the course?',
    answer: 'You can start as a commis chef, culinary assistant, bakery and pastry assistant, food and beverage executive, front office executive, guest relations executive, housekeeping executive, restaurant supervisor, banquet executive, event executive, or hotel operations executive, and advance into General Manager and corporate leadership roles with experience.'
  },
  {
    id: '08',
    question: 'Will I get internships and industry exposure?',
    answer: 'Yes. The B.Sc programme includes regular industrial visits, live banquet projects, guest lectures, and expert sessions. Crucially, Semester VI is a full-term mandatory industrial training internship at leading 5-star hotel chains or luxury properties.'
  },
  {
    id: '09',
    question: 'Can I work abroad after this course?',
    answer: 'Absolutely. The programme prepares you for careers in India and abroad, including luxury hotels, international resorts, airlines, cruise lines (such as MSC Cruises), and Michelin-starred restaurants, reinforced with language training (English & French), professional grooming, and soft skills development.'
  },
  {
    id: '10',
    question: 'Who can join the short courses?',
    answer: 'The Professional Diploma in Aviation & Hospitality Management is open to students who have passed 10th Std. pass. It offers a fast-track pathway into airport ground operations, airline guest services, and hospitality establishments.'
  },
  {
    id: '11',
    question: 'How do I contact the admissions team?',
    answer: 'For the Chennai campus, call +91 91594 99973 / 74. For the Coimbatore campus, call +91 91594 99975 / 77. You can also message our admissions desk directly on WhatsApp or fill out the online counselling request form.'
  }
];

export const CAMPUS_DETAILS = {
  chennai: {
    name: 'Chennai Campus',
    address: 'No: 28, Irulapalayam, Kuthambakkam, Chennai – 600124',
    phones: ['+91 91594 99973', '+91 91594 99974'],
    whatsapp: '919159499973',
    email: 'admissions@asetcollege.ac.in',
    image: '/assets/images/campus-chennai.jpg'
  },
  coimbatore: {
    name: 'Coimbatore Campus',
    address: 'Varathaiyangar Palayam, Saravanampatti, Coimbatore – 641110',
    phones: ['+91 91594 99975', '+91 91594 99977'],
    whatsapp: '919159499975',
    email: 'cbe@asetcollege.ac.in',
    image: '/assets/images/campus-coimbatore.jpg'
  }
};
