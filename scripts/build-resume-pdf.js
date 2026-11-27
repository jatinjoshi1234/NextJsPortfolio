const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const resumeHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Jatin Joshi - Resume</title>
<style>
  @page {
    size: A4;
    margin: 11mm 14mm 11mm 14mm;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    font-size: 9.1pt;
    line-height: 1.36;
    color: #111827;
    background: #ffffff;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .resume-container {
    max-width: 100%;
    margin: 0 auto;
  }
  /* Header */
  .header {
    text-align: center;
    margin-bottom: 7px;
  }
  .candidate-name {
    font-size: 20pt;
    font-weight: 700;
    color: #0f172a;
    letter-spacing: -0.3px;
    margin-bottom: 4px;
  }
  .blue-divider {
    width: 100%;
    height: 1.5px;
    background-color: #2563eb;
    margin: 4px 0 5px 0;
  }
  .candidate-title {
    font-size: 10pt;
    font-weight: 700;
    color: #0f172a;
    margin-bottom: 3px;
  }
  .contact-info {
    font-size: 8.7pt;
    color: #111827;
    line-height: 1.35;
  }
  .contact-info a {
    color: #1d70b8;
    text-decoration: underline;
  }
  .sep {
    margin: 0 4px;
    color: #64748b;
  }

  /* Section */
  .section {
    margin-top: 9px;
  }
  .section-title {
    font-size: 10.5pt;
    font-weight: 700;
    color: #0f172a;
    margin-bottom: 3px;
  }

  /* Text & Lists */
  p.summary-text {
    font-size: 9pt;
    line-height: 1.38;
    text-align: justify;
    color: #1f2937;
  }
  strong {
    font-weight: 700;
    color: #0f172a;
  }

  /* Skills */
  .skills-list {
    display: flex;
    flex-direction: column;
    gap: 2.5px;
  }
  .skill-item {
    font-size: 8.9pt;
    line-height: 1.34;
    color: #1f2937;
  }
  .skill-item strong {
    font-weight: 700;
    color: #0f172a;
  }

  /* Experience */
  .exp-item {
    margin-top: 6px;
    margin-bottom: 5px;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .exp-role {
    font-size: 9.4pt;
    font-weight: 700;
    color: #0f172a;
  }
  .exp-meta {
    font-size: 8.7pt;
    font-style: italic;
    color: #1f2937;
    margin-bottom: 2.5px;
  }
  ul.bullets {
    list-style-type: disc;
    margin-left: 17px;
  }
  ul.bullets li {
    font-size: 8.8pt;
    line-height: 1.34;
    color: #1f2937;
    margin-bottom: 2px;
  }

  /* Projects - with generous top space in every project header */
  .project-item {
    margin-top: 11px;
    margin-bottom: 4px;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .project-header-line {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 1.5px;
  }
  .project-name {
    font-size: 9.5pt;
    font-weight: 700;
    color: #0f172a;
  }
  a.project-name-link {
    font-size: 9.5pt;
    font-weight: 700;
    color: #1d70b8;
    text-decoration: underline;
    cursor: pointer;
  }
  a.project-name-link:hover {
    color: #0f172a;
  }
  .project-tag {
    font-size: 8.3pt;
    font-weight: 600;
    color: #2563eb;
  }
  .project-url-badge {
    font-size: 8.2pt;
    color: #1d70b8;
  }
  .project-url-badge a {
    color: #1d70b8;
    text-decoration: underline;
  }
  .project-tech {
    font-size: 8.8pt;
    color: #1f2937;
    margin-bottom: 2px;
  }
  .project-desc {
    font-size: 8.8pt;
    line-height: 1.34;
    color: #1f2937;
  }
  .project-bullets {
    list-style-type: disc;
    margin-left: 17px;
    margin-top: 2px;
  }
  .project-bullets li {
    font-size: 8.7pt;
    line-height: 1.33;
    color: #1f2937;
    margin-bottom: 2px;
  }

  /* Education */
  .edu-item {
    margin-top: 6px;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .edu-degree {
    font-size: 9.4pt;
    font-weight: 700;
    color: #0f172a;
  }
  .edu-meta {
    font-size: 8.8pt;
    font-style: italic;
    color: #1f2937;
  }
</style>
</head>
<body>
<div class="resume-container">
  <!-- Header -->
  <header class="header">
    <h1 class="candidate-name">Jatin Joshi</h1>
    <div class="blue-divider"></div>
    <div class="candidate-title">Software Developer | Full Stack .NET Developer</div>
    <div class="contact-info">
      Rajkot, Gujarat, India <span class="sep">|</span>
      +91 9558137289 <span class="sep">|</span>
      Email : <a href="mailto:jjdb04121997@gmail.com">Jatin Joshi</a> <span class="sep">|</span>
      Portfolio: <a href="https://jatin-joshi.vercel.app">Jatin Joshi</a> <span class="sep">|</span>
      LinkedIn: <a href="https://www.linkedin.com/in/joshi-jatin-12b32b198/">Jatin Joshi</a> <span class="sep">|</span>
      GitHub: <a href="https://github.com/jatinjoshi1234">Jatin Joshi</a>
    </div>
  </header>

  <!-- Professional Summary -->
  <section class="section">
    <h2 class="section-title">Professional Summary</h2>
    <p class="summary-text">
      <strong>Full Stack .NET Developer</strong> with <strong>6 years</strong> of experience developing production web applications using <strong>C#</strong>, <strong>ASP.NET Core</strong>, <strong>Angular</strong>, <strong>Blazor Server</strong>, <strong>SQL Server</strong>, and <strong>Azure DevOps</strong>. Experienced in <strong>RESTful API</strong> development and integration, <strong>role-based access control (RBAC)</strong>, <strong>OAuth</strong> and <strong>JWT authentication</strong>, responsive user interfaces, and enterprise business workflows. Skilled in performance optimization using <strong>Entity Framework Core</strong>, <strong>LINQ</strong>, <strong>stored procedures</strong>, and <strong>T-SQL</strong>.
    </p>
  </section>

  <!-- Technical Skills -->
  <section class="section">
    <h2 class="section-title">Technical Skills</h2>
    <div class="skills-list">
      <div class="skill-item"><strong>Languages:</strong> C#, TypeScript, JavaScript, SQL</div>
      <div class="skill-item"><strong>Backend:</strong> .NET, .NET Framework, ASP.NET Core, ASP.NET MVC, Blazor Server, REST APIs, Microservices</div>
      <div class="skill-item"><strong>Frontend:</strong> Angular, HTML, CSS, Bootstrap, jQuery, Ionic</div>
      <div class="skill-item"><strong>Database:</strong> SQL Server, Entity Framework, Entity Framework Core, LINQ, T-SQL, Stored Procedures</div>
      <div class="skill-item"><strong>Security and Integrations:</strong> OAuth 2.0, JWT, RBAC, SignalR, WhatsApp API, OneSignal, Flywire, Zoho CRM</div>
      <div class="skill-item"><strong>DevOps and Delivery:</strong> Azure DevOps, Cloud Deployment, Azure App Service, Agile, Sprint Planning, Code Review, Requirements Analysis, Troubleshooting, Issue Triage, Technical Documentation</div>
    </div>
  </section>

  <!-- Professional Experience -->
  <section class="section">
    <h2 class="section-title">Professional Experience</h2>
    
    <div class="exp-item">
      <div class="exp-role">.NET / Blazor / Angular Developer</div>
      <div class="exp-meta">Connectus Infoway Pvt. Ltd. | Rajkot, Gujarat | 01 Nov 2022 – 16 Oct 2026</div>
      <ul class="bullets">
        <li>Develop and integrate <strong>20+ REST APIs</strong> per sprint to support business logic and third-party platform communication.</li>
        <li>Build full stack enterprise applications using <strong>C#</strong>, <strong>.NET</strong>, <strong>ASP.NET Core</strong>, <strong>Angular</strong>, <strong>Blazor Server</strong>, and <strong>SQL Server</strong>.</li>
        <li>Implement <strong>role-based access control (RBAC)</strong> using <strong>OAuth</strong> and <strong>JWT authentication</strong> across internal workflows and applications.</li>
        <li>Optimize database performance using <strong>Entity Framework Core</strong>, <strong>LINQ</strong>, <strong>stored procedures</strong>, and <strong>T-SQL</strong>.</li>
        <li>Design modular <strong>Angular components</strong> and responsive user interfaces for business workflows.</li>
        <li>Support <strong>cloud deployment</strong>, <strong>Azure DevOps pipelines</strong>, troubleshooting, issue triage, and technical documentation.</li>
        <li>Collaborate with cross-functional teams to analyze requirements, plan sprints, review code, and deliver features.</li>
      </ul>
    </div>

    <div class="exp-item">
      <div class="exp-role">Junior .NET and Angular Developer</div>
      <div class="exp-meta">Mehta Web solutions | Jamnagar, Gujarat | 2020 - 2022</div>
      <ul class="bullets">
        <li>Resolved <strong>10+ weekly support tickets</strong> by troubleshooting .NET and Angular web application issues.</li>
        <li>Developed web applications and backend services using <strong>C#</strong>, <strong>.NET Framework</strong>, <strong>Angular</strong>, and <strong>SQL Server</strong>.</li>
        <li>Built administrative dashboards, custom data tables, reporting features, and CRUD modules.</li>
        <li>Improved data entry, editing, and record-management workflows across internal web applications.</li>
        <li>Optimized <strong>SQL queries</strong> and <strong>Entity Framework</strong> code to improve data-layer efficiency and application performance.</li>
        <li>Used <strong>TypeScript</strong> and <strong>ASP.NET Core</strong> to deliver integrated frontend and backend features.</li>
      </ul>
    </div>
  </section>

  <!-- Projects -->
  <section class="section">
    <h2 class="section-title">Projects</h2>

    <!-- Project 1: Advocate Tracking Management System at the VERY TOP with URL and Click to Open -->
    <div class="project-item">
      <div class="project-header-line">
        <a href="https://jurishelm-cmg6ewfvbva6ejgt.centralindia-01.azurewebsites.net/" target="_blank" class="project-name-link" title="Click to open live project">Advocate Tracking Management System</a>
        <span class="project-tag">(Personal Client Project)</span>
        <span class="project-url-badge">— <a href="https://jurishelm-cmg6ewfvbva6ejgt.centralindia-01.azurewebsites.net/" target="_blank">jurishelm.azurewebsites.net</a></span>
      </div>
      <div class="project-tech"><strong>Technologies:</strong> <strong>.NET 10</strong>, <strong>ASP.NET MVC</strong>, <strong>C#</strong>, <strong>SQL Server</strong>, <strong>Microsoft Azure (App Service, Azure SQL, Blob Storage)</strong>, <strong>Azure DevOps CI/CD</strong>, <strong>Bootstrap</strong>, <strong>Reporting</strong></div>
      <ul class="project-bullets">
        <li>Delivered a comprehensive legal case-management platform as a <strong>solo full-stack developer</strong> for a personal client, handling <strong>100% of the architecture, database modeling, full-stack development, and Azure cloud deployment</strong>.</li>
        <li>Engineered centralized modules for <strong>case tracking</strong>, <strong>litigant/parties records</strong>, <strong>court hearings scheduling & calendar alerts</strong>, <strong>court orders repository</strong>, <strong>advocate management</strong>, and <strong>fee billing</strong>.</li>
        <li>Architected and deployed the production cloud environment on <strong>Microsoft Azure</strong> utilizing <strong>Azure App Service</strong> and <strong>Azure SQL Database</strong> with automated <strong>Azure DevOps CI/CD pipelines</strong>, guaranteeing <strong>99.9% uptime</strong> and zero-downtime releases.</li>
        <li>Integrated <strong>Azure Blob Storage</strong> with secured access tokens for encrypted storage and fast retrieval of heavy legal documents, petitions, and court orders.</li>
        <li>Implemented granular <strong>Role-Based Access Control (RBAC)</strong> ensuring strict data isolation and confidentiality between senior advocates, associates, and clients.</li>
        <li>Developed automated <strong>billing, invoice generation, payment processing</strong>, and <strong>custom reporting dashboards</strong> for real-time tracking of case timelines and revenue.</li>
      </ul>
    </div>

    <!-- Project 2: Raats Motorsports Platform with space on header top -->
    <div class="project-item">
      <div class="project-header-line">
        <span class="project-name">Raats Motorsports Platform</span>
      </div>
      <div class="project-tech"><strong>Technologies:</strong> .NET 9, Angular 21, Entity Framework Core 10, REST APIs</div>
      <p class="project-desc">Developed an operations management platform for tyre services, including quotation management, appointment scheduling, logistics coordination, workflow automation, and role-based access control.</p>
    </div>

    <!-- Project 3: Villa Management ERP with space on header top -->
    <div class="project-item">
      <div class="project-header-line">
        <span class="project-name">Villa Management ERP</span>
      </div>
      <div class="project-tech"><strong>Technologies:</strong> Blazor Server, .NET 9, SQL Server, Flywire, Zoho CRM, REST APIs</div>
      <p class="project-desc">Built ERP modules for property and reservation management, quotation generation, multi-currency payment processing, and third-party CRM and payment gateway integrations.</p>
    </div>

    <!-- Project 4: Prognosis Finance ERP with space on header top -->
    <div class="project-item">
      <div class="project-header-line">
        <span class="project-name">Prognosis Finance ERP</span>
      </div>
      <div class="project-tech"><strong>Technologies:</strong> ASP.NET Core, C#, JavaScript, jQuery, SQL Server, Entity Framework Core, REST APIs, WhatsApp API</div>
      <p class="project-desc">Migrated legacy desktop workflows to a web-based finance ERP system and developed business modules, API services, database functionality, and WhatsApp messaging integration.</p>
    </div>

    <!-- Project 5: Horizon Health Insurance Platform with space on header top -->
    <div class="project-item">
      <div class="project-header-line">
        <span class="project-name">Horizon Health Insurance Platform</span>
      </div>
      <div class="project-tech"><strong>Technologies:</strong> ASP.NET Core 5, Angular 13+, SQL Server, REST APIs</div>
      <p class="project-desc">Developed and maintained modules for underwriting, pharmacy benefit management, claims processing, sales operations, and financial operations.</p>
    </div>

    <!-- Project 6: Matrimonial Platform with space on header top -->
    <div class="project-item">
      <div class="project-header-line">
        <span class="project-name">Matrimonial Platform</span>
      </div>
      <div class="project-tech"><strong>Technologies:</strong> .NET Framework 4.8, ASP.NET MVC, C#, Entity Framework, jQuery, REST APIs</div>
      <p class="project-desc">Developed responsive web UI, backend APIs, CRUD operations, user profile management, partner preferences, and core business workflows.</p>
    </div>

    <!-- Project 7: Matrimonial Mobile Application with space on header top -->
    <div class="project-item">
      <div class="project-header-line">
        <span class="project-name">Matrimonial Mobile Application</span>
      </div>
      <div class="project-tech"><strong>Technologies:</strong> Ionic, Angular 13, .NET Framework 4.8, C#, REST APIs, SignalR, OneSignal</div>
      <p class="project-desc">Developed cross-platform mobile application features, integrated RESTful .NET APIs, implemented real-time chat with SignalR, and configured push notifications using OneSignal.</p>
    </div>
  </section>

  <!-- Education -->
  <section class="section">
    <h2 class="section-title">Education</h2>
    <div class="edu-item">
      <div class="edu-degree">Bachelor of Computer Applications (BCA), Computer Science</div>
      <div class="edu-meta">Saurashtra University | Jamnagar, Gujarat | March 2018</div>
    </div>
  </section>
</div>
</body>
</html>`;

function main() {
  const tempHtml = path.resolve('public/temp_resume_print.html');
  fs.writeFileSync(tempHtml, resumeHtml, 'utf-8');

  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const targets = [
    'public/resume.pdf',
    'public/Jatin_Joshi_Cv.pdf',
    'resume/resume.pdf'
  ];

  for (const target of targets) {
    const outPdf = path.resolve(target);
    const cmd = `"${edgePath}" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="${outPdf}" "file:///${tempHtml.replace(/\\/g, '/')}"`;
    console.log(`Generating ${target}...`);
    execSync(cmd, { stdio: 'inherit' });
    console.log(`Saved ${target} (${fs.statSync(outPdf).size} bytes)`);
  }

  if (fs.existsSync(tempHtml)) {
    fs.unlinkSync(tempHtml);
  }
  console.log('All PDF files successfully created!');
}

main();
