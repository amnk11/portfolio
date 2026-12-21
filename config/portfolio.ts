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
      "Reviewed AI-generated code and multi-step coding agent solutions in real repositories for correctness, edge cases and regression risks.",
      "Reproduced defects and ran test suites in isolated Docker and Linux environments to verify proposed fixes.",
      "Compared model responses and documented feedback on debugging, maintainability and test effectiveness.",
    ],
  },
  {
    role: "Full-Stack Developer Trainee",
    company: "Bret Innovation",
    dates: "Dec 2025 – Jan 2026",
    items: [
      "Built reusable React components for the Brand and Retail dashboards, including campaign filters, sales charts and customer analytics.",
      "Developed Express REST endpoints, integrated them with the frontend and debugged issues across both layers.",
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
      "One answer can change the next question. I built the drag-and-drop form editor, submission API and background delivery worker.",
    lead: "A client who only needs a logo shouldn’t have to answer questions about a website. In Riven, that rule has to hold twice. The editor defines the route and the server checks the answers.",
    contributions: [
      "Built a drag-and-drop form editor in Next.js and validated conditional questions on the server through an Express and tRPC API.",
      "Used PostgreSQL advisory locks to deduplicate retries with the same attempt ID. Saved integration delivery records alongside each response.",
    ],
  },
  sahay: {
    name: "Sahay",
    live: "https://sahaycare.vercel.app/",
    repo: profiles.GitHub + "/orion",
    branch: "master",
    intro:
      "A clinic can record a referral offline. Once it syncs, the receiving team can acknowledge, accept or redirect it. I worked on keeping those decisions separate from network status.",
    lead: "Has the server saved this referral? Has the receiving clinic acknowledged it? A referral can be synced and still be waiting for someone to act.",
    contributions: [
      "Worked on offline referral capture using Dexie and IndexedDB, with batched synchronization and bounded retries after network failures.",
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
