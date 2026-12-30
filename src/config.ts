/** The profile page's content. Empty sections and unset links are hidden. */
interface SiteConfig {
  name: string;
  title: string;
  description: string;
  accentColor: string;
  social: { email?: string; linkedin?: string; twitter?: string; github?: string };
  aboutMe: string;
  skills: string[];
  projects: { name: string; description: string; link?: string; skills?: string[] }[];
  experience: { company: string; title: string; dateRange: string; bullets?: string[] }[];
  education: { school: string; degree: string; dateRange: string; achievements: string[] }[];
}

export const siteConfig: SiteConfig = {
  name: "Chas Rogers",
  title: "Network engineer, baseball broadcaster, and app developer",
  description: "Chas Rogers is a network engineer, baseball broadcaster, and app developer in San Angelo, Texas.",
  accentColor: "#1d4ed8",
  social: {
    linkedin: "https://www.linkedin.com/in/chasrogersnet",
    github: "https://github.com/ntwkrgr",
  },
  aboutMe:
    "By day, I'm a network engineer at Angelo State University, with more than 15 years in K-12 and higher-ed IT. I hold a master's in computer science and a CCNP Wireless. I also broadcast baseball, build tools to analyze it, and make iPhone apps.",
  skills: ["Wireless Networking", "Security", "Collaboration", "Automation", "AI/ML", "Swift"],
  projects: [
    {
      name: "Coregulation Journal",
      description: "A private iPhone journal for logging a child's hard moments, and your own, and spotting the patterns.",
      link: "/coregulation-journal/",
      skills: ["SwiftUI", "Core Data", "CloudKit"],
    },
  ],
  experience: [
    { company: "Angelo State University", title: "Sports Broadcaster", dateRange: "2026 - Present" },
    { company: "Angelo State University", title: "Network Engineer", dateRange: "2019 - Present" },
    { company: "Education Service Center Region 15", title: "Database & Network Administrator", dateRange: "2013 - 2019" },
    { company: "Angelo State University", title: "IT Service Center Technician", dateRange: "2010 - 2013" },
  ],
  education: [],
};
