/* =========================================================
   SkillBridge BW — Authentic Botswana Marketplace Seed Data
   Covers all requested skills, provider types, towns,
   Guaranteed Service histories, and verified reviews.
   ========================================================= */

window.SB_DATA = {
  consumer: {
    id: "cust_lesego",
    name: "Lesego Molefe",
    city: "Gaborone",
    phone: "+267 74 218 904",
    initials: "LM"
  },

  categories: [
    { id: "all", label: "All Skills", icon: "✨" },
    { id: "computers", label: "Computer Repair", icon: "💻" },
    { id: "cctv", label: "CCTV & Security", icon: "📹" },
    { id: "web", label: "Web Design", icon: "🌐" },
    { id: "appliances", label: "Appliance Repair", icon: "🔧" },
    { id: "carpentry", label: "Carpentry", icon: "🪚" },
    { id: "tutoring", label: "Maths Tutoring", icon: "📐" },
    { id: "photography", label: "Photography", icon: "📸" }
  ],

  providerTypes: [
    { id: "all", label: "All Provider Types" },
    { id: "student", label: "Student Freelancer" },
    { id: "contractor", label: "Small Contractor" },
    { id: "technician", label: "Independent Tech" },
    { id: "apprentice", label: "Apprentice" },
    { id: "part_time", label: "Part-Time Pro" }
  ],

  cities: [
    "All Botswana",
    "Gaborone",
    "Francistown",
    "Maun",
    "Molepolole",
    "Palapye",
    "Lobatse",
    "Serowe",
    "Kasane",
    "Mochudi"
  ],

  plans: [
    {
      id: "starter",
      name: "Starter Free",
      price: 0,
      period: "/month",
      tagline: "Perfect for students & apprentices getting their first clients.",
      badge: "Free Forever",
      features: [
        "Public SkillBridge BW profile & portfolio",
        "Guaranteed Service Stat Bar (Work Done / Not Done)",
        "Verified-customer-only reviews",
        "Up to 4 active quote requests per month",
        "Standard search ranking"
      ]
    },
    {
      id: "youth_pro",
      name: "Youth Pro",
      price: 49,
      period: "/month",
      tagline: "Built for active freelancers and independent technicians.",
      badge: "Most Popular",
      popular: true,
      features: [
        "Everything in Starter Free",
        "Unlimited job quotes & bookings",
        "Pro Verified badge on search cards",
        "Priority notifications for nearby town jobs",
        "Custom service menu & BWP price list",
        "10% discount on Promoted Profile boosts"
      ]
    },
    {
      id: "business_pro",
      name: "Business Pro",
      price: 149,
      period: "/month",
      tagline: "For small contractors & growing local service teams.",
      badge: "Best Value",
      features: [
        "Everything in Youth Pro",
        "1 FREE 7-day Promoted Spotlight every month",
        "Add up to 3 apprentices or team helpers",
        "Weekly views, quotes & Guarantee analytics",
        "Top placement in category & city filters",
        "WhatsApp-ready quote summary links"
      ]
    }
  ],

  boostPacks: [
    {
      id: "boost_3",
      name: "Weekend Boost",
      days: 3,
      price: 35,
      tagline: "Great for fast bookings from Friday to Sunday.",
      estViews: "~180–260 local views"
    },
    {
      id: "boost_7",
      name: "7-Day Spotlight",
      days: 7,
      price: 75,
      tagline: "Pinned in the Promoted section across your town.",
      estViews: "~450–680 local views"
    },
    {
      id: "boost_30",
      name: "City Featured Pack",
      days: 30,
      price: 199,
      tagline: "All-month visibility for serious small businesses.",
      estViews: "~1,900+ local views"
    }
  ],

  providers: [
    {
      id: "prov_kabelo",
      name: "Kabelo Kgosi",
      initials: "KK",
      avatarBg: "linear-gradient(135deg, #0095da, #0369a1)",
      skillTitle: "Laptop & PC Repair Specialist",
      category: "computers",
      providerType: "student",
      providerTypeLabel: "Student Freelancer",
      city: "Gaborone",
      area: "Block 8 / UB Campus",
      startingPrice: 200,
      yearsExp: 3,
      responseTime: "~25 mins",
      availability: "Available today",
      idVerified: true,
      plan: "youth_pro",
      promoted: true,
      promotedUntil: "7 days left",
      bio: "3rd-year UB Computer Science student fixing slow laptops, cracked screens, Windows reinstalls, SSD upgrades, and virus cleanup at fair student-friendly rates.",
      stats: { done: 46, inProgress: 2, notDone: 2 },
      services: [
        { name: "Diagnostic & Virus Cleanup", desc: "Full malware removal & speed tune-up", price: 200 },
        { name: "SSD / RAM Upgrade + OS Setup", desc: "Labour & data backup (parts quoted separately)", price: 350 },
        { name: "Laptop Screen Replacement", desc: "Same-day installation for most HP/Dell/Lenovo", price: 450 }
      ],
      experiences: [
        { period: "2024 – Present", title: "Independent Tech — SkillBridge BW", detail: "Completed 46+ laptop repairs for students and home offices in Gaborone." },
        { period: "2023 – Present", title: "BSc Computer Science, University of Botswana", detail: "Hardware lab assistant helping maintain 60+ department workstations." },
        { period: "2022", title: "Part-Time Technician, Main Mall Cyber Hub", detail: "Windows imaging, printer troubleshooting, and LAN cabling." }
      ],
      reviews: [
        {
          id: "rev_1",
          author: "Tshepo M.",
          jobRef: "SB-1019 • SSD Upgrade + OS Setup",
          date: "2026-12-10",
          rating: 5,
          comment: "My old HP was unusable before exams. Kabelo upgraded it to an SSD in 3 hours and backed up all my notes safely. Super clear pricing!",
          tags: ["On time", "Fair price", "Clean work"]
        },
        {
          id: "rev_2",
          author: "Keaoleboga S.",
          jobRef: "SB-1004 • Diagnostic & Virus Cleanup",
          date: "2026-11-28",
          rating: 5,
          comment: "Very patient explaining what caused the pop-ups and how to avoid them. Came straight to Village.",
          tags: ["Great communication", "On time"]
        }
      ]
    },
    {
      id: "prov_thato",
      name: "Thato Modise",
      initials: "TM",
      avatarBg: "linear-gradient(135deg, #0f172a, #334155)",
      skillTitle: "CCTV & Home Security Installer",
      category: "cctv",
      providerType: "contractor",
      providerTypeLabel: "Small Contractor",
      city: "Gaborone",
      area: "Phakalane & Tlokweng",
      startingPrice: 650,
      yearsExp: 5,
      responseTime: "~40 mins",
      availability: "Booking this week",
      idVerified: true,
      plan: "business_pro",
      promoted: true,
      promotedUntil: "19 days left",
      bio: "Clean-wiring CCTV installations for homes, tuck-shops, and salons. Includes mobile phone viewing setup, night-vision tuning, and DVR maintenance.",
      stats: { done: 61, inProgress: 3, notDone: 1 },
      services: [
        { name: "2-Camera Home Starter Install", desc: "Mounting, cabling & phone app setup (labour)", price: 650 },
        { name: "4-Camera Shop / Yard System", desc: "Full DVR setup, motion alerts & night test", price: 1200 },
        { name: "Existing CCTV Fault Check", desc: "Fix offline cameras, cabling & remote app access", price: 300 }
      ],
      experiences: [
        { period: "2023 – Present", title: "Founder, SecureEye BW (2 apprentices)", detail: "Installed over 240 cameras across Phakalane, Tlokweng, and Mogoditshane." },
        { period: "2021 – 2023", title: "Lead Installer, Kalahari Tech Systems", detail: "Commercial IP camera networks and alarm sensors for retail shops." }
      ],
      reviews: [
        {
          id: "rev_3",
          author: "Mpho K.",
          jobRef: "SB-0991 • 4-Camera Shop / Yard System",
          date: "2026-12-05",
          rating: 5,
          comment: "Neat conduits, zero messy cables, and taught my mum how to check the gate camera from her phone. Worth every Pula.",
          tags: ["Clean work", "Great communication", "On time"]
        },
        {
          id: "rev_4",
          author: "Onalenna D.",
          jobRef: "SB-0975 • Existing CCTV Fault Check",
          date: "2026-11-19",
          rating: 4,
          comment: "Arrived 20 mins late due to rain, called ahead, and fixed two dead cameras quickly for the exact quoted price.",
          tags: ["Fair price", "Clean work"]
        }
      ]
    },
    {
      id: "prov_neo",
      name: "Neo Seretse",
      initials: "NS",
      avatarBg: "linear-gradient(135deg, #6366f1, #0095da)",
      skillTitle: "Web Designer & Small Business Sites",
      category: "web",
      providerType: "student",
      providerTypeLabel: "Student Freelancer",
      city: "Palapye",
      area: "BIUST / Remote BW-wide",
      startingPrice: 950,
      yearsExp: 2,
      responseTime: "~1 hr",
      availability: "Available today",
      idVerified: true,
      plan: "youth_pro",
      promoted: true,
      promotedUntil: "5 days left",
      bio: "Modern mobile-first websites for Botswana salons, guesthouses, tutors, and side hustles. Fast loading, WhatsApp order button, and easy to edit.",
      stats: { done: 24, inProgress: 2, notDone: 1 },
      services: [
        { name: "1-Page Hustle Landing Page", desc: "Mobile-ready + WhatsApp chat button + Google Maps", price: 950 },
        { name: "Full Business Website (4 Pages)", desc: "Home, Services, Gallery, Contact & SEO basics", price: 2400 },
        { name: "Website Refresh & Speed Fix", desc: "Modernize an outdated site for smartphones", price: 700 }
      ],
      experiences: [
        { period: "2024 – Present", title: "Freelance UI & Web Builder", detail: "Built 24 live sites for SMEs in Palapye, Serowe, and Gaborone." },
        { period: "2023 – Present", title: "BIUST Digital Media Club Lead", detail: "Workshops teaching youth HTML/CSS, Canva & online portfolios." }
      ],
      reviews: [
        {
          id: "rev_5",
          author: "Lorato B.",
          jobRef: "SB-1012 • 1-Page Hustle Landing Page",
          date: "2026-12-09",
          rating: 5,
          comment: "My baking page now gets WhatsApp orders every weekend! Neo sent previews on time and made revisions happily.",
          tags: ["Great communication", "On time", "Fair price"]
        }
      ]
    },
    {
      id: "prov_boitumelo",
      name: "Boitumelo Ratau",
      initials: "BR",
      avatarBg: "linear-gradient(135deg, #10b981, #047857)",
      skillTitle: "Maths Tutor (JCE, BGCSE & Year 1)",
      category: "tutoring",
      providerType: "part_time",
      providerTypeLabel: "Part-Time Pro",
      city: "Francistown",
      area: "Gerald Estates / Online",
      startingPrice: 120,
      yearsExp: 4,
      responseTime: "~30 mins",
      availability: "Weekdays & Saturdays",
      idVerified: true,
      plan: "youth_pro",
      promoted: false,
      bio: "Clear, patient step-by-step Mathematics coaching for Form 1–5 and first-year tertiary students. Past paper drills, algebra confidence, and exam prep.",
      stats: { done: 54, inProgress: 1, notDone: 2 },
      services: [
        { name: "1-on-1 Session (60 mins)", desc: "In-person (Francistown) or WhatsApp/Zoom online", price: 120 },
        { name: "Exam Crash Pack (4 Sessions)", desc: "Past papers, weak-topic repair & practice tests", price: 420 },
        { name: "Small Study Group (max 4)", desc: "Split the cost with classmates — per group hour", price: 240 }
      ],
      experiences: [
        { period: "2022 – Present", title: "Private Maths Tutor", detail: "Helped 35+ BGCSE learners jump at least 2 grade bands in 6 months." },
        { period: "2021 – 2022", title: "Peer Mentor — Mathematics Society", detail: "Weekly revision clinics for high school learners." }
      ],
      reviews: [
        {
          id: "rev_6",
          author: "Kagiso N.",
          jobRef: "SB-1008 • Exam Crash Pack (4 Sessions)",
          date: "2026-12-02",
          rating: 5,
          comment: "My little brother stopped fearing trigonometry after two lessons. Very calm and well prepared with past papers.",
          tags: ["Great communication", "On time"]
        }
      ]
    },
    {
      id: "prov_goitse",
      name: "Goitseone Puso",
      initials: "GP",
      avatarBg: "linear-gradient(135deg, #d97706, #b45309)",
      skillTitle: "Household Appliance Technician",
      category: "appliances",
      providerType: "technician",
      providerTypeLabel: "Independent Tech",
      city: "Molepolole",
      area: "Lewis / Gaborone West",
      startingPrice: 280,
      yearsExp: 6,
      responseTime: "~45 mins",
      availability: "Available tomorrow",
      idVerified: true,
      plan: "starter",
      promoted: false,
      bio: "Reliable repairs for fridges, washing machines, stoves, and microwaves. I tell you honestly if a repair makes sense before you spend on parts.",
      stats: { done: 39, inProgress: 2, notDone: 5 },
      services: [
        { name: "Fridge / Freezer Call-Out & Check", desc: "Gas pressure, thermostat & compressor inspection", price: 280 },
        { name: "Washing Machine Drain / Belt Fix", desc: "Labour for pump, hose, door seal or belt issues", price: 380 },
        { name: "Electric Stove / Oven Element", desc: "Plate or bake element diagnostics & swap", price: 320 }
      ],
      experiences: [
        { period: "2021 – Present", title: "Independent Appliance Repair Tech", detail: "Serves homes and lodges across Molepolole and Mogoditshane." },
        { period: "2019 – 2021", title: "Workshop Assistant, Gaborone Refrigeration Co.", detail: "Hands-on training with LG, Defy, Samsung, and Hisense units." }
      ],
      reviews: [
        {
          id: "rev_7",
          author: "Dineo M.",
          jobRef: "SB-0988 • Washing Machine Drain / Belt Fix",
          date: "2026-11-24",
          rating: 4,
          comment: "Fixed the washing machine drain pump in under an hour. Honest advice on how to clean the filter.",
          tags: ["Fair price", "Clean work"]
        }
      ]
    },
    {
      id: "prov_obakeng",
      name: "Obakeng Tiro",
      initials: "OT",
      avatarBg: "linear-gradient(135deg, #92400e, #451a03)",
      skillTitle: "Carpentry, Kitchens & Door Fitting",
      category: "carpentry",
      providerType: "apprentice",
      providerTypeLabel: "Apprentice",
      city: "Mochudi",
      area: "Boseja & Gaborone North",
      startingPrice: 350,
      yearsExp: 2,
      responseTime: "~1 hr",
      availability: "Available this week",
      idVerified: true,
      plan: "starter",
      promoted: false,
      bio: "Skilled young apprentice carpenter trained in door hanging, built-in wardrobes, shelf mounting, and wooden furniture restoration. Careful measurements guaranteed.",
      stats: { done: 18, inProgress: 1, notDone: 1 },
      services: [
        { name: "Interior Door Hanging & Lock Fit", desc: "Planed, aligned & latch fitted cleanly", price: 350 },
        { name: "Floating Shelves / TV Unit Mount", desc: "Measure, level & wall-anchor mounting", price: 290 },
        { name: "Kitchen Cupboard Hinge Repair", desc: "Fix sagging doors & replace damaged hinges", price: 260 }
      ],
      experiences: [
        { period: "2024 – Present", title: "Carpentry Apprentice (BQA Level 2)", detail: "Cabinetry, joinery, and safe power-tool finishing." },
        { period: "2023 – 2024", title: "Workshop Helper, Mochudi Timber Yard", detail: "Cutting, sanding, and assembling custom wardrobes." }
      ],
      reviews: [
        {
          id: "rev_8",
          author: "Tebogo L.",
          jobRef: "SB-1022 • Kitchen Cupboard Hinge Repair",
          date: "2026-12-12",
          rating: 5,
          comment: "For an apprentice, Obakeng's eye for detail is brilliant! Fixed 6 crooked cupboard doors and swept up all sawdust.",
          tags: ["Clean work", "Fair price", "On time"]
        }
      ]
    },
    {
      id: "prov_amantle",
      name: "Amantle Dube",
      initials: "AD",
      avatarBg: "linear-gradient(135deg, #ec4899, #9333ea)",
      skillTitle: "Event, Portrait & Product Photographer",
      category: "photography",
      providerType: "part_time",
      providerTypeLabel: "Part-Time Pro",
      city: "Maun",
      area: "Boseja / Delta Lodges",
      startingPrice: 550,
      yearsExp: 4,
      responseTime: "~35 mins",
      availability: "Booking weekends",
      idVerified: true,
      plan: "youth_pro",
      promoted: false,
      bio: "Warm, natural photography for graduations, birthdays, local brands, and lodges. Fast 48-hour gallery delivery so you can post right away.",
      stats: { done: 33, inProgress: 1, notDone: 1 },
      services: [
        { name: "Graduation / Portrait Mini-Shoot", desc: "1 hour, 20 edited HD photos delivered in 48 hrs", price: 550 },
        { name: "Small Business Product Pack", desc: "15 clean product shots ready for Instagram/WhatsApp", price: 750 },
        { name: "Event Coverage (3 Hours)", desc: "Birthdays, baby showers & community events", price: 1400 }
      ],
      experiences: [
        { period: "2022 – Present", title: "Freelance Photographer, Maun & Kasane", detail: "Covered 30+ graduations, brand shoots, and guesthouse listings." },
        { period: "2023", title: "Content Assistant, Okavango Craft Market", detail: "Product photography and social media reels for local artisans." }
      ],
      reviews: [
        {
          id: "rev_9",
          author: "Palesa G.",
          jobRef: "SB-1015 • Graduation / Portrait Mini-Shoot",
          date: "2026-12-08",
          rating: 5,
          comment: "Made me feel so comfortable in front of the camera and sent crisp, glowing edits the very next evening!",
          tags: ["Great communication", "On time"]
        }
      ]
    },
    {
      id: "prov_refilwe",
      name: "Refilwe Moeng",
      initials: "RM",
      avatarBg: "linear-gradient(135deg, #0284c7, #14b8a6)",
      skillTitle: "Full-Stack Tech & Printer Setup",
      category: "computers",
      providerType: "technician",
      providerTypeLabel: "Independent Tech",
      city: "Lobatse",
      area: "Woodhall & Town Centre",
      startingPrice: 220,
      yearsExp: 4,
      responseTime: "~50 mins",
      availability: "Available today",
      idVerified: true,
      plan: "business_pro",
      promoted: false,
      bio: "On-site computer repairs, Wi-Fi router setup, printer sharing, and small-office backups for Lobatse homes, churches, and clinics.",
      stats: { done: 29, inProgress: 0, notDone: 3 },
      services: [
        { name: "Wi-Fi & Mesh Dead-Zone Fix", desc: "Router tuning & range extension setup", price: 220 },
        { name: "Office Printer & Scanner Setup", desc: "Connect laptops & phones cleanly", price: 260 },
        { name: "PC Tune-up & Cloud Backup", desc: "Hardware dust clean + automatic backups", price: 320 }
      ],
      experiences: [
        { period: "2022 – Present", title: "Independent IT Support Specialist", detail: "Maintains laptops and networks for 12 small businesses in Lobatse." }
      ],
      reviews: [
        {
          id: "rev_10",
          author: "Bame R.",
          jobRef: "SB-0999 • Wi-Fi & Mesh Dead-Zone Fix",
          date: "2026-12-01",
          rating: 5,
          comment: "Finally got strong Wi-Fi in our back study room! Friendly, respectful, and tested every device before leaving.",
          tags: ["On time", "Clean work", "Fair price"]
        }
      ]
    },
    {
      id: "prov_tumelo",
      name: "Tumelo Nthebolang",
      initials: "TN",
      avatarBg: "linear-gradient(135deg, #475569, #0f172a)",
      skillTitle: "Smart CCTV & Gate Intercom Pro",
      category: "cctv",
      providerType: "contractor",
      providerTypeLabel: "Small Contractor",
      city: "Kasane",
      area: "Kazungula & Plateau",
      startingPrice: 700,
      yearsExp: 3,
      responseTime: "~1 hr",
      availability: "Available this week",
      idVerified: true,
      plan: "starter",
      promoted: false,
      bio: "Solar-friendly outdoor security cameras and wireless intercoms designed for Botswana heat and lodges where grid power isn't always stable.",
      stats: { done: 16, inProgress: 1, notDone: 0 },
      services: [
        { name: "Solar 4G Outdoor Camera Mount", desc: "Zero-trenching install with phone alerts", price: 700 },
        { name: "Gate Intercom & Chime Setup", desc: "Wired or wireless intercom installation", price: 850 }
      ],
      experiences: [
        { period: "2023 – Present", title: "Solar Security Installer", detail: "Equipped 10+ guesthouses and yards in Kasane with solar cameras." }
      ],
      reviews: []
    },
    {
      id: "prov_kagiso_t",
      name: "Tlotlo Mokotedi",
      initials: "TM",
      avatarBg: "linear-gradient(135deg, #059669, #0095da)",
      skillTitle: "Fridge, AC & Stove Quick Repairs",
      category: "appliances",
      providerType: "apprentice",
      providerTypeLabel: "Apprentice",
      city: "Serowe",
      area: "Newtown & Swaneng",
      startingPrice: 200,
      yearsExp: 2,
      responseTime: "~35 mins",
      availability: "Available today",
      idVerified: true,
      plan: "starter",
      promoted: false,
      bio: "Affordable home appliance checks supervised by a senior refrigeration mentor. Fast turnarounds for microwaves, kettles, fridges, and hotplates.",
      stats: { done: 14, inProgress: 1, notDone: 2 },
      services: [
        { name: "Small Appliance Repair", desc: "Microwave, iron, toaster or electric kettle check", price: 200 },
        { name: "Fridge Door Seal & Temp Fix", desc: "Improve cooling and save prepaid electricity units", price: 300 }
      ],
      experiences: [
        { period: "2024 – Present", title: "Apprentice — Refrigeration & Electrical", detail: "Completed 14 household repairs with mentor sign-off." }
      ],
      reviews: []
    }
  ],

  /* Pre-seeded bookings for the active consumer so they can immediately test
     ALL THREE states of the exclusive verified review system:
     1) Completed & UNREVIEWED -> Review UNLOCKED!
     2) In Progress -> Mark Work Done (unlocks review) OR Mark Not Done (updates stat bar!)
     3) Requested -> Pending start */
  bookings: [
    {
      id: "SB-1042",
      consumerId: "cust_lesego",
      consumerName: "Lesego Molefe",
      providerId: "prov_kabelo",
      serviceName: "Diagnostic & Virus Cleanup",
      price: 200,
      date: "2026-12-18",
      location: "Gaborone • Extension 10",
      notes: "HP Pavilion running very slow after downloading school PDFs.",
      status: "completed",
      reviewed: false,
      createdAt: "2026-12-16"
    },
    {
      id: "SB-1048",
      consumerId: "cust_lesego",
      consumerName: "Lesego Molefe",
      providerId: "prov_obakeng",
      serviceName: "Floating Shelves / TV Unit Mount",
      price: 290,
      date: "2026-12-23",
      location: "Gaborone North",
      notes: "Need two wooden shelves mounted neatly above desk.",
      status: "in_progress",
      reviewed: false,
      createdAt: "2026-12-21"
    },
    {
      id: "SB-1051",
      consumerId: "cust_lesego",
      consumerName: "Lesego Molefe",
      providerId: "prov_boitumelo",
      serviceName: "1-on-1 Session (60 mins)",
      price: 120,
      date: "2026-12-26",
      location: "Online (Zoom / WhatsApp)",
      notes: "Help younger cousin with quadratic equations before January tests.",
      status: "requested",
      reviewed: false,
      createdAt: "2026-12-22"
    }
  ],

  /* Default Provider Studio account (linked to a live provider in marketplace!) */
  myProviderId: "prov_kabelo",

  studioAnalytics: {
    viewsWeek: [24, 38, 42, 31, 56, 68, 49],
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    profileViews: 308,
    quoteClicks: 44,
    conversionRate: 36
  }
};
