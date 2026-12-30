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
  education: { school: string; degree: string; dateRange?: string; achievements?: string[] }[];
}

export const siteConfig: SiteConfig = {
  name: "Chas Rogers",
  title: "Network engineer, baseball broadcaster, and app developer",
  description: "Chas Rogers is a network engineer, baseball broadcaster, and app developer in San Angelo, Texas.",
  accentColor: "#60a5fa",
  social: {
    linkedin: "https://www.linkedin.com/in/chasrogersnet",
    github: "https://github.com/ntwkrgr",
  },
  aboutMe:
    `By day... I'm a Network Engineer at Angelo State University with more than 15 years in K-12 & Higher-Ed IT. Focused on AI/ML, wireless networking, security, collaboration, and automation. I hold a Master's in Computer Science, plus a CCNP Wireless and multiple Cisco Specialist Certifications.

By night (or weekend)... I'm a former baseball player and current baseball aficionado. In addition to calling Rams baseball games on FloSports, I build machine learning tools that turn video, ball-flight tracking data, and biomechanical data into insights our coaches can use for player development. On game days, my tools put that same tracking data in front of our fans, enriching the ballpark experience with live pitching, batted-ball, and advanced stats on the video board and broadcast.`,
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
  education: [
    {
      school: "Angelo State University",
      degree: "Master of Science, Computer Science",
      achievements: [
        "GPA: 4.0",
        "Thesis: 802.11ax Spatial Reuse Mechanisms in University Residence Hall Wireless Networks",
      ],
    },
    { school: "Angelo State University", degree: "Bachelor of Science, Computer Science, Geology" },
  ],
};
