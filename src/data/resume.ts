/**
 * Single source of truth for all site content.
 * Edit this file (and public/resume.pdf) to update the site — nothing else.
 */

export interface TerminalEntry {
  cmd: string;
  output: string;
  /** Render the output with a green status dot. */
  status?: boolean;
}

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  /** Display title used in the hero, header and JSON-LD. */
  title: string;
  /** One-line value statement shown under the title in the hero. */
  tagline: string;
  /** About section — one string per paragraph. */
  about: string[];
  email: string;
  linkedin: string;
  github: string;
  siteUrl: string;
  /** Path (inside public/) served by the "Download Resume" button. */
  resumePath: string;
  /** Fake session shown in the hero terminal window (decorative). */
  terminal: {
    user: string;
    host: string;
    entries: TerminalEntry[];
  };
  seo: {
    title: string;
    description: string;
  };
}

export interface Role {
  company: string;
  title: string;
  /** e.g. "2022 — Present" */
  period: string;
  current: boolean;
  bullets: string[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface SkillGroup {
  label: string;
  skills: string[];
}

export interface Project {
  name: string;
  description: string;
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade: string;
}

export interface Resume {
  profile: Profile;
  /** Headline numbers shown as stat tiles in the About section. */
  stats: Stat[];
  experience: Role[];
  skills: SkillGroup[];
  projects: Project[];
  education: EducationItem[];
}

export const resume: Resume = {
  profile: {
    name: "Shatakshi Mittal",
    firstName: "Shatakshi",
    lastName: "Mittal",
    title: "Senior DevOps & Site Reliability Engineer",
    tagline:
      "7+ years keeping business-critical, high-traffic platforms reliable — from CI/CD automation and infrastructure as code to observability and incident response.",
    about: [
      "DevOps and Site Reliability Engineer with 7+ years of experience supporting business-critical, high-traffic platforms. At Adidas, I work as the SRE for Lower Funnel services across web and mobile — supporting critical rollouts such as Spreedly and Unified Checkout while coordinating production readiness, releases, observability, incident response and regional stakeholders.",
      "I bring strong expertise in CI/CD automation, infrastructure as code, AWS, Linux and configuration management, working hands-on with Jenkins, Terraform, Ansible, AWX, Instana, Kibana and Grafana.",
    ],
    email: "shatakshimittal@gmail.com",
    linkedin: "https://www.linkedin.com/in/shatakshi-mittal",
    github: "https://github.com/mittalshatakshi",
    siteUrl: "https://shatakshimittal.com",
    resumePath: "/resume.pdf",
    terminal: {
      user: "shatakshi",
      host: "prod",
      entries: [
        {
          cmd: "whoami",
          output: "shatakshi mittal — senior devops & site reliability engineer",
        },
        {
          cmd: "uptime",
          output: "7+ years supporting business-critical, high-traffic platforms",
        },
        {
          cmd: "ls ~/toolbox",
          output: "jenkins terraform ansible awx aws docker instana kibana grafana",
        },
        {
          cmd: "tail -1 status.log",
          output: "[ok] checkout services — all systems operational",
          status: true,
        },
      ],
    },
    seo: {
      title: "Shatakshi Mittal | Senior DevOps & SRE",
      description:
        "Senior DevOps & Site Reliability Engineer with 7+ years supporting business-critical, high-traffic e-commerce platforms. CI/CD automation, infrastructure as code, AWS, observability and incident response.",
    },
  },

  stats: [
    { value: "7+", label: "years in DevOps & SRE" },
    { value: "100+", label: "customers on the CI/CD platform" },
    { value: "3×", label: "recognitions for technical contribution" },
    { value: "AWS", label: "cloud expertise" },
  ],

  experience: [
    {
      company: "Adidas",
      title: "Software Engineer · DevOps & Site Reliability Engineering",
      period: "2022 — Present",
      current: true,
      bullets: [
        "Support reliability and day-to-day operations for Lower Funnel e-commerce services across web and mobile platforms.",
        "Independently handled the SRE scope for critical rollouts including Spreedly and Unified Checkout — readiness reviews, monitoring, release support and post-deployment validation.",
        "Supported critical production incidents across customer checkout journeys, coordinating investigation, service recovery, stakeholder updates and corrective actions.",
        "Strengthened CI/CD workflows, monitoring and alerting using Instana, Kibana and Grafana to improve release consistency and early issue detection.",
        "Coordinated with regional markets and cross-functional teams for Lower Funnel product and platform updates, ensuring clear communication, dependency tracking and smooth implementation.",
      ],
    },
    {
      company: "Accenture",
      title: "Application Development Analyst",
      period: "2021 — 2022",
      current: false,
      bullets: [
        "Designed and supported CI/CD platform capabilities for 100+ customers, enabling standardized and reliable application deployments.",
        "Automated environment provisioning and Jenkins controller/agent configuration using Terraform, Packer, Ansible and Groovy.",
        "Designed and managed highly available and fault-tolerant application infrastructure on AWS.",
        "Worked in an agile engineering environment using Jira and Confluence.",
      ],
    },
    {
      company: "Nagarro",
      title: "Engineer",
      period: "2019 — 2021",
      current: false,
      bullets: [
        "Built reusable Ansible playbooks, roles and modules for one-click product installation and centralized configuration management.",
        "Automated Linux and Windows administration activities, including server patching and repeatable environment setup.",
        "Created AWX jobs and APIs with detailed documentation to support repeatability, maintenance and knowledge transfer.",
        "Integrated Git, Jenkins, Docker, Terraform, Ansible and AWS into end-to-end CI/CD pipelines for Nagarro COE projects.",
        "Recognized three times through the company cheer-board for exceptional technical contribution.",
      ],
    },
  ],

  skills: [
    {
      label: "Automation & Scripting",
      skills: ["Python", "Groovy", "Shell scripting", "YAML"],
    },
    {
      label: "CI/CD & Infrastructure",
      skills: ["Jenkins", "Ansible", "AWX", "Terraform", "Packer"],
    },
    {
      label: "Cloud & Containers",
      skills: ["AWS", "Docker"],
    },
    {
      label: "Observability",
      skills: ["Instana", "Kibana", "Grafana"],
    },
    {
      label: "Engineering Tools",
      skills: ["Git", "Jira", "Confluence", "Agile"],
    },
    {
      label: "Platforms",
      skills: ["Linux", "Windows"],
    },
  ],

  projects: [
    {
      name: "E-commerce Site Reliability",
      description:
        "Lower Funnel SRE support across web and mobile, including rollout readiness, production monitoring, incident response and market coordination.",
      tags: ["SRE", "Instana", "Kibana", "Grafana", "Incident Response"],
    },
    {
      name: "Enterprise CI/CD Platform",
      description:
        "Platform automation for 100+ customers using Jenkins, Terraform, Packer, Ansible, Groovy and AWS.",
      tags: ["Jenkins", "Terraform", "Packer", "Ansible", "Groovy", "AWS"],
    },
    {
      name: "Telecom Cloud Automation",
      description:
        "Infrastructure deployment, configuration management, AWX automation, operating-system patching and reusable Ansible content.",
      tags: ["Ansible", "AWX", "Linux", "Windows"],
    },
  ],

  education: [
    {
      degree: "Master of Computer Applications",
      institution: "GGSIPU — USICT",
      period: "2016 — 2019",
      grade: "CGPA 7.96",
    },
    {
      degree: "B.Sc. Physical Science",
      institution: "University of Delhi — Kalindi College",
      period: "2012 — 2016",
      grade: "78.58%",
    },
  ],
};
