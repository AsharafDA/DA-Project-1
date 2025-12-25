import { Code, Building2, Cloud, Brain, Cpu, TrendingUp } from "lucide-react";

export const products = [
  {
    id: "ihm",
    name: "IHM",
    fullName: "Intelligent Hospital Management",
    description:
      "A powerful, cloud-based platform transforming healthcare administration. HMS simplifies patient registration, in/outpatient management, EMR, billing, OT coordination, pharmacy, and lab operations.",
    icon: Code,
    tags: ["Patient Registration", "EMR", "Billing", "Real-time Analytics"],
    color: "from-violet-300 to-violet-700",
    badge: "Enterprise",
    features: [
      "Custom Web Applications",
      "Progressive Web Apps (PWA)",
      "Native iOS & Android Apps",
      "Cross-platform Development",
      "E-commerce Solutions",
      "Dashboard & Analytics Platforms",
    ],
    benefits: [
      "Responsive design for all devices",
      "Secure and scalable architecture",
      "Fast loading and optimized performance",
      "Intuitive user experience",
    ],
    image:
      "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&h=400&fit=crop",
  },

  {
    id: "ilm",
    name: "ILM",
    fullName: "Intelligent Learning Management",
    description:
      "A complete digital suite for schools and colleges, managing admissions, student/faculty records, lesson plans, attendance, exams, library, transportation, hostel, and fee collection.",
    icon: Building2,
    tags: ["Admissions", "Attendance", "Exams", "Fee Collection"],
    color: "from-violet-300 to-violet-700",
    badge: "Enterprise",
    features: [
      "Custom Web Applications",
      "Progressive Web Apps (PWA)",
      "Native iOS & Android Apps",
      "Cross-platform Development",
      "E-commerce Solutions",
      "Dashboard & Analytics Platforms",
    ],
    benefits: [
      "Responsive design for all devices",
      "Secure and scalable architecture",
      "Fast loading and optimized performance",
      "Intuitive user experience",
    ],
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop",
  },

  {
    id: "motosuite",
    name: "MotoSuite ERP",
    fullName: "Automobile Service Center ERP",
    description:
      "An ERP system designed for vehicle service centers, streamlining job card creation, technician management, inventory control, and customer interactions with AI-based vehicle scratch detection.",
    icon: Code,
    tags: ["Job Cards", "Inventory", "AI Detection", "Mobile Apps"],
    color: "from-violet-300 to-violet-700",
    badge: "Enterprise",
    features: [
      "Custom Web Applications",
      "Progressive Web Apps (PWA)",
      "Native iOS & Android Apps",
      "Cross-platform Development",
      "E-commerce Solutions",
      "Dashboard & Analytics Platforms",
    ],
    benefits: [
      "Responsive design for all devices",
      "Secure and scalable architecture",
      "Fast loading and optimized performance",
      "Intuitive user experience",
    ],
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=400&fit=crop",
  },
  {
    id: "pilgrim360",
    name: "Pilgrim360",
    fullName: "Connecting all Hajj & Umrah operation",
    description:
      "A complete digital suite for Umrah agents, simplifying batch creation, package management, and pilgrim registration with AI-powered passport scanning and photo capture.",
    icon: Code,
    tags: [
      "Batch Creation",
      "AI Passport Scan",
      "Visa Tracking",
      "Finance Management",
    ],
    color: "from-violet-300 to-violet-700",
    badge: "Enterprise",
    features: [
      "Custom Web Applications",
      "Progressive Web Apps (PWA)",
      "Native iOS & Android Apps",
      "Cross-platform Development",
      "E-commerce Solutions",
      "Dashboard & Analytics Platforms",
    ],
    benefits: [
      "Responsive design for all devices",
      "Secure and scalable architecture",
      "Fast loading and optimized performance",
      "Intuitive user experience",
    ],
    image:
      "https://images.unsplash.com/photo-1564769625905-50e93615e769?w=600&h=400&fit=crop",
  },
];

export type Service = (typeof products)[0];
