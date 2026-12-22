export const email = "amankrdev28@gmail.com";
export const profiles = {
  GitHub: "https://github.com/amnk11",
  LinkedIn: "https://www.linkedin.com/in/kumaraman17",
};
export const education =
  "B.Tech in Electrical Engineering, Purnea College of Engineering, 2024–2028";
export const resumePdf = "/aman-kumar.pdf";
export const experience = [
  {
    role: "AI Coding Evaluator",
    company: "DataAnnotation",
    dates: "2026",
    contract: "Independent Contractor",
    items: [
      "Reviewed proposed code changes from AI agents for correctness, missed edge cases and regression risks.",
      "Reproduced defects and ran test suites in isolated Docker and Linux environments to verify proposed fixes.",
    ],
  },
  {
    role: "Full-Stack Developer Intern",
    company: "Bret Innovation",
    dates: "Dec 2025 – Jan 2026",
    items: [
      "Built reusable React components for the Brand and Retail dashboards, including campaign filters, sales charts and customer analytics.",
      "Built Express REST endpoints, connected them to the React frontend and traced bugs across both layers.",
    ],
  },
];
export type Project = {
  name: string;
  intro: string;
  lead: string;
  live?: string;
  repo: string;
  branch: string;
  contributions: string[];
};
export const projects: Record<string, Project> = {
  riven: {
    name: "Riven",
    live: "https://www.rivenforms.in/",
    repo: profiles.GitHub + "/riven",
    branch: "main",
    intro:
      "I built a visual form editor, a submission API and a worker that sends responses to Google Sheets. Each answer can change what the form asks next.",
    lead: "A client who only needs a logo shouldn’t have to answer questions about a website. In Riven, that rule has to hold twice. The editor defines the route and the server checks the answers.",
    contributions: [
      "Built a drag-and-drop form editor in Next.js and validated conditional questions on the server through an Express and tRPC API.",
      "Used PostgreSQL advisory locks to deduplicate matching retries. The concurrency test verifies one response ID and one Google Sheets delivery record.",
    ],
  },
  sahay: {
    name: "Sahay",
    live: "https://sahaycare.vercel.app/",
    repo: profiles.GitHub + "/orion",
    branch: "master",
    intro:
      "In this referral prototype, I worked on saving entries offline and tracking sync separately so staff can tell when a receiving team still needs to respond.",
    lead: "Sahay is a referral prototype. Has the server saved this referral? Has the receiving clinic acknowledged it? A referral can be synced and still be waiting for someone to act.",
    contributions: [
      "Contributed to a referral prototype with local saves in IndexedDB via Dexie, batched sync, bounded retries and conflict flags for review.",
      "Separated sync status from a 12-state referral workflow with role checks for sending and receiving facilities.",
    ],
  },
};
export function source(project: Project, path: string) {
  return (
    project.repo +
    "/blob/" +
    project.branch +
    "/" +
    path.split("/").map(encodeURIComponent).join("/")
  );
}
