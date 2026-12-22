export type TrackCategory =
  | "All"
  | "IT Support"
  | "Networking"
  | "Cybersecurity"
  | "Ethical Hacking";

export interface CurriculumCard {
  id: string;
  track: Exclude<TrackCategory, "All">;
  title: string;
  shortDesc: string;
  duration: string;
  labs: string;
  image: string;
  imageLight: string;
  programId: string;
}

export const HOME_CURRICULUM_CARDS: CurriculumCard[] = [
  {
    id: "ccst-it-support",
    track: "IT Support",
    title: "Cisco Certified Support Technician",
    shortDesc: "Kickstart your IT career with a Cisco-recognized certification.",
    duration: "12 Weeks",
    labs: "72 Hours · 2-Wk Practicum",
    image: "/images/ref/krY3qpu26A0LsQP0Nn6ilnq45c.jpeg",
    imageLight: "/images/generated/light/ccst-it-support-light.jpg",
    programId: "it-support",
  },
  {
    id: "networking-basics",
    track: "Networking",
    title: "Networking Basics",
    shortDesc: "Learn the core concepts of networks, devices, and protocols.",
    duration: "4 Weeks",
    labs: "13 Labs",
    image: "/images/generated/networking-basics-clean.jpg",
    imageLight: "/images/generated/light/networking-basics-light.jpg",
    programId: "networking",
  },
  {
    id: "network-devices-config",
    track: "Networking",
    title: "Network Devices & Config",
    shortDesc: "Hands-on training to set up and manage network devices.",
    duration: "4 Weeks",
    labs: "19 Labs",
    image: "/images/generated/network-devices-clean.jpg",
    imageLight: "/images/generated/light/network-devices-light.jpg",
    programId: "networking",
  },
  {
    id: "network-addressing",
    track: "Networking",
    title: "Network Addressing",
    shortDesc: "Understand IP addressing and how it powers connectivity.",
    duration: "4 Weeks",
    labs: "8 Labs",
    image: "/images/ref/LZ2LeYAvCSQoYghYgcfv08DtkTo.jpg",
    imageLight: "/images/generated/light/network-addressing-light.jpg",
    programId: "networking",
  },
  {
    id: "network-support-security",
    track: "Networking",
    title: "Network Support & Security",
    shortDesc: "Build skills to support and secure modern networks.",
    duration: "4 Weeks",
    labs: "16 Labs",
    image: "/images/ref/mMtMF8cdWmadRARETCSvtQCsyM.jpg",
    imageLight: "/images/generated/light/network-support-light.jpg",
    programId: "networking",
  },
  {
    id: "intro-cybersecurity",
    track: "Cybersecurity",
    title: "Introduction to Cybersecurity",
    shortDesc: "Get started with the fundamentals of cybersecurity.",
    duration: "1 Week",
    labs: "7 Labs",
    image: "/images/ref/kll3WDkvrLu4ZiJL27KL0f2btA.jpg",
    imageLight: "/images/generated/light/intro-cyber-light.jpg",
    programId: "cybersecurity",
  },
  {
    id: "endpoint-security",
    track: "Cybersecurity",
    title: "Endpoint Security",
    shortDesc: "Protect devices and ensure data confidentiality.",
    duration: "6 Weeks",
    labs: "31 Labs",
    image: "/images/ref/SWL9QtZDqwJc0yKNSlBFbul8UM.jpg",
    imageLight: "/images/generated/light/endpoint-security-light.jpg",
    programId: "cybersecurity",
  },
  {
    id: "network-defense",
    track: "Cybersecurity",
    title: "Network Defense",
    shortDesc: "Defend networks and monitor against cyber threats.",
    duration: "6 Weeks",
    labs: "29 Labs",
    image: "/images/ref/ZyI6eyrIVbE8rmeqPsnOS42doAs.jpg",
    imageLight: "/images/generated/light/network-defense-light.jpg",
    programId: "cybersecurity",
  },
  {
    id: "cyber-threat-management",
    track: "Cybersecurity",
    title: "Cyber Threat Management",
    shortDesc: "Manage risks and respond to cyber threats effectively.",
    duration: "6 Weeks",
    labs: "16 Labs",
    image: "/images/generated/cyber-threat-clean.jpg",
    imageLight: "/images/generated/light/cyber-threat-light.jpg",
    programId: "cybersecurity",
  },
  {
    id: "red-team-ethical-hacking",
    track: "Ethical Hacking",
    title: "Red Team – Ethical Hacking & Pen Testing",
    shortDesc:
      "Gain hands-on skills in ethical hacking and vulnerability testing.",
    duration: "12 Weeks",
    labs: "34 Labs",
    image: "/images/ref/QX4p7rxvU7a8Y42KFC80vBGI6A.jpg",
    imageLight: "/images/generated/light/red-team-light.jpg",
    programId: "red-team",
  },
];

export interface ProgramModule {
  id: string;
  title: string;
  description: string;
  topics: string[];
  duration: string;
  labs: string;
  deliveryFormat: string;
  careerOutcome: string;
  certification: string;
  prerequisites: string;
  startDate: string;
  image: string;
  imageLight: string;
}

export interface FullProgram {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  summary: string;
  credential: string;
  heroImage: string;
  heroImageLight: string;
  totalDuration?: string;
  totalHours?: string;
  practicum?: string;
  modality?: string;
  startDates?: string[];
  skillsMastered?: { title: string; detail: string }[];
  modules: ProgramModule[];
}

export const FULL_PROGRAMS: FullProgram[] = [
  {
    id: "it-support",
    code: "01",
    title: "IT Support Specialist Program",
    shortTitle: "IT Support Specialist",
    summary:
      "Prepare for a career in IT with a Cisco-recognized certification. Gain the skills, experience, and confidence to step into your first IT support role.",
    credential: "Cisco Certified Support Technician – IT Support",
    heroImage: "/images/ref/wS0KvoSRezFh0uTKbX9uremz2jo.jpg",
    heroImageLight: "/images/ref/wS0KvoSRezFh0uTKbX9uremz2jo.jpg",
    totalDuration: "12 weeks",
    totalHours: "72 Hours",
    practicum: "2 weeks",
    modality: "In Class",
    startDates: [
      "October 1st, 2025",
      "October 20th, 2025",
      "November 10th, 2025",
      "December 1st, 2025",
    ],
    skillsMastered: [
      {
        title: "Hardware & Operating Systems",
        detail:
          "Troubleshoot devices, install and configure Windows, Linux, and macOS.",
      },
      {
        title: "Networking & Security",
        detail:
          "Build and support networks, manage IP/DNS, and apply cybersecurity basics.",
      },
      {
        title: "Help Desk Support",
        detail: "Manage tickets, assist users, and explain solutions clearly.",
      },
      {
        title: "Professional Tools & Data",
        detail:
          "Use remote support tools, back up data, and restore systems.",
      },
    ],
    modules: [
      {
        id: "ccst-it-support-core",
        title: "Cisco Certified Support Technician Program",
        description:
          "Comprehensive hands-on preparation covering hardware, OS administration, help desk operations, remote tools, networking fundamentals, and a 2-week practicum.",
        topics: [
          "Hardware & Operating Systems",
          "Networking & Security",
          "Help Desk Support",
          "Professional Tools & Data",
        ],
        duration: "12 weeks",
        labs: "72 Hours · 2-week Practicum",
        deliveryFormat: "In Class",
        careerOutcome:
          "Prepares you for IT Support Specialist, Help Desk, and Technical Support roles.",
        certification: "Cisco Certified Support Technician – IT Support",
        prerequisites: "No prior IT experience required",
        startDate: "Oct 1, Oct 20, Nov 10, Dec 1, 2025",
        image: "/images/ref/krY3qpu26A0LsQP0Nn6ilnq45c.jpeg",
        imageLight: "/images/generated/light/ccst-it-support-light.jpg",
      },
    ],
  },
  {
    id: "networking",
    code: "02",
    title: "Network Technician Program",
    shortTitle: "Network Technician",
    summary:
      "Network Technician program prepares individuals for entry-level networking careers by delivering foundational training in networking basics, networking devices and initial configuration, network addressing and basic troubleshooting, and network support & security.",
    credential: "Cisco Certified Support Technician (CCST) Networking",
    heroImage: "/images/ref/ywvac7Z9I9H827SE6QRtlZjFD4.jpg",
    heroImageLight: "/images/generated/light/networking-basics-light.jpg",
    totalDuration: "4 modules × 4 weeks",
    totalHours: "56 Labs Total",
    modality: "In-class",
    modules: [
      {
        id: "networking-basics",
        title: "Networking Basics",
        description:
          "Gain a strong foundation in computer networking. This course introduces essential concepts such as devices, media, and protocols. You’ll learn how data moves across a network, practice configuring devices for connectivity, and explore the key applications and protocols that power today’s digital world.",
        topics: [
          "IPv4 Addressing",
          "Network Media",
          "Application-Layer Services",
          "Protocols",
        ],
        duration: "4 weeks",
        labs: "13 Labs",
        deliveryFormat: "In-class",
        careerOutcome:
          "Prepares you for IT Support, Help Desk, or Junior Network Technician roles.",
        certification: "Cisco Certified Support Technician (CCST) Networking",
        prerequisites:
          "CompTIA A+ or Cisco Certified Support Technician (CCST)-IT Support",
        startDate: "Oct 2025, Nov 2025, Dec 2025",
        image: "/images/generated/networking-basics-clean.jpg",
        imageLight: "/images/generated/light/networking-basics-light.jpg",
      },
      {
        id: "network-devices-config",
        title: "Network Devices & Config",
        description:
          "This course introduces the essentials of network devices and their configuration. You will explore cloud and virtualization basics, learn to provide IP addresses manually and automatically, and practice building small networks. By the end, you’ll be able to configure Cisco devices and test connectivity effectively.",
        topics: [
          "Cisco IOS & Device Setup",
          "DHCP & IP Addressing",
          "Transport Layer Protocols",
          "Binary Systems",
        ],
        duration: "4 weeks",
        labs: "19 Labs",
        deliveryFormat: "In-class",
        careerOutcome:
          "Prepares you for IT Support, Help Desk, or Junior Network Technician roles.",
        certification: "Cisco Certified Support Technician (CCST) Networking",
        prerequisites:
          "CompTIA A+ or Cisco Certified Support Technician (CCST)-IT Support",
        startDate: "Oct 2025, Nov 2025, Dec 2025",
        image: "/images/generated/network-devices-clean.jpg",
        imageLight: "/images/generated/light/network-devices-light.jpg",
      },
      {
        id: "network-addressing",
        title: "Network Addressing",
        description:
          "This course explores key concepts for Internet Protocol (IP) addressing and basic troubleshooting. You’ll learn how the physical, data link, and network layers work together for connectivity, understand how IP addresses are assigned, and practice troubleshooting to keep networks running smoothly.",
        topics: [
          "Cisco Routers",
          "Copper & Fiber Cabling",
          "Troubleshooting",
          "Cisco Switches",
        ],
        duration: "4 weeks",
        labs: "8 Labs",
        deliveryFormat: "In-class",
        careerOutcome:
          "Prepares you for IT Support, Help Desk, or Junior Network Technician roles.",
        certification: "Cisco Certified Support Technician (CCST) Networking",
        prerequisites:
          "CompTIA A+ or Cisco Certified Support Technician (CCST)-IT Support",
        startDate: "Oct 2025, Nov 2025, Dec 2025",
        image: "/images/ref/LZ2LeYAvCSQoYghYgcfv08DtkTo.jpg",
        imageLight: "/images/generated/light/network-addressing-light.jpg",
      },
      {
        id: "network-support-security",
        title: "Network Support & Security",
        description:
          "This course teaches you how to support endpoints, networks, and users by diagnosing and documenting problems. You’ll also work as part of a help desk team to troubleshoot networks and endpoints, and learn how to remotely support users and access networks.",
        topics: [
          "Documentation",
          "Support",
          "Application Layer Services",
          "Endpoint Devices",
        ],
        duration: "4 weeks",
        labs: "16 Labs",
        deliveryFormat: "In-class",
        careerOutcome:
          "Prepares you for IT Support, Help Desk, or Junior Network Technician roles.",
        certification: "Cisco Certified Support Technician (CCST) Networking",
        prerequisites:
          "CompTIA A+ or Cisco Certified Support Technician (CCST)-IT Support",
        startDate: "Oct 2025, Nov 2025, Dec 2025",
        image: "/images/ref/mMtMF8cdWmadRARETCSvtQCsyM.jpg",
        imageLight: "/images/generated/light/network-support-light.jpg",
      },
    ],
  },
  {
    id: "cybersecurity",
    code: "03",
    title: "Cybersecurity Analyst Program",
    shortTitle: "Cybersecurity Analyst",
    summary:
      "Cybersecurity Analyst Program prepares you for the entry-level Cisco Certified Support Technician (CCST) Cybersecurity certification and entry-level cybersecurity positions such as Cybersecurity Technician or Junior Cybersecurity Analyst. Learn vital skills like threat intelligence, network security, and risk management to protect yourself and organizations from cyber attacks.",
    credential: "Cisco Certified Support Technician – Cybersecurity",
    heroImage: "/images/ref/7m1ZTGGyLr0pZEZ5z7YpB2IMnLI.jpg",
    heroImageLight: "/images/generated/light/network-defense-light.jpg",
    totalDuration: "4 progressive modules",
    totalHours: "83 Labs Total",
    modality: "In-class",
    modules: [
      {
        id: "intro-cybersecurity",
        title: "Introduction to Cybersecurity",
        description:
          "This introductory course takes you inside the world of cybersecurity. You will learn cybersecurity basics to protect your personal digital life and gain insights into the biggest security challenges companies, governments, and educational institutions face today.",
        topics: [
          "Threat Detection",
          "Privacy and Data Confidentiality",
          "Cybersecurity Best Practices",
          "Secure use of Digital Tools",
        ],
        duration: "1 week",
        labs: "7 Labs",
        deliveryFormat: "In-class",
        careerOutcome:
          "Prepares you for entry-level cybersecurity awareness and IT support roles.",
        certification:
          "Certificate of Completion – Introduction to Cybersecurity",
        prerequisites: "No prior IT experience required",
        startDate: "Oct 2025, Nov 2025, Dec 2025",
        image: "/images/ref/kll3WDkvrLu4ZiJL27KL0f2btA.jpg",
        imageLight: "/images/generated/light/intro-cyber-light.jpg",
      },
      {
        id: "endpoint-security",
        title: "Endpoint Security",
        description:
          "In this course, you will learn how to assess networks, operating systems, and endpoints for vulnerabilities, and how to secure them. You’ll also gain skills to maintain the integrity, confidentiality, and availability of data across different environments.",
        topics: [
          "Anti-Malware Protection",
          "System & Endpoint Protection",
          "Wireless & Mobile Device Security",
          "Application Security",
        ],
        duration: "6 weeks",
        labs: "31 Labs",
        deliveryFormat: "In-class",
        careerOutcome:
          "Prepares you for roles in IT Security, Endpoint Support, and Junior Security Analyst positions.",
        certification: "Certificate of Completion – Endpoint Security",
        prerequisites: "Basic networking knowledge or CompTIA A+ recommended",
        startDate: "Oct 2025, Nov 2025, Dec 2025",
        image: "/images/ref/SWL9QtZDqwJc0yKNSlBFbul8UM.jpg",
        imageLight: "/images/generated/light/endpoint-security-light.jpg",
      },
      {
        id: "network-defense",
        title: "Network Defense",
        description:
          "This course teaches how to monitor networks, evaluate security alerts, and apply layered defense strategies. You’ll learn the tools and techniques used to protect systems, including access control, firewalls, cloud security, and cryptography, to defend against attacks and respond quickly to threats.",
        topics: [
          "Firewalls & Access Controls",
          "Cryptography & Hashing",
          "Cloud & Application Security",
          "Network Hardening & Logs",
        ],
        duration: "6 weeks",
        labs: "29 Labs",
        deliveryFormat: "In-class",
        careerOutcome:
          "Prepares you for roles such as Network Security Specialist, SOC Analyst, or Junior Cyber Defense Engineer.",
        certification: "Certificate of Completion – Network Defense",
        prerequisites:
          "Basic knowledge of networking and security fundamentals recommended",
        startDate: "Oct 2025, Nov 2025, Dec 2025",
        image: "/images/ref/ZyI6eyrIVbE8rmeqPsnOS42doAs.jpg",
        imageLight: "/images/generated/light/network-defense-light.jpg",
      },
      {
        id: "cyber-threat-management",
        title: "Cyber Threat Management",
        description:
          "This course introduces governance and threat management in cybersecurity. You’ll learn to develop security policies, assess risks, and respond to incidents, ensuring compliance with ethical, legal, and regulatory frameworks.",
        topics: [
          "Incident Response & Disaster Recovery",
          "Risk Assessment & Management",
          "Threat Intelligence & Security Controls",
          "Governance & Compliance",
        ],
        duration: "6 weeks",
        labs: "16 Labs",
        deliveryFormat: "In-class",
        careerOutcome:
          "Prepares you for roles such as Threat Analyst, Risk Manager, or Junior Incident Response Specialist.",
        certification: "Certificate of Completion – Cyber Threat Management",
        prerequisites:
          "Basic networking or cybersecurity knowledge recommended",
        startDate: "Oct 2025, Nov 2025, Dec 2025",
        image: "/images/generated/cyber-threat-clean.jpg",
        imageLight: "/images/generated/light/cyber-threat-light.jpg",
      },
    ],
  },
  {
    id: "red-team",
    code: "04",
    title: "Red Team – Ethical Hacking & Penetration Testing",
    shortTitle: "Red Team & Ethical Hacking",
    summary:
      "This program equips you with advanced cybersecurity skills to identify, exploit, and secure vulnerabilities across networks, applications, and systems. You’ll practice penetration testing, ethical hacking, and threat simulations using industry-standard tools to prepare for real-world security challenges.",
    credential: "Cisco Certificate in Ethical Hacking",
    heroImage: "/images/ref/yJTp6mgYJi2jZBX2LNFQjQ8Bzg.jpg",
    heroImageLight: "/images/generated/light/red-team-light.jpg",
    totalDuration: "12 weeks",
    totalHours: "34 Labs",
    modality: "In-class",
    modules: [
      {
        id: "red-team-core",
        title: "Red Team – Ethical Hacking & Pen Testing",
        description:
          "Gain hands-on skills in offensive security to identify and exploit vulnerabilities. Through labs and projects, you’ll practice penetration testing, social engineering, malware analysis, and digital forensics using industry-standard tools.",
        topics: [
          "Penetration Testing",
          "Vulnerability Assessment",
          "Social Engineering",
          "Digital Forensics",
        ],
        duration: "12 weeks",
        labs: "34 Labs",
        deliveryFormat: "In-class",
        careerOutcome:
          "Prepares you for roles such as Penetration Tester, SOC Analyst, or Security Engineer.",
        certification: "Cisco Certificate in Ethical Hacking",
        prerequisites:
          "Basic networking or cybersecurity knowledge recommended",
        startDate: "Oct 2025, Nov 2025, Dec 2025",
        image: "/images/ref/QX4p7rxvU7a8Y42KFC80vBGI6A.jpg",
        imageLight: "/images/generated/light/red-team-light.jpg",
      },
    ],
  },
];
