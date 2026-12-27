import snapshot from "../data/portfolioSnapshot.json";
import { getImageUrl } from "../sanity/image";
import {
  skillsData,
  servicesData,
  testimonialsData,
  educationData,
  certificationsData,
  contactDefaultData
} from "../data/staticData";
import {
  normalizeWhatsAppNumber,
  normalizeEmail,
} from "./contactUtils";

function externalUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  try { const url = new URL(value.trim()); return ["https:","http:"].includes(url.protocol) ? url.href : null; } catch { return null; }
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  try {
    return new Date(dateStr).getFullYear().toString();
  } catch {
    return dateStr;
  }
}

// Reuse optimized WebP files only while the published asset still matches.
function imageUrl(image, local, width) {
  const hash = image?.asset?._ref?.split("-")[1];
  if (hash && local?.startsWith("/images/" + hash + "-")) return local;
  return getImageUrl(image, { width });
}

function profileText(value, fallback) {
  const text = value?.trim();
  const promotion = /open (?:for|to) (?:work|freelanc|job)|available for (?:hire|work|freelanc)|hire me|fast delivery|freelance web developer|freelance web products/i;
  return text && !promotion.test(text) ? text : fallback;
}

export function mapPortfolioData(raw) {
  raw ??= snapshot;
  const saved = snapshot.hero;
  const published = raw?.hero || saved;
  const hero = {
    ...published,
    name: published.name || saved.name,
    greetings: profileText(published.greetings, saved.greetings),
    designation: profileText(published.designation, saved.designation),
    description: profileText(published.description, saved.description),
    badgeOne: profileText(published.badgeOne, ""),
    badgeTwo: profileText(published.badgeTwo, ""),
    profileImageUrl: imageUrl(published.profileImage || saved.profileImage, saved.profileImage, 500),
    // The portfolio always links to projects, regardless of legacy hiring fields.
    primaryCtaText: saved.primaryCtaText,
    primaryCtaLink: saved.primaryCtaLink,
  };
  const about = null;
  const resumeUrl = externalUrl(published.resumeUrl);

  // RepTrack predates its Studio document. Keep it until a published copy exists.
  const items = raw?.projects ?? snapshot.projects;
  const repTrack = snapshot.projects.find(p => p._id === "local-reptrack");
  const includeLocal = repTrack && !items.some(p =>
    p._id === repTrack._id || p.liveUrl === repTrack.liveUrl || /\breptrack\b/i.test(p.title)
  );
  const projects = (includeLocal ? [...items, repTrack] : items).map((p) => ({
    _id: p._id,
    title: p.title,
    description: p.description || "Project details will be available soon.",
    imageUrl: imageUrl(p.image, snapshot.projects.find(item => item._id === p._id)?.image, 800),
    techStack: p.techStack || [],
    githubUrl: externalUrl(p.githubUrl),
    // The original SNK deployment is gone. Respect future URL edits in Studio.
    liveUrl: externalUrl(p.liveUrl === "https://snkfabricationsworks.vercel.app"
      ? snapshot.projects.find(item => item._id === p._id)?.liveUrl : p.liveUrl),
    category: p.category,
    featured: p.featured,
    year: formatDate(p.completedAt),
    completedAt: p.completedAt,
    order: p.order ?? 0,
  }));

  // Normalize email - prioritize vinothkumarm1127@gmail.com over legacy email
  const resolvedEmail = normalizeEmail(hero?.email || contactDefaultData.email);

  // Normalize WhatsApp number - ensure +919344842329 with no typos and valid international digits
  const resolvedWhatsApp = normalizeWhatsAppNumber(
    hero?.whatsapp || contactDefaultData.whatsapp || contactDefaultData.phone
  );

  // Assign social and contact from hero with sanitized values
  const social = {
    github: hero?.github || contactDefaultData.github,
    linkedin: hero?.linkedin || contactDefaultData.linkedin,
    twitter: hero?.twitter,
    instagram: hero?.instagram,
    facebook: hero?.facebook,
    whatsapp: resolvedWhatsApp,
  };

  const contact = {
    email: resolvedEmail,
    phone: contactDefaultData.phone,
    location: contactDefaultData.location,
    whatsapp: resolvedWhatsApp,
  };

  const site = {
    logoText: hero?.name ? hero.name.split(" ")[0] : "Devfolio",
    siteTitle: hero?.name ? `${hero.name} | Portfolio` : "Developer Portfolio",
    siteDescription: "React websites, Sanity CMS and full-stack web applications by Vinoth Kumar M.",
  };

  const settings = {
    primaryCtaText: hero?.primaryCtaText || "View Projects",
    primaryCtaLink: hero?.primaryCtaLink || "/projects",
    github: social.github,
    linkedin: social.linkedin,
    twitter: social.twitter,
    instagram: social.instagram,
    facebook: social.facebook,
    whatsapp: contact.whatsapp,
    email: contact.email,
    phone: contact.phone,
    logoText: site.logoText,
    siteDescription: site.siteDescription,
    siteTitle: site.siteTitle,
  };

  const testimonials = Array.isArray(raw.testimonials)
    ? raw.testimonials.map((t) => ({
        _id: t._id,
        clientName: t.clientName,
        clientRole: t.clientRole,
        quote: t.quote,
        rating: t.rating ?? 5,
        imageUrl: getImageUrl(t.clientImage, { width: 300 }),
      }))
    : testimonialsData;

  const experience = raw.experience && raw.experience.length > 0 
    ? raw.experience 
    : [];

  const education = raw.education && raw.education.length > 0 
    ? raw.education 
    : educationData.slice(0, 1);

  return {
    hero,
    about,
    skills: skillsData,
    projects,
    education,
    certifications: certificationsData,
    experience,
    services: servicesData,
    testimonials,
    contact,
    social,
    resume: { url: resumeUrl },
    site,
    settings,
  };
}
