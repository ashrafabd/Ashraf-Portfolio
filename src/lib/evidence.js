import { courses, experiences, projects } from "@/data/portfolio";

// Skills whose name differs from the technology listed on a job or project.
const aliases = {
  "Automation Testing": ["Cypress", "Playwright"],
  "API Testing": ["Postman", "Pact"],
  "Email Testing": ["SMTP", "Novu"],
  "Cucumber BDD": ["Cucumber"],
  MongoDB: ["MERN"],
};

/** Jobs, projects and courses that list this skill. */
export function evidenceFor(skill) {
  const names = aliases[skill] || [skill];
  const uses = (list) => list.some((item) => names.includes(item));

  return [
    ...experiences.filter((e) => uses(e.technologies)).map((e) => e.company),
    ...projects.filter((p) => uses(p.technologies)).map((p) => p.title),
    ...courses.filter((c) => uses(c.skills)).map((c) => c.name),
  ];
}
