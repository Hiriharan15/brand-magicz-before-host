export interface PackageDetails {
  name: string;
  description: string;
  popular?: boolean;
  cta: string;
  coreFeatures: string[]; // For the pricing cards
}

export interface FeatureRow {
  name: string;
  essential: boolean | string;
  growth: boolean | string;
  scale: boolean | string;
}

export interface CategoryData {
  id: string;
  title: string;
  packages: {
    essential: PackageDetails;
    growth: PackageDetails;
    scale: PackageDetails;
  };
  comparisonSections: {
    sectionName: string;
    features: FeatureRow[];
  }[];
}

export const packagesData: CategoryData[] = [
  {
    id: "social",
    title: "Social Media Management",
    packages: {
      essential: {
        name: "Essential",
        description: "Focused on aesthetic consistency and basic brand presence.",
        cta: "Get Your Budget Now",
        coreFeatures: ["2 Platforms (IG/FB)", "8 Static Posters / mo", "2 Basic Reels / mo", "Scheduled Posting", "Basic Comment Reply"],
      },
      growth: {
        name: "Growth",
        description: "Aggressive community engagement and strategic content.",
        popular: true,
        cta: "Get Your Budget Now",
        coreFeatures: ["3 Platforms (IG/FB/LI)", "15 Static Posters / mo", "5 Edited Reels / mo", "Optimal Time Posting", "Active DM Management"],
      },
      scale: {
        name: "Scale",
        description: "Full-scale brand dominance with premium visual storytelling.",
        cta: "Get Your Budget Now",
        coreFeatures: ["5 Platforms (All Major)", "Unlimited Custom Designs", "12 Premium Reels / mo", "Real-time Engagement", "Reputation Management"],
      }
    },
    comparisonSections: [
      {
        sectionName: "Content Volume",
        features: [
          { name: "Platforms", essential: "2 (IG/FB)", growth: "3 (IG/FB/LI)", scale: "5 (All Major)" },
          { name: "Static Posters", essential: "8/mo", growth: "15/mo", scale: "Unlimited" },
          { name: "Reels / Video Content", essential: "2 Basic", growth: "5 Edited", scale: "12 Premium" },
        ]
      },
      {
        sectionName: "Management & Engagement",
        features: [
          { name: "Uploading Strategy", essential: "Scheduled", growth: "Optimal Time", scale: "Real-time" },
          { name: "Community Management", essential: "Comment Reply", growth: "Active DM Mgmt", scale: "Reputation Mgmt" },
          { name: "Strategy Reviews", essential: "Quarterly", growth: "Monthly", scale: "Weekly" },
        ]
      }
    ]
  },
  {
    id: "web",
    title: "Website Creation & Management",
    packages: {
      essential: {
        name: "Essential",
        description: "High-performance landing pages that convert.",
        cta: "Get Your Budget Now",
        coreFeatures: ["Single Page / Landing Page", "Standard Professional UI", "Monthly Backups", "Basic SSL Security", "Standard Optimization"],
      },
      growth: {
        name: "Growth",
        description: "Multi-page corporate websites for established brands.",
        popular: true,
        cta: "Get Your Budget Now",
        coreFeatures: ["Multi-page (Up to 10)", "Premium & Strategic UI", "Weekly Updates", "Advanced Firewall", "Core Web Vitals Focus"],
      },
      scale: {
        name: "Scale",
        description: "Complex e-commerce portals and bespoke luxury designs.",
        cta: "Get Your Budget Now",
        coreFeatures: ["Full E-commerce / Portal", "Bespoke Luxury UI", "24/7 Priority Support", "Enterprise Protection", "Ultra-Fast CDN Setup"],
      }
    },
    comparisonSections: [
      {
        sectionName: "Architecture",
        features: [
          { name: "Website Type", essential: "Landing Page", growth: "Up to 10 Pages", scale: "E-commerce/Portal" },
          { name: "UI/UX Design", essential: "Professional", growth: "Strategic", scale: "Bespoke Luxury" },
          { name: "CMS Access", essential: true, growth: true, scale: true },
        ]
      },
      {
        sectionName: "Performance & Security",
        features: [
          { name: "Backups & Updates", essential: "Monthly", growth: "Weekly", scale: "Real-time" },
          { name: "Security Suite", essential: "Basic SSL", growth: "Adv. Firewall", scale: "Enterprise" },
          { name: "Speed Optimization", essential: "Standard", growth: "Web Vitals Focus", scale: "Ultra-Fast CDN" },
        ]
      }
    ]
  },
  {
    id: "seo",
    title: "SEO & Organic Growth",
    packages: {
      essential: {
        name: "Essential",
        description: "Establishing your brand's digital footprint.",
        cta: "Get Your Budget Now",
        coreFeatures: ["Up to 50 Keywords", "1 Blog/Newsletter / mo", "10 Primary Pages SEO", "Basic Directory Listing", "Monthly Reporting"],
      },
      growth: {
        name: "Growth",
        description: "Driving consistent traffic through strategic keywords.",
        popular: true,
        cta: "Get Your Budget Now",
        coreFeatures: ["Up to 200 Keywords", "4 Blogs/Newsletters / mo", "25 Pages + Technical SEO", "Quality Backlinks", "Bi-weekly Reporting"],
      },
      scale: {
        name: "Scale",
        description: "Complete ecosystem dominance and authority building.",
        cta: "Get Your Budget Now",
        coreFeatures: ["Unlimited Keywords", "8+ Blogs with PR Outreach", "Full Site Ecosystem SEO", "High-Authority Placement", "Real-time Dashboard"],
      }
    },
    comparisonSections: [
      {
        sectionName: "Ranking Strategy",
        features: [
          { name: "Keywords Tracked", essential: "Up to 50", growth: "Up to 200", scale: "Unlimited" },
          { name: "On-Page SEO", essential: "10 Pages", growth: "25 Pages + Tech", scale: "Full Ecosystem" },
          { name: "Link Building", essential: "Basic", growth: "Quality", scale: "High-Authority" },
        ]
      },
      {
        sectionName: "Content & Reporting",
        features: [
          { name: "Blogs / Newsletters", essential: "1/mo", growth: "4/mo", scale: "8+ /mo" },
          { name: "Reporting Depth", essential: "Monthly Basic", growth: "Bi-weekly Adv.", scale: "Real-time Custom" },
          { name: "PR Outreach", essential: false, growth: false, scale: true },
        ]
      }
    ]
  },
  {
    id: "content",
    title: "Content Creator Package",
    packages: {
      essential: {
        name: "Essential",
        description: "Professional visual storytelling for emerging creators.",
        cta: "Get Your Budget Now",
        coreFeatures: ["1 Half-Day Shooting Session", "Basic Script Writing", "Basic Cuts & Text Editing", "1 Paid Ad Creative Set", "Standard Narrative"],
      },
      growth: {
        name: "Growth",
        description: "Viral-ready content with advanced VFX and strategy.",
        popular: true,
        cta: "Get Your Budget Now",
        coreFeatures: ["1 Full-Day Shooting Session", "Strategic Storyboarding", "Advanced Transitions/VFX", "2 Micro-Influencer Collabs", "3 A/B Testing Ad Sets"],
      },
      scale: {
        name: "Scale",
        description: "Cinematic grade production for industry leaders.",
        cta: "Get Your Budget Now",
        coreFeatures: ["3+ Days Monthly Shooting", "Viral Narrative Planning", "Cinematic Grade Editing", "5+ Premium Influencers", "Creative Ad Refresh"],
      }
    },
    comparisonSections: [
      {
        sectionName: "Production",
        features: [
          { name: "Shooting Days", essential: "Half-Day", growth: "Full-Day", scale: "3+ Days" },
          { name: "Content Strategy", essential: "Basic Scripts", growth: "Storyboarding", scale: "Viral Narrative" },
          { name: "Editing Level", essential: "Basic Cuts", growth: "Adv. Transitions", scale: "Cinematic Grade" },
        ]
      },
      {
        sectionName: "Reach & Conversion",
        features: [
          { name: "Influencer Collabs", essential: "N/A", growth: "2 Micro", scale: "5+ Premium" },
          { name: "Paid Ad Creatives", essential: "1 Set", growth: "3 A/B Sets", scale: "Continuous Refresh" },
          { name: "Account Manager", essential: false, growth: true, scale: "Priority" },
        ]
      }
    ]
  },
  {
    id: "paid-marketing",
    title: "Paid Marketing",
    packages: {
      essential: {
        name: "Essential Performance",
        description: "Strategic ad setup for brands entering the performance space.",
        cta: "Get Your Budget Now",
        coreFeatures: ["Google Search Ads (Basic)", "Meta Ads (FB/IG)", "Basic Audience Targeting", "Monthly Performance Report", "Ad Budget Optimization"],
      },
      growth: {
        name: "Growth Performance",
        description: "Aggressive multi-channel scaling with advanced conversion tracking.",
        popular: true,
        cta: "Get Your Budget Now",
        coreFeatures: ["Google Search & Display", "Meta + TikTok Ads", "Retargeting Campaigns", "A/B Testing (Creatives)", "Conversion API Setup"],
      },
      scale: {
        name: "Scale Performance",
        description: "Full-funnel ecosystem dominance with absolute market capture.",
        cta: "Get Your Budget Now",
        coreFeatures: ["Full Google Ads Suite", "All Social Ad Channels", "Custom Audience Funnels", "Advanced Attribution", "Real-time Analytics Dashboard"],
      }
    },
    comparisonSections: [
      {
        sectionName: "Channels & Reach",
        features: [
          { name: "Platforms", essential: "Google & Meta", growth: "Google, Meta & TikTok", scale: "Omnichannel (All)" },
          { name: "Ad Formats", essential: "Search & Static", growth: "Static, Video & Carousel", scale: "Dynamic & Full Funnel" },
          { name: "Retargeting", essential: "Basic", growth: "Advanced Pixel/CAPI", scale: "Cross-Platform" },
        ]
      },
      {
        sectionName: "Optimization & Data",
        features: [
          { name: "Testing Depth", essential: "N/A", growth: "A/B Testing", scale: "Multivariate Testing" },
          { name: "Analytics Level", essential: "Standard", growth: "Conversion API", scale: "Full Attribution Model" },
          { name: "Reporting Frequency", essential: "Monthly", growth: "Bi-weekly", scale: "Real-time" },
        ]
      }
    ]
  }
];

export const brandMasterPackage = {
  name: "Brand Master",
  tagline: "The Ultimate End-to-End Ecosystem",
  description: "Our most exclusive collaboration. We become your fully embedded brand and marketing department, managing every single touchpoint of your digital existence.",
  features: [
    "Full Brand Strategy & Psychology",
    "Social Media Management (All Platforms)",
    "Bespoke Website & App Management",
    "Business Pages (GMB, Yelp, etc.)",
    "Elite SEO & Content Ecosystem",
    "Influencer & PR Outreach",
    "Paid Media Mastery (Meta, Google, TikTok)",
    "High-End Content Creation (Video/Stills)",
    "Monthly Strategy & ROI Audits"
  ],
  cta: "Secure Your Brand Master Status"
};