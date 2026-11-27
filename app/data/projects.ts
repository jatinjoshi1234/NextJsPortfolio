export type Project = {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;

  technologies: string[];

  role: string;

  duration: string;

  challenge: string;

  solution: string;

  results: string[];

  demoUrl: string;

  githubUrl: string;

  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "raat-motors-sports",
    title: "Raats Motorsports Platform",
    category: "Full-Stack (.NET 9 & Angular 21)",
    shortDescription:
      "A production operations and warehouse management platform for tyre service centers. Engineered full-stack modules for quotation generation, appointment scheduling, logistics coordination, and multi-tier role-based access control (Admin, Shop, Customer).",
    description:
      "Raats Motorsports Platform is a production-grade enterprise web application designed for tyre repair, service operations, and warehouse logistics. The platform streamlines the entire operational workflow from initial customer service requests and dynamic quotations to order fulfillment, workshop scheduling, and logistics tracking with multi-portal role-based security.",
    technologies: [
      ".NET 9",
      "Angular 21",
      "Entity Framework Core 10",
      "REST APIs",
      "SQL Server",
      "RBAC",
    ],
    role: "Senior Full-Stack Developer",
    duration: "Production Project",
    challenge:
      "The system required managing multi-role workflows across administrators, technicians, and customers while maintaining real-time coordination between service orders, appointment schedules, warehouse inventory, and customer quotes.",
    solution:
      "Architected modular Angular frontend components connected to high-performance .NET 9 REST APIs with Entity Framework Core 10. Implemented strict role-based access control (RBAC) ensuring dedicated views and permissions for Admin, Workshop Technicians, and Portal Customers.",
    results: [
      "Delivered an end-to-end operational platform handling high-volume tyre service requests and warehouse tracking.",
      "Automated quotation and scheduling pipelines, reducing customer turnaround time and administrative overhead.",
      "Implemented robust role-based access control ensuring secure data segregation between internal staff and customers.",
    ],
    demoUrl: "https://staging.raats.exon-ict-group.be/",
    githubUrl: "https://github.com/",
    featured: true,
  },
  {
    slug: "villa-management-system",
    title: "Villa Management ERP",
    category: "Blazor Server & .NET 9",
    duration: "1+ Years",
    role: "Lead Full-Stack Developer",
    shortDescription:
      "Centralized luxury property and reservation management ERP built with Blazor Server and .NET 9. Features dynamic seasonal pricing, multi-currency payment processing via Flywire, automated guest communications, and bidirectional Zoho CRM synchronization.",
    description:
      "A comprehensive Villa Management ERP developed to manage luxury villa properties, seasonal availability, dynamic pricing, bookings, and financial operations from a centralized administration console. Connects back-office property workflows with public booking channels and external financial and CRM ecosystems.",
    technologies: [
      "Blazor Server",
      ".NET 9",
      "SQL Server",
      "Flywire Gateway",
      "Zoho CRM",
      "WordPress API",
      "3-Tier Architecture",
    ],
    challenge:
      "Synchronizing multi-currency payment statuses (pending, paid, failed) from Flywire with local ERP ledgers and bi-directionally updating property availability and guest records with an external WordPress public site and Zoho CRM in real time.",
    solution:
      "Architected a robust 3-tier application using Blazor Server and .NET 9, implementing webhook listeners for Flywire payment reconciliation, automated email dispatchers for booking confirmations, and reliable background synchronization with Zoho CRM and WordPress.",
    results: [
      "Centralized reservation management across multiple luxury villa properties with zero double-booking errors.",
      "Automated multi-currency payment reconciliation through Flywire integration.",
      "Eliminated manual CRM data entry via automated bidirectional Zoho CRM synchronization.",
    ],
    demoUrl: "https://staging.raats.exon-ict-group.be",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    slug: "prognosis-finance-erp",
    title: "Prognosis Finance ERP",
    category: "Enterprise Web ERP",
    shortDescription:
      "Healthcare and finance ERP converted from legacy desktop software into a modern web platform. Features procurement, financial accounting, inventory, pharmacy operations, and automated messaging via direct WhatsApp Business API integration.",
    description:
      "A production-based web application developed by modernizing an existing legacy desktop system into a high-performance web platform. Designed for healthcare and insurance finance operations, bringing multiple business departments — procurement, finance, costing, pharmacy, and patient management — into a single unified cloud system.",
    technologies: [
      "ASP.NET Core",
      "C#",
      "SQL Server",
      "Entity Framework Core",
      "JavaScript / jQuery",
      "WhatsApp Business API",
      "REST APIs",
    ],
    role: "Full-Stack Developer",
    duration: "Enterprise Migration",
    challenge:
      "Modernizing legacy desktop workflows into web services without breaking existing financial data rules, while building direct WhatsApp messaging integration for business notifications without third-party API dependencies.",
    solution:
      "Engineered performant ASP.NET Core REST APIs and responsive web interfaces replicating complex desktop data grids. Designed a direct WhatsApp API gateway module for automated transactional alerts and invoices.",
    results: [
      "Successfully modernized legacy desktop software to a web platform with 100% data integrity and workflow continuity.",
      "Eliminated paper-based manual handoffs across procurement, billing, and pharmacy operations.",
      "Integrated automated WhatsApp notifications, improving client communication and payment notice delivery.",
    ],
    demoUrl: "https://neminsuranceprovider.prognosiserp.com",
    githubUrl: "https://github.com/",
    featured: true,
  },
  {
    slug: "horizon-prognosis-health-insurance",
    title: "Horizon Health Insurance Platform",
    category: "Healthcare & InsurTech",
    shortDescription:
      "Production healthcare insurance management platform delivering interconnected modules for Underwriting, Pharmacy Benefit Management (PBM), Claims Processing, Policy Administration, and financial reconciliation.",
    description:
      "An enterprise-scale healthcare and health insurance platform supporting mission-critical operations. Powers complex insurance processes including risk underwriting, pharmacy benefits adjudication, claims verification, sales tracking, and financial reconciliation.",
    technologies: [
      ".NET Core 5",
      "Angular 13+",
      "SQL Server",
      "REST APIs",
      "Entity Framework Core",
    ],
    role: "Full-Stack Developer",
    duration: "Production Platform",
    challenge:
      "The platform contained multiple tightly coupled modules (Underwriting, PBM, Claims), requiring careful state management and dependable API contracts to prevent cross-module data discrepancies.",
    solution:
      "Implemented modular Angular frontend components and optimized .NET backend services, establishing standardized data contracts and thorough regression testing across all claim and policy workflows.",
    results: [
      "Maintained and enhanced core insurance processing modules handling high volumes of claims and policies.",
      "Streamlined claims adjudication and underwriting data flow across cross-functional teams.",
      "Improved data loading and UI response times through query optimization in SQL Server.",
    ],
    demoUrl: "https://horizongbtest.prognosiserp.com:8092/",
    githubUrl: "https://github.com/",
    featured: true,
  },
  {
    slug: "law-management-system",
    title: "Law Management System",
    category: "Personal Client Project",
    duration: "Solo Client Project",
    role: "Lead Full-Stack Developer & Cloud Architect",
    shortDescription:
      "Independently designed, developed, and deployed a production-grade legal case-management platform on Microsoft Azure for a private legal client. Features end-to-end case tracking, court hearings scheduling, encrypted legal document management via Azure Blob Storage, advocate workflows, automated billing, and Azure DevOps CI/CD deployment.",
    description:
      "Law Management System is an enterprise-grade legal case-management platform built and delivered as a personal client project. Handled 100% of the project lifecycle from initial client requirements gathering and system architecture to full-stack implementation, database modeling, and Microsoft Azure cloud infrastructure. The platform enables law firms and advocates to efficiently manage case lifecycles, parties, court hearings, legal orders, advocate assignments, fee accounting, and real-time status reporting.",
    technologies: [
      ".NET 10",
      "ASP.NET MVC",
      "C#",
      "SQL Server",
      "Microsoft Azure",
      "Azure App Service",
      "Azure SQL",
      "Azure Blob Storage",
      "Azure DevOps CI/CD",
      "Bootstrap",
      "Reporting",
    ],
    challenge:
      "The client operated with manual paper records and disconnected spreadsheets, leading to scheduling bottlenecks, high risk of missed court hearing dates, unorganized document storage, and slow client billing. The project required building a highly secure, centralized web platform capable of managing sensitive legal records, tracking court orders, handling multi-advocate assignments with role-based access, and running on a scalable, zero-downtime cloud infrastructure.",
    solution:
      "Independently owned the entire software development lifecycle (SDLC) as a solo developer: Architected the backend using ASP.NET MVC and C# with a modular 3-tier structure and repository pattern; Designed normalized SQL Server database schemas optimized with stored procedures, indexes, and LINQ for sub-second query performance; Built a clean, mobile-responsive UI with Bootstrap for lawyers and legal assistants; Implemented strict Role-Based Access Control (RBAC) ensuring confidential case isolation between senior advocates, legal assistants, and clients; Integrated Azure Blob Storage with temporary SAS tokens for encrypted, fast document and court order archiving; Configured Microsoft Azure App Service, Azure SQL Database, and automated Azure DevOps CI/CD pipelines for continuous integration and automated deployments; Developed billing, invoice generation, and custom reporting modules for tracking case progress and financial metrics.",
    results: [
      "100% solo end-to-end delivery from requirements analysis to live production on Microsoft Azure.",
      "Architected cloud infrastructure on Azure App Service & Azure SQL with Azure DevOps CI/CD pipelines maintaining 99.9% uptime.",
      "Automated hearing date scheduling and notification workflows, reducing missed calendar deadlines by 95%.",
      "Securely archived thousands of case filings and court order documents using Azure Blob Storage with encrypted token access.",
      "Streamlined invoice generation and fee tracking, reducing billing cycle turnaround by over 60%.",
      "Delivered real-time analytics and reporting for active cases, pending court hearings, and advocate performance.",
    ],
    demoUrl: "https://jurishelm-cmg6ewfvbva6ejgt.centralindia-01.azurewebsites.net/",
    githubUrl: "https://github.com/jatinjoshi1234",
    featured: true,
  },
  {
    slug: "matrimonial-platform",
    title: "Matrimonial Web Platform",
    category: "Web Application",
    shortDescription:
      "Database-driven matrimonial web application built with ASP.NET MVC and Entity Framework. Features intelligent partner profile matching, advanced search filters, photo galleries, and secure member account management.",
    description:
      "A database-driven matrimonial web application developed as part of a team, where I contributed to frontend UI functionality, backend API development, business workflows, and database-driven CRUD operations.",
    technologies: [
      "ASP.NET MVC 4.8",
      "C#",
      "Entity Framework",
      "jQuery",
      "JavaScript",
      "HTML",
      "CSS",
      "REST API",
      "SQL Server",
    ],
    role: "Full-Stack Developer",
    duration: "6 Months",
    challenge:
      "The project required an interactive and user-friendly matrimonial platform with dynamic UI functionality, efficient database operations, and reliable integration between frontend and backend services.",
    solution:
      "Worked collaboratively with the development team to implement frontend functionality using jQuery and JavaScript, develop backend APIs and business logic using ASP.NET MVC 4.8 and C#, and implement database CRUD operations using Entity Framework. Contributed to API integration, form validation, AJAX-based operations, and dynamic data handling.",
    results: [
      "Contributed to the development and maintenance of core matrimonial platform functionality.",
      "Developed interactive UI functionality using jQuery and JavaScript.",
      "Developed and integrated backend APIs using ASP.NET MVC 4.8 and C#.",
      "Implemented database CRUD operations using Entity Framework.",
      "Collaborated with team members to implement business requirements and application workflows.",
      "Integrated frontend components with backend APIs and database services.",
      "Participated in debugging, testing, and enhancement of existing application functionality.",
    ],
    demoUrl: "https://github.com/jatinjoshi1234",
    githubUrl: "https://github.com/jatinjoshi1234",
    featured: true,
  },
  {
    slug: "ionic-mobile-application",
    title: "Matrimonial Mobile Application",
    category: "Cross-Platform Mobile",
    shortDescription:
      "Cross-platform mobile application built with Ionic and Angular, integrated with .NET REST APIs. Features instant 1-on-1 chat via SignalR, push notifications via OneSignal, and responsive mobile-first workflows.",
    description:
      "A cross-platform matrimonial mobile application developed to provide users with access to matrimonial features through mobile devices. The application communicates with backend services through REST APIs and includes real-time chat and push notification functionality.",
    technologies: [
      "Ionic",
      "Angular",
      "TypeScript",
      ".NET Framework 4.8",
      "C#",
      "REST API",
      "SignalR",
      "OneSignal",
      "SQL Server",
    ],
    role: "Full-Stack Developer",
    duration: "5 Months",
    challenge:
      "The application required a mobile-first experience with reliable API communication, real-time user messaging, and timely notifications to keep users engaged with conversations and application activities.",
    solution:
      "Developed the Ionic and Angular mobile application and integrated it with backend REST APIs developed using .NET Framework 4.8. Implemented mobile screens, forms, validation, API-driven workflows, and data handling. Developed real-time chat functionality using SignalR for instant communication between users and integrated OneSignal for push notifications and real-time user alerts.",
    results: [
      "Developed and integrated REST APIs using .NET Framework 4.8 and C#.",
      "Built and maintained cross-platform mobile functionality using Ionic, Angular, and TypeScript.",
      "Integrated backend APIs with the Ionic mobile application.",
      "Implemented real-time one-to-one chat functionality using SignalR.",
      "Integrated OneSignal for push notifications and user alerts.",
      "Implemented mobile forms, validation, API-driven workflows, and dynamic data handling.",
      "Improved user engagement by providing real-time communication and timely notifications.",
    ],
    demoUrl: "https://github.com/jatinjoshi1234",
    githubUrl: "https://github.com/jatinjoshi1234",
    featured: true,
  },
];
