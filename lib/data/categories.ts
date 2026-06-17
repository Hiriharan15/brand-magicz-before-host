export type Category = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  color: string;
  colorLight: string;
  description: string;
  items: string[];
  images: string[];
  stats: { label: string; value: string; detail: string }[];
};

export const CATEGORIES: Category[] = [
  {
    id: 'core-brand-strategy',
    number: '01',
    title: 'Core Brand Strategy & Identity',
    subtitle: 'The Foundation',
    color: '#534AB7',
    colorLight: '#EEEDFE',
    description: 'Before launching any campaign, a brand needs its DNA. These services define who your clients are and how they look to the world.',
    items: ['Brand Audit & Market Analysis', 'Brand Strategy & Positioning', 'Visual Identity Design', 'Corporate Collateral'],
    images: ['/services/services_strategy_1778543359776.png', '/services/services_accent_liquid_1778543551476.png'],
    stats: [
      { label: 'Brand Recall', value: '+45%', detail: 'Avg. increase post-rebrand' },
      { label: 'Time to Market', value: '4 Wks', detail: 'Accelerated foundational deployment' },
      { label: 'Market Authority', value: '9/10', detail: 'Perceived premium positioning' }
    ]
  },
  {
    id: 'digital-branding',
    number: '02',
    title: 'Digital Branding Ecosystem',
    subtitle: 'Online Presence',
    color: '#0F6E56',
    colorLight: '#E1F5EE',
    description: 'Building an undeniable, data-driven, and highly engaging digital footprint across web and mobile landscapes.',
    items: ['Digital Presence & Web Development', 'Custom Website Design & Development', 'UI/UX Architecture', 'SEO & Discoverability'],
    images: ['/services/services_identity_1778543376885.png', '/services/services_accent_glass_1778543537278.png'],
    stats: [
      { label: 'Conversion Rate', value: '3.5x', detail: 'Avg. lift with optimized UI/UX' },
      { label: 'Organic Traffic', value: '+120%', detail: 'Growth via SEO architecture' },
      { label: 'Bounce Rate', value: '-40%', detail: 'Improved retention through design' }
    ]
  },
  {
    id: 'content-creation',
    number: '03',
    title: 'Content Creation & Storytelling',
    subtitle: 'The Voice',
    color: '#993C1D',
    colorLight: '#FAECE7',
    description: 'We build messaging frameworks and develop content strategies that give your brand a distinct, memorable voice.',
    items: ['Brand Copywriting', 'Video Production & Motion Graphics', 'Social Media Content Strategy', 'Campaign Storytelling'],
    images: ['/services/services_guidelines_1778543391940.png', '/services/services_accent_arch_1778543566017.png'],
    stats: [
      { label: 'Engagement Rate', value: '+210%', detail: 'Across multi-channel content' },
      { label: 'Video Retention', value: '65%', detail: 'Avg. viewer retention rate' },
      { label: 'Story Reach', value: '2M+', detail: 'Monthly organic impressions' }
    ]
  },
  {
    id: 'performance-marketing',
    number: '04',
    title: 'Performance Marketing & Growth',
    subtitle: 'The Engine',
    color: '#185FA5',
    colorLight: '#E6F1FB',
    description: 'Driving targeted traffic and converting attention into tangible revenue through data-driven campaigns.',
    items: ['Performance Marketing (Meta & Google Ads)', 'Lead Generation', 'Conversion Rate Optimization (CRO)', 'Analytics & Tracking'],
    images: ['/services/services_print_1778543405939.png', '/services/services_accent_liquid_1778543551476.png'],
    stats: [
      { label: 'Avg. ROAS', value: '4.2x', detail: 'Return on ad spend across clients' },
      { label: 'CPA Reduction', value: '-30%', detail: 'Cost per acquisition optimization' },
      { label: 'Tracking Accuracy', value: '99%', detail: 'Server-side data attribution' }
    ]
  },
  {
    id: 'physical-branding',
    number: '05',
    title: 'Physical & Experiential Branding',
    subtitle: 'The Experience',
    color: '#854F0B',
    colorLight: '#FAEEDA',
    description: 'Designing physical and experiential brand moments that make your brand tangible and deeply memorable.',
    items: ['Front Store Branding', 'Experiential Space & Pop-ups', 'Premium Packaging', 'OOH & Billboard Advertising'],
    images: ['/services/services_digital_1778543419493.png', '/services/services_accent_glass_1778543537278.png'],
    stats: [
      { label: 'Unboxing LTV', value: '+25%', detail: 'Increase in repeat purchases' },
      { label: 'Foot Traffic', value: '2.5x', detail: 'Lift from storefront optimization' },
      { label: 'Brand Trust', value: '100%', detail: 'Immediate perceived authority' }
    ]
  },
];
