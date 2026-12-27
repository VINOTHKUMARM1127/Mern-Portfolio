export const siteOrigin = (import.meta.env.VITE_SITE_URL || "https://vinothkumarm27.vercel.app").replace(/\/$/, "");
export const routes = ["/", "/about", "/projects", "/services", "/contact", "/review"];
const titles={"/":"Web Development Portfolio","/about":"About","/projects":"Projects","/services":"Web Development Expertise","/contact":"Contact","/review":"Leave a Review"};
export function getPageMeta(pathname){
 const label=titles[pathname] || "Page Not Found";
 return {title:`${label} | Vinoth Kumar M`,description:`${label} — Vinoth Kumar M, technology professional at TCS. Explore React projects, Sanity CMS integrations and full-stack applications.`,url:siteOrigin+pathname,robots:titles[pathname] && pathname!=="/review"?"index, follow":"noindex, nofollow"};
}
