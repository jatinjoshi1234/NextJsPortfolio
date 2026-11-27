export type Experience = {
  role: string;
  company: string;
  period: string;
  location?: string;
  description: string;
  responsibilities: string[];
};

export const experience: Experience[] = [
  {
    role: ".NET / Blazor / Angular Developer",
    company: "Connectus Infoway Pvt. Ltd.",
    period: "2022 — Present",
    location: "Rajkot, Gujarat, India",
    description:
      "Developing and maintaining scalable business applications and RESTful APIs using C#, .NET, ASP.NET Core, Angular, Blazor Server, and SQL Server.",
    responsibilities: [
      "Develop and integrate 20+ REST APIs per sprint to support business logic and third-party platform communication.",
      "Build full stack enterprise applications using C#, .NET, ASP.NET Core, Angular, Blazor Server, and SQL Server.",
      "Implement role-based access control (RBAC) using OAuth and JWT authentication across internal workflows.",
      "Optimize database performance using Entity Framework Core, LINQ, stored procedures, and T-SQL.",
      "Design modular Angular components and responsive user interfaces for business workflows.",
      "Support cloud deployment, Azure DevOps pipelines, troubleshooting, issue triage, and technical documentation.",
      "Collaborate with cross-functional teams to analyze requirements, plan sprints, review code, and deliver features.",
    ],
  },
  {
    role: "Junior .NET & Angular Developer",
    company: "Mehta Web Solutions",
    period: "2020 — 2022",
    location: "Jamnagar, Gujarat, India",
    description:
      "Developed web applications, backend services, and interactive user interfaces using C#, ASP.NET Core, .NET Framework, Angular, TypeScript, and SQL Server.",
    responsibilities: [
      "Resolved 10+ weekly support tickets by troubleshooting .NET and Angular web application issues.",
      "Developed web applications and backend services using C#, .NET Framework, Angular, and SQL Server.",
      "Built administrative dashboards, custom data tables, reporting features, and CRUD modules.",
      "Improved data entry, editing, and record-management workflows across internal web applications.",
      "Optimized SQL queries and Entity Framework code to improve data-layer efficiency and application performance.",
      "Used TypeScript and ASP.NET Core to deliver integrated frontend and backend features.",
    ],
  },
  {
    role: "Store Incharge",
    company: "Kalyans' Hotels",
    period: "2018 — 2020",
    location: "Khambhaliya, Gujarat, India",
    description:
      "Supervised inventory operations, stock verification, and material management.",
    responsibilities: [
      "Managed stock receiving, storage, issuing, and maintaining accurate inventory records.",
      "Monitored stock levels and ensured timely availability of materials.",
      "Maintained proper documentation and coordinated with relevant departments for smooth operations.",
      "Handled inventory auditing, record reconciliation, and organized warehouse storage facilities.",
    ],
  },
];
