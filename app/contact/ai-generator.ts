export function generateAIMessage(subject: string, intent: string, source: string): string {
  // Add a small randomized element to make it feel "generated"
  const openings = [
    "I'm reaching out because I'm interested in exploring ",
    "I'm looking for a premium partner to help me with ",
    "My brand is ready to scale, and I'd like to discuss ",
    "I saw your incredible work and want to inquire about "
  ];

  const opening = openings[Math.floor(Math.random() * openings.length)];

  if (subject === 'Brand Master' || intent === 'elite-partnership') {
    return `${opening}the Brand Master ecosystem. I need an end-to-end partner who can manage my entire digital presence—from strategy and web architecture to social scaling and paid media dominance. Let's discuss how we can build this elite collaboration.`;
  }

  if (source === 'packages') {
    let tierContext = "a solution that perfectly aligns with my current growth velocity.";
    if (intent === 'essential') tierContext = "the Essential tier to establish a strong foundational presence.";
    if (intent === 'growth') tierContext = "the Growth tier because my brand is ready to scale aggressively and dominate our market.";
    if (intent === 'scale') tierContext = "the Scale tier for massive enterprise-level market penetration.";
    if (intent === 'custom-strategy') tierContext = "a bespoke, custom strategy because my vision exceeds the standard tiers.";

    return `${opening}your ${subject} package. I've reviewed the tiers and I'm looking for ${tierContext} Could we schedule a consultation to discuss deliverables and custom requirements?`;
  }

  if (source === 'homepage') {
    return `${opening}how Brand Magicz can apply psychological logic to my brand. I'm looking for a comprehensive digital strategy that drives real conversion and elevates my market positioning.`;
  }

  // Fallback dynamic generator based on subject
  switch (subject) {
    case 'Brand Identity':
      return `${opening}a comprehensive brand identity overhaul. We need a modern, high-end visual system and psychological positioning that makes us an undisputed authority in our niche.`;
    case 'Social Media Management':
      return `${opening}your social scaling services. We need to dominate our target platforms with premium visual storytelling, viral-ready reels, and aggressive community management.`;
    case 'Website Creation & Management':
    case 'Website Development':
      return `${opening}a new web architecture. We require a high-conversion, beautifully designed digital platform that acts as our ultimate growth engine.`;
    case 'SEO & Organic Growth':
      return `${opening}advanced SEO strategies. We need to dominate search rankings and establish long-term organic visibility.`;
    case 'Content Creator Package':
      return `${opening}high-end content production. We need viral-ready videos, stunning visuals, and a narrative that captivates our audience.`;
    case 'Paid Marketing':
    case 'Performance Marketing':
      return `${opening}aggressive performance marketing campaigns. We are looking to lower our CAC and scale our revenue through highly optimized Google and Meta ads.`;
    default:
      return `${opening}a bespoke digital strategy. Please let me know when we can schedule a discovery call to align on our vision.`;
  }
}

