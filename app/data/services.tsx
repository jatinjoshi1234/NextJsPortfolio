export type Service = {
  number: string;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    number: "01",
    title: "Full-Stack Web Development",
    description:
      "End-to-end scalable enterprise solutions designed and built with ASP.NET Core, Angular, SQL Server, and clean multi-tier architecture.",
  },
  {
    number: "02",
    title: ".NET & REST API Engineering",
    description:
      "High-performance RESTful APIs, microservices, business workflows, RBAC security, JWT authentication, and third-party integrations.",
  },
  {
    number: "03",
    title: "Angular Frontend Architecture",
    description:
      "Responsive, maintainable single-page applications with modular component hierarchies, reactive state, and seamless API connectivity.",
  },
  {
    number: "04",
    title: "Blazor Server Applications",
    description:
      "Interactive real-time enterprise platforms, admin dashboards, and internal business tools utilizing Blazor Server and C#.",
  },
  {
    number: "05",
    title: "SQL Server & Data Modeling",
    description:
      "Relational database schema modeling, stored procedures, complex LINQ queries, indexing, and high-throughput T-SQL performance tuning.",
  },
  {
    number: "06",
    title: "Cloud Deployment & Azure DevOps",
    description:
      "Production deployment and infrastructure setup on Microsoft Azure (App Service, Azure SQL, Blob Storage) with automated CI/CD pipelines.",
  },
];
