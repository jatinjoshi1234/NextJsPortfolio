"use client";

import Link from "next/link";
import { useState } from "react";

export default function ResumePage() {
  const [isDownloading, setIsDownloading] = useState(false);

  const downloadResume = async (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (isDownloading) return;

    try {
      setIsDownloading(true);
      const response = await fetch("/resume.pdf");
      if (!response.ok) throw new Error("Failed to fetch resume");
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = blobUrl;
      link.setAttribute("download", "Jatin_Joshi_Resume.pdf");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => {
        window.URL.revokeObjectURL(blobUrl);
        setIsDownloading(false);
      }, 1200);
    } catch (err) {
      console.error("Blob download failed, using hidden iframe:", err);
      let iframe = document.getElementById(
        "pdf-download-frame"
      ) as HTMLIFrameElement;
      if (!iframe) {
        iframe = document.createElement("iframe");
        iframe.id = "pdf-download-frame";
        iframe.style.display = "none";
        document.body.appendChild(iframe);
      }
      iframe.src = "/resume.pdf";
      setIsDownloading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900 print:bg-white print:p-0">
      {/* Top Action Bar (hidden when printing) */}
      <div className="sticky top-0 z-50 border-b border-slate-300 bg-white/95 px-4 py-3 shadow-sm backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 transition hover:text-sky-600"
          >
            <span>←</span> Back to Portfolio
          </Link>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              type="button"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-slate-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                />
              </svg>
              Print / Save PDF
            </button>

            <button
              onClick={downloadResume}
              disabled={isDownloading}
              type="button"
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white shadow transition hover:bg-sky-500 disabled:opacity-75"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-4 w-4 ${isDownloading ? "animate-bounce" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              {isDownloading ? "Downloading..." : "Download CV (PDF)"}
            </button>
          </div>
        </div>
      </div>

      {/* CV Paper Container */}
      <div className="mx-auto max-w-[850px] px-3 py-6 sm:px-6 sm:py-10 print:max-w-none print:p-0">
        <article
          id="resume-content"
          className="rounded-sm border border-slate-200 bg-white p-7 text-[12.5px] leading-[1.38] text-slate-900 shadow-md sm:p-12 sm:text-[13px] print:border-none print:p-0 print:shadow-none"
          style={{
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
          }}
        >
          {/* Header */}
          <header className="text-center">
            <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Jatin Joshi
            </h1>

            <div className="my-2 h-[2px] w-full bg-blue-600" />

            <div className="text-[13.5px] font-bold text-slate-950 sm:text-[14.5px]">
              Software Developer | Full Stack .NET Developer
            </div>

            <div className="mt-1 text-[12px] leading-relaxed text-slate-900 sm:text-[12.5px]">
              <span>Rajkot, Gujarat, India</span>
              <span className="mx-1.5 text-slate-400">|</span>
              <span>+91 9558137289</span>
              <span className="mx-1.5 text-slate-400">|</span>
              <span>Email : </span>
              <a
                href="mailto:jjdb04121997@gmail.com"
                className="text-sky-700 underline hover:text-sky-900"
              >
                Jatin Joshi
              </a>
              <span className="mx-1.5 text-slate-400">|</span>
              <span>Portfolio: </span>
              <a
                href="https://jatin-joshi.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-700 underline hover:text-sky-900"
              >
                Jatin Joshi
              </a>
              <span className="mx-1.5 text-slate-400">|</span>
              <span>LinkedIn: </span>
              <a
                href="https://www.linkedin.com/in/joshi-jatin-12b32b198/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-700 underline hover:text-sky-900"
              >
                Jatin Joshi
              </a>
              <span className="mx-1.5 text-slate-400">|</span>
              <span>GitHub: </span>
              <a
                href="https://github.com/jatinjoshi1234"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-700 underline hover:text-sky-900"
              >
                Jatin Joshi
              </a>
            </div>
          </header>

          {/* Professional Summary */}
          <section className="mt-4">
            <h2 className="text-[14px] font-bold text-slate-950 sm:text-[15px]">
              Professional Summary
            </h2>
            <p className="mt-1 text-justify text-slate-800">
              <strong>Full Stack .NET Developer</strong> with{" "}
              <strong>6 years</strong> of experience developing production web
              applications using <strong>C#</strong>,{" "}
              <strong>ASP.NET Core</strong>, <strong>Angular</strong>,{" "}
              <strong>Blazor Server</strong>, <strong>SQL Server</strong>, and{" "}
              <strong>Azure DevOps</strong>. Experienced in{" "}
              <strong>RESTful API</strong> development and integration,{" "}
              <strong>role-based access control (RBAC)</strong>,{" "}
              <strong>OAuth</strong> and <strong>JWT authentication</strong>,
              responsive user interfaces, and enterprise business workflows.
              Skilled in performance optimization using{" "}
              <strong>Entity Framework Core</strong>, <strong>LINQ</strong>,{" "}
              <strong>stored procedures</strong>, and <strong>T-SQL</strong>.
            </p>
          </section>

          {/* Technical Skills */}
          <section className="mt-4">
            <h2 className="text-[14px] font-bold text-slate-950 sm:text-[15px]">
              Technical Skills
            </h2>
            <div className="mt-1 space-y-1 text-slate-800">
              <div>
                <strong>Languages:</strong> C#, TypeScript, JavaScript, SQL
              </div>
              <div>
                <strong>Backend:</strong> .NET, .NET Framework, ASP.NET Core,
                ASP.NET MVC, Blazor Server, REST APIs, Microservices
              </div>
              <div>
                <strong>Frontend:</strong> Angular, HTML, CSS, Bootstrap, jQuery,
                Ionic
              </div>
              <div>
                <strong>Database:</strong> SQL Server, Entity Framework, Entity
                Framework Core, LINQ, T-SQL, Stored Procedures
              </div>
              <div>
                <strong>Security and Integrations:</strong> OAuth 2.0, JWT,
                RBAC, SignalR, WhatsApp API, OneSignal, Flywire, Zoho CRM
              </div>
              <div>
                <strong>DevOps and Delivery:</strong> Azure DevOps, Cloud
                Deployment, Azure App Service, Agile, Sprint Planning, Code
                Review, Requirements Analysis, Troubleshooting, Issue Triage,
                Technical Documentation
              </div>
            </div>
          </section>

          {/* Professional Experience */}
          <section className="mt-4">
            <h2 className="text-[14px] font-bold text-slate-950 sm:text-[15px]">
              Professional Experience
            </h2>

            {/* Role 1 */}
            <div className="mt-2.5 [break-inside:avoid]">
              <div className="font-bold text-slate-950">
                .NET / Blazor / Angular Developer
              </div>
              <div className="text-[12px] italic text-slate-700 sm:text-[12.5px]">
                Connectus Infoway Pvt. Ltd. | Rajkot, Gujarat | 01 Nov 2022 – 16
                Oct 2026
              </div>
              <ul className="mt-1 list-disc space-y-1 pl-4 text-slate-800">
                <li>
                  Develop and integrate <strong>20+ REST APIs</strong> per
                  sprint to support business logic and third-party platform
                  communication.
                </li>
                <li>
                  Build full stack enterprise applications using{" "}
                  <strong>C#</strong>, <strong>.NET</strong>,{" "}
                  <strong>ASP.NET Core</strong>, <strong>Angular</strong>,{" "}
                  <strong>Blazor Server</strong>, and <strong>SQL Server</strong>.
                </li>
                <li>
                  Implement <strong>role-based access control (RBAC)</strong>{" "}
                  using <strong>OAuth</strong> and{" "}
                  <strong>JWT authentication</strong> across internal workflows
                  and applications.
                </li>
                <li>
                  Optimize database performance using{" "}
                  <strong>Entity Framework Core</strong>, <strong>LINQ</strong>,{" "}
                  <strong>stored procedures</strong>, and <strong>T-SQL</strong>.
                </li>
                <li>
                  Design modular <strong>Angular components</strong> and
                  responsive user interfaces for business workflows.
                </li>
                <li>
                  Support <strong>cloud deployment</strong>,{" "}
                  <strong>Azure DevOps pipelines</strong>, troubleshooting, issue
                  triage, and technical documentation.
                </li>
                <li>
                  Collaborate with cross-functional teams to analyze
                  requirements, plan sprints, review code, and deliver features.
                </li>
              </ul>
            </div>

            {/* Role 2 */}
            <div className="mt-3.5 [break-inside:avoid]">
              <div className="font-bold text-slate-950">
                Junior .NET and Angular Developer
              </div>
              <div className="text-[12px] italic text-slate-700 sm:text-[12.5px]">
                Mehta Web solutions | Jamnagar, Gujarat | 2020 - 2022
              </div>
              <ul className="mt-1 list-disc space-y-1 pl-4 text-slate-800">
                <li>
                  Resolved <strong>10+ weekly support tickets</strong> by
                  troubleshooting .NET and Angular web application issues.
                </li>
                <li>
                  Developed web applications and backend services using{" "}
                  <strong>C#</strong>, <strong>.NET Framework</strong>,{" "}
                  <strong>Angular</strong>, and <strong>SQL Server</strong>.
                </li>
                <li>
                  Built administrative dashboards, custom data tables, reporting
                  features, and CRUD modules.
                </li>
                <li>
                  Improved data entry, editing, and record-management workflows
                  across internal web applications.
                </li>
                <li>
                  Optimized <strong>SQL queries</strong> and{" "}
                  <strong>Entity Framework</strong> code to improve data-layer
                  efficiency and application performance.
                </li>
                <li>
                  Used <strong>TypeScript</strong> and{" "}
                  <strong>ASP.NET Core</strong> to deliver integrated frontend and
                  backend features.
                </li>
              </ul>
            </div>
          </section>

          {/* Projects */}
          <section className="mt-4">
            <h2 className="text-[14px] font-bold text-slate-950 sm:text-[15px]">
              Projects
            </h2>

            {/* Project 1: Advocate Tracking Management System at the VERY TOP with URL and Click to Open */}
            <div className="mt-3 [break-inside:avoid]">
              <div className="flex flex-wrap items-baseline gap-1.5">
                <a
                  href="https://jurishelm-cmg6ewfvbva6ejgt.centralindia-01.azurewebsites.net/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-sky-700 underline hover:text-sky-900"
                  title="Click to open live project"
                >
                  Advocate Tracking Management System
                </a>
                <span className="text-xs font-semibold text-blue-700">
                  (Personal Client Project)
                </span>
                <span className="text-[11.5px] text-sky-700 sm:text-xs">
                  —{" "}
                  <a
                    href="https://jurishelm-cmg6ewfvbva6ejgt.centralindia-01.azurewebsites.net/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-sky-900"
                  >
                    jurishelm.azurewebsites.net
                  </a>
                </span>
              </div>
              <div className="mt-0.5 text-slate-800">
                <strong>Technologies:</strong> <strong>.NET 10</strong>,{" "}
                <strong>ASP.NET MVC</strong>, <strong>C#</strong>,{" "}
                <strong>SQL Server</strong>,{" "}
                <strong>Microsoft Azure (App Service, Azure SQL, Blob Storage)</strong>,{" "}
                <strong>Azure DevOps CI/CD</strong>, <strong>Bootstrap</strong>,{" "}
                <strong>Reporting</strong>
              </div>
              <ul className="mt-1 list-disc space-y-1 pl-4 text-slate-800">
                <li>
                  Delivered a comprehensive legal case-management platform as a{" "}
                  <strong>solo full-stack developer</strong> for a personal
                  client, handling{" "}
                  <strong>
                    100% of the architecture, database modeling, full-stack
                    development, and Azure cloud deployment
                  </strong>
                  .
                </li>
                <li>
                  Engineered centralized modules for{" "}
                  <strong>case tracking</strong>,{" "}
                  <strong>litigant/parties records</strong>,{" "}
                  <strong>court hearings scheduling & calendar alerts</strong>,{" "}
                  <strong>court orders repository</strong>,{" "}
                  <strong>advocate management</strong>, and{" "}
                  <strong>fee billing</strong>.
                </li>
                <li>
                  Architected and deployed the production cloud environment on{" "}
                  <strong>Microsoft Azure</strong> utilizing{" "}
                  <strong>Azure App Service</strong> and{" "}
                  <strong>Azure SQL Database</strong> with automated{" "}
                  <strong>Azure DevOps CI/CD pipelines</strong>, guaranteeing{" "}
                  <strong>99.9% uptime</strong> and zero-downtime releases.
                </li>
                <li>
                  Integrated <strong>Azure Blob Storage</strong> with secured
                  access tokens for encrypted storage and fast retrieval of
                  heavy legal documents, petitions, and court orders.
                </li>
                <li>
                  Implemented granular{" "}
                  <strong>Role-Based Access Control (RBAC)</strong> ensuring
                  strict data isolation and confidentiality between senior
                  advocates, associates, and clients.
                </li>
                <li>
                  Developed automated{" "}
                  <strong>
                    billing, invoice generation, payment processing
                  </strong>
                  , and <strong>custom reporting dashboards</strong> for
                  real-time tracking of case timelines and revenue.
                </li>
              </ul>
            </div>

            {/* Project 2: Raats Motorsports Platform with space on header top */}
            <div className="mt-4 [break-inside:avoid]">
              <div className="font-bold text-slate-950">
                Raats Motorsports Platform
              </div>
              <div className="text-slate-800">
                <strong>Technologies:</strong> .NET 9, Angular 21, Entity
                Framework Core 10, REST APIs
              </div>
              <p className="mt-0.5 text-slate-800">
                Developed an operations management platform for tyre services,
                including quotation management, appointment scheduling,
                logistics coordination, workflow automation, and role-based
                access control.
              </p>
            </div>

            {/* Project 3: Villa Management ERP with space on header top */}
            <div className="mt-4 [break-inside:avoid]">
              <div className="font-bold text-slate-950">
                Villa Management ERP
              </div>
              <div className="text-slate-800">
                <strong>Technologies:</strong> Blazor Server, .NET 9, SQL Server,
                Flywire, Zoho CRM, REST APIs
              </div>
              <p className="mt-0.5 text-slate-800">
                Built ERP modules for property and reservation management,
                quotation generation, multi-currency payment processing, and
                third-party CRM and payment gateway integrations.
              </p>
            </div>

            {/* Project 4: Prognosis Finance ERP with space on header top */}
            <div className="mt-4 [break-inside:avoid]">
              <div className="font-bold text-slate-950">
                Prognosis Finance ERP
              </div>
              <div className="text-slate-800">
                <strong>Technologies:</strong> ASP.NET Core, C#, JavaScript,
                jQuery, SQL Server, Entity Framework Core, REST APIs, WhatsApp
                API
              </div>
              <p className="mt-0.5 text-slate-800">
                Migrated legacy desktop workflows to a web-based finance ERP
                system and developed business modules, API services, database
                functionality, and WhatsApp messaging integration.
              </p>
            </div>

            {/* Project 5: Horizon Health Insurance Platform with space on header top */}
            <div className="mt-4 [break-inside:avoid]">
              <div className="font-bold text-slate-950">
                Horizon Health Insurance Platform
              </div>
              <div className="text-slate-800">
                <strong>Technologies:</strong> ASP.NET Core 5, Angular 13+, SQL
                Server, REST APIs
              </div>
              <p className="mt-0.5 text-slate-800">
                Developed and maintained modules for underwriting, pharmacy
                benefit management, claims processing, sales operations, and
                financial operations.
              </p>
            </div>

            {/* Project 6: Matrimonial Platform with space on header top */}
            <div className="mt-4 [break-inside:avoid]">
              <div className="font-bold text-slate-950">
                Matrimonial Platform
              </div>
              <div className="text-slate-800">
                <strong>Technologies:</strong> .NET Framework 4.8, ASP.NET MVC,
                C#, Entity Framework, jQuery, REST APIs
              </div>
              <p className="mt-0.5 text-slate-800">
                Developed responsive web UI, backend APIs, CRUD operations, user
                profile management, partner preferences, and core business
                workflows.
              </p>
            </div>

            {/* Project 7: Matrimonial Mobile Application with space on header top */}
            <div className="mt-4 [break-inside:avoid]">
              <div className="font-bold text-slate-950">
                Matrimonial Mobile Application
              </div>
              <div className="text-slate-800">
                <strong>Technologies:</strong> Ionic, Angular 13, .NET
                Framework 4.8, C#, REST APIs, SignalR, OneSignal
              </div>
              <p className="mt-0.5 text-slate-800">
                Developed cross-platform mobile application features, integrated
                RESTful .NET APIs, implemented real-time chat with SignalR, and
                configured push notifications using OneSignal.
              </p>
            </div>
          </section>

          {/* Education */}
          <section className="mt-5 [break-inside:avoid]">
            <h2 className="text-[14px] font-bold text-slate-950 sm:text-[15px]">
              Education
            </h2>
            <div className="mt-1">
              <div className="font-bold text-slate-950">
                Bachelor of Computer Applications (BCA), Computer Science
              </div>
              <div className="text-[12px] italic text-slate-700 sm:text-[12.5px]">
                Saurashtra University | Jamnagar, Gujarat | March 2018
              </div>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
