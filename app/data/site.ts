const exp = "6+";
const dotNetExp = "4+";

export const siteConfig = {
  personal: {
    name: "Jatin",
    shortName: "Jatin",
    lastName: "Joshi",

    title: "Full-Stack .NET & Angular Developer",

    tagline:
      "Architecting scalable web applications, RESTful APIs, and cloud solutions with .NET, Angular, and Microsoft Azure.",

    description: `Full-Stack Developer with ${exp} years of experience engineering production web platforms, enterprise ERPs, and mobile applications using C#, .NET, Angular, Blazor, SQL Server, and Microsoft Azure.`,

    experience: exp,

    location: "Rajkot, Gujarat, India",

    availability: "Open to opportunities",
  },

  contact: {
    email: "jjdb04121997@gmail.com",
    emailLink: "mailto:jjdb04121997@gmail.com",
    phone: "",
    mobile: "9558137289",
    mobileLink: "tel:+919558137289",
    whatsappUrl: "https://wa.me/919558137289",
  },

  social: {
    linkedin: "https://www.linkedin.com/in/joshi-jatin-12b32b198/",
    github: "https://github.com/jatinjoshi1234",
  },

  resume: {
    url: "/resume",
    label: "Resume",
  },

  seo: {
    title: "Jatin Joshi | Full-Stack .NET & Angular Developer",

    description: `Jatin Joshi is a Full-Stack Developer with ${exp} years of experience specializing in .NET, Angular, Blazor, SQL Server, Ionic, and business application development.`,

    keywords: [
      "Jatin Joshi",
      ".NET Developer",
      "Angular Developer",
      "Full Stack Developer",
      "ASP.NET Core Developer",
      "C# Developer",
      "Blazor Developer",
      "SQL Server Developer",
      "Ionic Developer",
      "Freelance .NET Developer",
      "Freelance Angular Developer",
    ],
  },

  hero: {
    greeting: "Hi, I'm Jatin Joshi",

    title: "Full-Stack",

    highlightedTitle: ".NET & Angular",

    titleSuffix: "Developer",

    description:
      "I help businesses turn complex requirements into robust, high-performance web applications and cloud solutions.",

    secondaryDescription: `With ${exp} years of production experience across .NET, Angular, Blazor, SQL Server, and Microsoft Azure, I lead full-lifecycle software delivery — from database modeling and API architecture to responsive UIs and automated CI/CD deployments.`,

    primaryButton: {
      label: "View Selected Work",
      href: "/#projects",
    },

    secondaryButton: {
      label: "Let's Connect",
      href: "/#contact",
    },
  },

  stats: [
    {
      value: exp,
      label: "Years Experience",
    },
    {
      value: "10+",
      label: "Production Projects",
    },
    {
      value: ".NET & Angular",
      label: "Core Stack",
    },
  ],

  navigation: [
    {
      name: "Home",
      href: "/#home",
    },
    {
      name: "About",
      href: "/#about",
    },
    {
      name: "Services",
      href: "/#services",
    },
    {
      name: "Skills",
      href: "/#skills",
    },
    {
      name: "Projects",
      href: "/#projects",
    },
    {
      name: "Experience",
      href: "/#experience",
    },
    {
      name: "Contact",
      href: "/#contact",
    },
  ],

  about: {
    eyebrow: "About Me",

    title: "Engineering resilient software with a business-first mindset.",

    paragraphs: [
      `I'm a Full-Stack .NET Developer with ${exp} years of experience architecting and developing enterprise web applications, ERP platforms, RESTful APIs, and database-driven solutions.`,

      "My core expertise lies in the .NET ecosystem (C#, ASP.NET Core, .NET 9/10, Entity Framework Core) and modern Angular, alongside hands-on proficiency in Blazor Server, SQL Server, and Microsoft Azure cloud deployment. I specialize in building scalable 3-tier architectures, implementing strict role-based access control (RBAC & JWT), and optimizing complex SQL queries for maximum throughput.",

      "Whether designing a custom operations platform from scratch or migrating legacy desktop systems into scalable cloud web applications, I focus on clean maintainable code, system reliability, and measurable business value.",
    ],
  },

  services: {
    eyebrow: "Services",

    title: "Technical Expertise & Capabilities",

    description:
      "From full-lifecycle web application engineering to legacy modernization and Microsoft Azure cloud deployment, I build robust systems around real business needs.",
  },

  skills: {
    eyebrow: "Technical Skills",

    title: "Technologies & Frameworks",

    description:
      "A battle-tested technology stack focused on building reliable, scalable, and maintainable enterprise software.",
  },

  projects: {
    eyebrow: "Featured Work",

    title: "Selected Production Projects",

    description:
      "A showcase of enterprise applications, ERP platforms, and cloud deployments demonstrating full-stack engineering excellence.",
  },

  experienceSection: {
    eyebrow: "Experience",

    title: "Professional Journey",

    description: `Over ${exp} years of hands-on experience engineering, scaling, and delivering production web applications, high-performance RESTful APIs, and database-driven solutions using C#, ASP.NET Core, Angular, Blazor Server, SQL Server, and Microsoft Azure.`,

    year: exp,
    frontEnd: "Angular",
    backEnd: ".NET",
    dataBase: "Sql Server",
    mobile: "IONIC",
  },

  contactSection: {
    eyebrow: "Get In Touch",

    title: "Have a project in mind?",

    description:
      "Whether you need a new web application, an existing system improved, or help with a .NET and Angular project, I'd be happy to discuss your requirements.",

    availabilityLabel: "Availability",

    specializationLabel: "Specialization",

    specialization: ".NET · Angular · SQL Server",
  },

  footer: {
    description: "Full-Stack .NET & Angular Developer",

    copyright: "All rights reserved.",
  },
} as const;
