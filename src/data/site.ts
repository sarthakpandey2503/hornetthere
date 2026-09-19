export type Experience = {
  org: string;
  role: string;
  dates: string;
  location: string;
  bullets: string[];
};

export type Project = {
  name: string;
  tagline: string;
  stack: string[];
  bullets: string[];
  github?: string;
};

export type Section = {
  name: string;
  path: string;
  hint: string;
};

export const site = {
  name: "Sarthak Pandey",
  alias: "hornett",
  host: "hornetthere",
  domain: "hornetthere.me",
  prompt: "hornett@hornetthere:~$",
  email: "sarthakpandey24bcy65@iiitkottayam.ac.in",
  github: "https://github.com/sarthakpandey2503",
  linkedin: "https://www.linkedin.com/in/sarthak-pandey-77a6a8320",
  location: "Kanpur, Uttar Pradesh",
  resumePath: "/resume.pdf",
  whoami: [
    "Sarthak Pandey — alias hornett.",
    "3rd-year B.Tech CSE (Cybersecurity) @ IIIT Kottayam.",
    "VAPT, research internships, and campus software. Click ls to look around.",
  ],
  about: {
    summary:
      "I am a 3rd-year B.Tech student at IIIT Kottayam pursuing Computer Science and Engineering with a specialization in Cybersecurity. I work across vulnerability assessment, computational research, and practical campus tools — bridging defensive security with software that people actually use.",
    education: {
      school: "Indian Institute of Information Technology (IIIT), Kottayam",
      degree: "B.Tech in Computer Science & Engineering (Cybersecurity)",
      years: "2024 — Present",
      details: "CGPA 8.6  |  Class 12 (ISC) 94.2%  |  Class 10 (ICSE) 96.4%",
    },
  },
  experience: [
    {
      org: "IIT Kanpur (SATHEE)",
      role: "Project Intern",
      dates: "July 2026 — Present",
      location: "IIT Kanpur",
      bullets: [
        "Building a multilingual chatbot under the SATHEE initiative to improve communication, navigation, and education access for North Eastern states.",
        "Fine-tuning the chatbot for selected regional languages to improve usability and local relevance.",
      ],
    },
    {
      org: "C3iHub, IIT Kanpur",
      role: "VAPT Intern",
      dates: "May 2026 — July 2026",
      location: "IIT Kanpur",
      bullets: [
        "Conducted vulnerability assessments and scans on web applications and network infrastructure to identify critical security flaws.",
        "Executed controlled tests mapping to OWASP Top 10 vulnerabilities and documented PoCs for remediation.",
        "Analyzed system logs and network traffic to detect threat vectors and strengthen defensive posture.",
      ],
    },
    {
      org: "IIT Kanpur",
      role: "Research Intern",
      dates: "Dec 2025 — Jan 2026",
      location: "IIT Kanpur",
      bullets: [
        "Developed numerical solutions for the Landau-Lifshitz-Gilbert (LLG) equation in computational micromagnetics using Python.",
        "Implemented algorithms for magnetization dynamics and analyzed simulation data to improve numerical accuracy.",
      ],
    },
  ] satisfies Experience[],
  projects: [
    {
      name: "HORHACK",
      tagline: "Stealth-first attack surface mapper (authorized recon)",
      stack: [
        "Python",
        "subfinder",
        "httpx",
        "dnsx",
        "gau",
        "katana",
        "nmap",
        "whatweb",
        "ffuf",
        "sslscan",
        "nuclei",
      ],
      github: "https://github.com/sarthakpandey2503/horhack",
      bullets: [
        "Authorized bug-bounty / pentest recon that chains every registered tool: subfinder, httpx, dnsx, gau, katana, nmap, whatweb, ffuf, sslscan, and nuclei, plus crt.sh as a passive source, then writes an HTML report.",
        "Kali-oriented pipeline with stealth, balanced, and aggressive profiles, and a Phase 0 preflight for those same tools.",
      ],
    },
    {
      name: "AutoShare",
      tagline: "Campus auto-rickshaw ride pooling",
      stack: ["FastAPI", "Jinja2", "SQLite", "SQLAlchemy"],
      github: "https://github.com/sarthakpandey2503/autoshare",
      bullets: [
        "Campus ride-pooling so IIIT Kottayam students can offer or join shared auto-rickshaws and split a fixed fare (max 4 riders).",
        "College-email OTP auth, host-approved joins, a 24-hour booking window, max 2 rides, and a live dashboard that polls every 10 seconds.",
      ],
    },
  ] satisfies Project[],
  achievements: [
    {
      title: "BITS CTF 2026",
      detail: "Ranked 50 / 859",
    },
    {
      title: "Apoorv CTF 2026",
      detail: "Ranked 55 / 850",
    },
    {
      title: "0XFUNCTF 2026",
      detail: "Team rank 143 / 1359 with Lightnings",
    },
    {
      title: "FACTS-H Lab, IIIT Kottayam",
      detail:
        "Letter of appreciation for responsibly identifying and reporting a Cross-Site Scripting (XSS) vulnerability in the lab’s Attendance Application, helping harden the system against potential exploits",
    },
    {
      title: "IIIT-K CTF",
      detail:
        "Organized and developed challenges (Cybersecurity Fundamentals) with CRAC Learning and Defhawk",
    },
    {
      title: "Ethical Hacking training",
      detail: "Top performer — 98% (Internshala & IITM Pravartak)",
    },
    {
      title: "IIT Kanpur Materials Camp",
      detail: "Selected for and participated in the camp",
    },
    {
      title: "Beta Labs",
      detail: "Lead, Cybersecurity Club, IIIT Kottayam",
    },
  ],
  skills: {
    Languages: ["Python", "C", "Java", "HTML/CSS"],
    Domains: [
      "VAPT",
      "Web Recon",
      "OWASP Top 10",
      "NLP / Chatbots",
      "Computational Micromagnetics",
    ],
    Tools: [
      "FastAPI",
      "SQLAlchemy",
      "SQLite",
      "Kali Linux",
      "Burp Suite",
      "ffuf",
      "nmap",
      "Wireshark",
      "Git",
      "GitHub",
    ],
  },
  sections: [
    { name: "about", path: "/about", hint: "bio + education" },
    { name: "experience", path: "/experience", hint: "internships" },
    { name: "projects", path: "/projects", hint: "things I built" },
    { name: "achievements", path: "/achievements", hint: "CTFs + roles" },
    { name: "skills", path: "/skills", hint: "languages + tools" },
    { name: "contact", path: "/contact", hint: "email + socials" },
  ] satisfies Section[],
  commands: [
    { name: "help", hint: "list available commands" },
    { name: "ls", hint: "list pages on this site" },
    { name: "whoami", hint: "short intro" },
    { name: "resume", hint: "open resume PDF" },
    { name: "clear", hint: "clear the terminal" },
  ],
  boot: [
    "hornetthere — portfolio shell",
    "click/type a command to continue.",
  ],
} as const;
