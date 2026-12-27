export const PORTFOLIO_QUERY = `{
  "hero": *[_type == "hero"] | order(_updatedAt desc)[0]{
    _id, name, greetings, designation, description, profileImage, badgeOne, badgeTwo,
    "resumeUrl": coalesce(resumeUrl, resumeFile.asset->url),
    github, linkedin, twitter, instagram, whatsapp, email, facebook
  },
  "projects": *[_type == "project"] | order(order asc){
    _id, title, description, image, techStack, githubUrl, liveUrl,
    category, featured, completedAt, order
  },
  "testimonials": *[_type == "testimonial" && !(_id in path("drafts.**"))] | order(_createdAt desc){
    _id, clientName, clientRole, quote, rating, clientImage
  },
  "experience": *[_type == "experience"] | order(order asc, startDate desc){
    _id, role, company, startDate, endDate, isCurrent, description, technologies, order
  },
  "education": *[_type == "education"] | order(order asc){
    _id, institution, degree, year, description, order
  }
}`;
