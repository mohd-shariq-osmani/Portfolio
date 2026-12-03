import { ORBIT_PROJECT, PROJECTS, Project } from "@/data/projects";
import { TECH_STACK } from "@/data/techStack";

export const SITE_URL = "https://shariqosmani.xyz";

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const WEBPAGE_ID = `${SITE_URL}/#webpage`;

function buildSoftwareSchema(project: Project) {
  const isWebApp = project.type === "web-app";
  const url =
    project.demoUrl && project.demoUrl.startsWith("http")
      ? project.demoUrl
      : project.githubUrl;

  return {
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#${project.id}`,
    name: project.title,
    headline: project.tagline,
    description: project.description,
    applicationCategory: isWebApp ? "BusinessApplication" : "SecurityApplication",
    operatingSystem: isWebApp ? "Web Browser" : "Android, iOS, Web",
    url,
    codeRepository: project.githubUrl,
    keywords: project.tags.join(", "),
    author: { "@id": PERSON_ID },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };
}

/**
 * Generates Schema.org JSON-LD graph for the portfolio homepage.
 */
export function getStructuredData() {
  const stackSkills = TECH_STACK.flatMap((group) => group.skills);
  const knowsAbout = Array.from(
    new Set([
      "Workflow Automation",
      "AI Systems Architecture",
      "n8n",
      "Next.js",
      "React",
      "TypeScript",
      "Flutter",
      ...stackSkills,
    ])
  );

  const projects = [ORBIT_PROJECT, ...PROJECTS];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Mohd Shariq Osmani",
        alternateName: "Shariq Osmani",
        url: SITE_URL,
        image: `${SITE_URL}/og-image.png`,
        jobTitle: "Automation, Full Stack & AI Engineer",
        description:
          "Automation Engineer, Full Stack Developer, and AI Engineer building Next.js web platforms, n8n multi-agent workflows, and cross-platform Flutter apps.",
        email: "mailto:mohdshariqosmani@gmail.com",
        sameAs: [
          "https://github.com/mohd-shariq-osmani",
          "https://www.linkedin.com/in/shariq-osmani-14591619a",
        ],
        knowsAbout,
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: "Mohd Shariq Osmani Portfolio",
        description:
          "Portfolio of Mohd Shariq Osmani (Shariq Osmani) — Automation Engineer, Full Stack Developer, and AI Engineer.",
        inLanguage: "en",
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": WEBPAGE_ID,
        url: SITE_URL,
        name: "Mohd Shariq Osmani | Automation, Full Stack & AI Engineer",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
        about: { "@id": PERSON_ID },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/og-image.png`,
        },
        inLanguage: "en",
      },
      ...projects.map(buildSoftwareSchema),
    ],
  };
}
