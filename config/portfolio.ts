export const email = "amankrdev28@gmail.com";
export const profiles = {
  GitHub: "https://github.com/amnk11",
  LinkedIn: "https://www.linkedin.com/in/kumaraman17",
};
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
      "Built campaign filters, sales charts and customer analytics in React for the Brand and Retail dashboards.",
      "Connected Express REST endpoints to React and traced bugs across both layers.",
    ],
  },
];
export type Project = {
  name: string;
  intro: string;
  lead: string;
  live: string;
  kind: string;
  stack: string;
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
    kind: "Form builder · Live product",
    stack: "Next.js · TypeScript · tRPC · PostgreSQL",
    intro:
      "Riven can change the next question based on an answer. I built the drag-and-drop editor, the submission API and a worker that sends responses to Google Sheets.",
    lead: "Someone asking for a logo shouldn’t have to fill in a website brief. Riven lets creators draw different paths through a form and checks each response against the path taken.",
    contributions: [
      "Built a drag-and-drop form editor in Next.js and validated conditional questions on the server through an Express and tRPC API.",
      "Stored responses and integration records in a PostgreSQL transaction and built the background worker for Google Sheets delivery.",
    ],
  },
  sahay: {
    name: "Sahay",
    live: "https://sahaycare.vercel.app/",
    repo: profiles.GitHub + "/orion",
    branch: "master",
    kind: "Healthcare referrals · Team prototype",
    stack: "Next.js · Dexie · Express · PostgreSQL",
    intro:
      "Sahay is an offline-first referral tool. I worked on device storage and sync so staff can distinguish a saved referral from an acknowledged one.",
    lead: "When a connection drops, staff need to know whether a referral is on the phone, on the server or already in another team’s hands. Sahay tracks these separately.",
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
