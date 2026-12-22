export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export const TERMS_SECTIONS: LegalSection[] = [
  {
    heading: "1. Our Services",
    paragraphs: [
      "IT Solutions & Managed Services – consulting, cloud and network support, cybersecurity, and ongoing technology management.",
      "Academy Programs – online and in-person training, workshops, and career development. Content includes hands-on labs, quizzes, and preparation for Cisco, CompTIA, and other certifications. Instruction and internships are available only to certification students.",
      "Career Support – post-completion services such as resume building, LinkedIn optimization, and interview preparation, which support career readiness but do not guarantee employment.",
    ],
  },
  {
    heading: "2. Eligibility",
    bullets: [
      "Open to learners of all ages and backgrounds.",
      "DIVERTEK provides laptops, internet, and software for training. Participants may use their own devices if suitable and virus-free.",
      "By enrolling or using our services, you confirm your authority to agree to these Terms.",
    ],
  },
  {
    heading: "3. Your Responsibilities",
    bullets: [
      "Provide accurate information during registration and payment.",
      "Use DIVERTEK services in a lawful and respectful manner.",
      "Please refrain from attempting to hack, misuse, or disrupt our systems.",
      "Maintain a respectful learning environment.",
    ],
  },
  {
    heading: "4. Payment Terms",
    bullets: [
      "Fees for services and programs can be paid in full or through approved installment plans as specified at the time of enrollment.",
      "Prices are set at the time of enrollment and may change with prior notice.",
      "DIVERTEK uses secure third-party payment processors.",
      "Refunds and cancellations follow the policy provided at enrollment.",
    ],
  },
  {
    heading: "5. Content Use",
    bullets: [
      "All DIVERTEK content is protected by intellectual property laws.",
      "Users receive a limited, non-transferable license for personal or internal use only.",
      "Please refrain from copying, distributing, or modifying materials without permission.",
    ],
  },
  {
    heading: "6. Third-Party Services",
    paragraphs: [
      "Some services rely on trusted third-party providers (e.g., payment gateways, learning systems). DIVERTEK is not responsible for their availability or practices.",
    ],
  },
  {
    heading: "7. Liability & Disclaimer",
    bullets: [
      "Services are provided “as is” without guarantee of uninterrupted access, specific results, or error-free performance.",
      "Career support services are included but do not guarantee certification, employment, or job placement.",
      "DIVERTEK is not liable for indirect damages, data loss, or business interruptions.",
    ],
  },
  {
    heading: "8. Termination",
    paragraphs: ["DIVERTEK may suspend or terminate services if a user:"],
    bullets: [
      "Violates these Terms.",
      "Misuses platforms or engages in unlawful activity.",
      "Notice will be provided whenever possible unless urgent action is required.",
    ],
  },
  {
    heading: "9. Updates",
    paragraphs: [
      "These Terms may be updated to reflect changes in practice or law. Updates will be posted with a new “Last Updated” date. Continued use means acceptance of the revised Terms.",
    ],
  },
  {
    heading: "10. Contact Us",
    paragraphs: [
      "If you have any questions about these Terms, please contact us at info@divertek.ca.",
    ],
  },
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    heading: "Information We Collect",
    paragraphs: ["When you visit our website, we may collect:"],
    bullets: [
      "Usage data such as your IP address, browser type, device information, and pages viewed.",
      "Cookies and tracking technologies, which help us improve website functionality, performance, and user experience.",
      "Information you provide directly, such as when you contact us through forms or subscribe to updates.",
    ],
  },
  {
    heading: "How We Use Your Information",
    paragraphs: [
      "We may use the information we collect from you for various purposes, including:",
    ],
    bullets: [
      "Provide, operate, and improve our website.",
      "Analyze site traffic and usage trends.",
      "Remember your preferences and enhance your browsing experience.",
      "Respond to inquiries and provide customer support.",
    ],
  },
  {
    heading: "Data Security",
    paragraphs: [
      "We do not sell or rent your personal information to third parties. We take reasonable technical and organizational measures to protect your personal information against unauthorized access, use, or disclosure.",
    ],
  },
  {
    heading: "Third-Party Services",
    paragraphs: [
      "We may use third-party tools (such as analytics services) that collect non-identifiable information to help us understand website usage and improve our services.",
    ],
  },
  {
    heading: "Cookies",
    bullets: [
      "Ensure essential site functionality.",
      "Measure website performance.",
      "Personalize content and remember your preferences.",
      "You may manage or disable cookies in your browser settings. Please note, some features of the website may not function correctly without cookies.",
    ],
  },
  {
    heading: "Your Rights",
    paragraphs: ["Depending on your location, you may have rights to:"],
    bullets: [
      "Access the personal data we hold about you.",
      "Request corrections or updates.",
      "Request deletion of your data (subject to applicable laws).",
      "Withdraw consent for certain types of data processing.",
    ],
  },
  {
    heading: "Updates to This Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated “Last Updated” date.",
    ],
  },
  {
    heading: "Contact Us",
    paragraphs: [
      "To exercise your rights or ask questions about this Privacy Policy, please contact us at info@divertek.ca.",
    ],
  },
];

export const COOKIE_SECTIONS: LegalSection[] = [
  {
    heading: "How We Use Cookies",
    paragraphs: ["We use cookies and similar technologies for:"],
    bullets: [
      "Essential Cookies — Required for website functionality (e.g., login, security, payments). Cannot be disabled.",
      "Performance & Analytics Cookies — Provide insights into site usage (e.g., Google Analytics) to improve speed, navigation, and content.",
      "Functional Cookies — Remember preferences (e.g., language, location) for a more personalized experience.",
      "Marketing & Advertising Cookies — Track browsing behavior to deliver relevant promotions and content.",
    ],
  },
  {
    heading: "Your Choices & Control",
    paragraphs: [
      "You can manage or disable cookies in your browser settings. Please note: essential cookies are required for the site to function, and blocking other cookies may reduce functionality.",
    ],
    bullets: [
      "Google Chrome",
      "Mozilla Firefox",
      "Safari",
      "Microsoft Edge",
    ],
  },
  {
    heading: "Third-Party Cookies",
    paragraphs: [
      "Some cookies are set by trusted third-party providers, such as Google Analytics, to help us measure performance and improve our services. These providers may have their own cookie policies.",
    ],
  },
  {
    heading: "Contact Us",
    paragraphs: [
      "For questions about this Cookies Policy, please contact us at info@divertek.ca.",
    ],
  },
];
