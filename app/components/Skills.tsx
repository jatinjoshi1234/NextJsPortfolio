import { siteConfig } from "../data/site";

const skillGroups = [
  {
    title: "Backend Development",
    skills: [
      "C#",
      ".NET 9 / 10",
      "ASP.NET Core",
      "ASP.NET MVC",
      "RESTful APIs",
      "Microservices",
      "Blazor Server",
      "Entity Framework Core",
      "LINQ",
    ],
  },
  {
    title: "Frontend Engineering",
    skills: [
      "Angular 13+",
      "TypeScript",
      "JavaScript",
      "HTML5 / CSS3",
      "Bootstrap",
      "Tailwind CSS",
      "Responsive UI",
      "Ionic",
    ],
  },
  {
    title: "Database & Performance",
    skills: [
      "SQL Server",
      "T-SQL",
      "Stored Procedures",
      "Database Schema Design",
      "Query Optimization",
      "Indexing & Performance",
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      "Microsoft Azure",
      "Azure App Service",
      "Azure SQL Database",
      "Azure Blob Storage",
      "Azure DevOps Pipelines",
      "CI/CD Automation",
      "Git & GitHub",
    ],
  },
  {
    title: "Security & Integrations",
    skills: [
      "OAuth 2.0 & JWT",
      "Role-Based Access Control (RBAC)",
      "SignalR (Real-time)",
      "WhatsApp Business API",
      "Flywire Payment Gateway",
      "Zoho CRM Integration",
      "OneSignal Push Notifications",
    ],
  },
  {
    title: "Engineering Practices",
    skills: [
      "3-Tier Architecture",
      "Agile & Sprint Planning",
      "Code Reviews",
      "Postman API Testing",
      "Technical Documentation",
      "Troubleshooting & Triage",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="border-t border-slate-800/60 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-400">
            {siteConfig.skills.eyebrow}
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {siteConfig.skills.title}
          </h2>

          <p className="mt-4 text-lg leading-8 text-slate-400">
              {siteConfig.skills.description}

          </p>
        </div>

        {/* Skill Groups */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
            >
              <h3 className="text-lg font-semibold text-white">
                {group.title}
              </h3>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-300 transition hover:border-sky-500/50 hover:text-sky-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
