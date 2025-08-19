import { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["","/roles","/roles/hiring-manager","/roles/hr-recruiter","/roles/interviewer",
  "/phases/define-authorize","/phases/attract-collect","/phases/phone-screen","/phases/schedule-interviews",
  "/phases/interview-assess","/phases/offer-closing","/phases/onboarding",
  "/resources","/policies","/faq","/glossary","/contact"].map((r)=> ({
    url: `https://example.com${r}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8
  }))
  return routes
}
