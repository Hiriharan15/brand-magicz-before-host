export interface JobOpening {
  id: string;
  title: string;
  type: string;
  location: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  workTiming: string;
  essentialData: string[];
}

export const jobOpenings: JobOpening[] = [
  {
    id: "rd-intern",
    title: "Research & Development Intern",
    type: "Internship",
    location: "Remote",
    description: "Work on market and business research and development projects. Analyze data, find insights, and create strategies that drive real business impact.",
    requirements: [
      "Basic knowledge of tools",
      "Basics of content principles",
      "Skilled in content ideation"
    ],
    responsibilities: [
      "Work on market and business research and development projects",
      "Analyze data, find insights, and create strategies that drive real business impact",
      "Innovate today, impact tomorrow - help shape strategic brand decisions"
    ],
    workTiming: "Remote Work (Flexible Hours)",
    essentialData: [
      "Real-World Experience",
      "Mentorship Program",
      "Certificate upon completion",
      "Stipend: Performance Based"
    ]
  },
  {
    id: "graphic-designer-intern",
    title: "Graphic Designer Intern",
    type: "Internship",
    location: "Remote / Hybrid",
    description: "Join our creative team to craft stunning visual identities and digital assets for premium brands.",
    requirements: [
      "Proficiency in Adobe Creative Suite (Photoshop, Illustrator)",
      "Strong understanding of typography and color theory",
      "Portfolio demonstrating modern design aesthetics",
      "Ability to work in a fast-paced environment"
    ],
    responsibilities: [
      "Create high-end social media graphics and marketing collateral",
      "Develop unique brand identities and logo concepts",
      "Collaborate with the content team for visual storytelling",
      "Maintain consistent brand aesthetics across all platforms"
    ],
    workTiming: "10:00 AM - 6:00 PM (Mon-Sat)",
    essentialData: ["Stipend: Performance Based", "Duration: 3-6 Months", "Certificate upon completion"]
  },
  {
    id: "video-editor-intern",
    title: "Video Editor Intern",
    type: "Internship",
    location: "Remote / Hybrid",
    description: "Help us create viral-ready content and cinematic brand stories.",
    requirements: [
      "Experience with Premiere Pro or After Effects",
      "Knowledge of transitions, VFX, and sound design",
      "Understanding of short-form content trends (Reels, TikTok)",
      "Attention to detail and narrative flow"
    ],
    responsibilities: [
      "Edit high-engagement Reels and short-form video content",
      "Implement advanced transitions and motion graphics",
      "Color grading and audio synchronization",
      "Stay updated with viral video trends and formats"
    ],
    workTiming: "10:00 AM - 6:00 PM (Mon-Sat)",
    essentialData: ["Stipend: Performance Based", "Duration: 3-6 Months", "Letter of Recommendation"]
  },
  {
    id: "content-writer-intern",
    title: "Content Writer Intern",
    type: "Internship",
    location: "Remote",
    description: "Develop compelling narratives and high-conversion copy for various digital platforms.",
    requirements: [
      "Excellent command of English (written and verbal)",
      "Ability to write in different brand voices",
      "Basic understanding of SEO principles",
      "Strong research skills"
    ],
    responsibilities: [
      "Write high-conversion copy for social media and websites",
      "Draft engaging blogs and newsletters",
      "Create scripts for video content and ads",
      "Proofread and edit content for brand consistency"
    ],
    workTiming: "10:00 AM - 6:00 PM (Mon-Sat)",
    essentialData: ["Stipend: Performance Based", "Duration: 3 Months", "Flexible working hours"]
  },
  {
    id: "social-media-intern",
    title: "Social Media Intern",
    type: "Internship",
    location: "Remote",
    description: "Manage and grow brand communities while staying ahead of digital trends.",
    requirements: [
      "Active presence on major social platforms",
      "Creative thinking for content ideas",
      "Basic knowledge of social media analytics",
      "Strong communication and engagement skills"
    ],
    responsibilities: [
      "Manage social media calendars and posting schedules",
      "Engage with communities and handle direct messages",
      "Research trending hashtags and audio",
      "Report on weekly engagement and growth metrics"
    ],
    workTiming: "10:00 AM - 6:00 PM (Mon-Sat)",
    essentialData: ["Stipend: Performance Based", "Duration: 3-6 Months", "Direct mentorship"]
  },
  {
    id: "telecaller-executive",
    title: "Telecaller Executive",
    type: "Full-time / Part-time",
    location: "On-site / Hybrid",
    description: "Drive lead generation and maintain professional relationships with prospective clients.",
    requirements: [
      "Excellent communication and persuasion skills",
      "Previous experience in tele-sales or customer service is a plus",
      "Ability to handle objections professionally",
      "Basic CRM knowledge"
    ],
    responsibilities: [
      "Outbound calling to potential leads and prospects",
      "Explaining brand services and setting up discovery calls",
      "Maintaining a database of leads and follow-up status",
      "Achieving weekly and monthly conversion targets"
    ],
    workTiming: "10:00 AM - 6:30 PM (Mon-Sat)",
    essentialData: ["Competitive Salary + Incentives", "Full-time / Part-time options", "Professional training provided"]
  }
];
