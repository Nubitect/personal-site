// All site content lives here. Edit this file only; main.js renders it.
// Leave a field as "" or [] to hide it.
window.SITE = {
  name: "William Zahradnik",
  title: "Cybersecurity student at Penn State",
  summary: "Focused on cloud infrastructure and cryptography.",
  // The front page Summary. Link words with [text](address); "#projects" and the like open a tab.
  about: {
    lead: "I'm a network administrator intern at Penn State's Applied Research Laboratory (ARL), and I join IBM as a Security Consultant in May 2027.",
    detail:
      "I'm earning a B.S. in Cybersecurity Analytics and Operations (3.92 GPA) with minors in Economics and Politics & Public Policy, and I'm CompTIA Security+ certified. I wrote the rules behind every alert in Elastic SIEM for the [DOE CyberForce Competition](#competitions), built [workshop environments on Kubernetes](#projects) for the Competitive Cybersecurity Organization (CCSO), and co-wrote a [risk assessment](papers/aliquippa-risk-assessment.pdf) of the 2023 attack on Aliquippa's water authority.",
  },
  // One line per tab for the front page Contents
  contents: {
    experience: "IBM, ARL, teaching Cyber 100, and lead internships in consulting and software development.",
    competitions: "6th of 12 at the NCAE Cyber Games and 16th of 100 at the DOE CyberForce Competition.",
    projects: "Workshop environments on Kubernetes, a simulated campus network, and papers on water and healthcare security.",
    skills: "Security, cloud, Kubernetes, automation, networking, storage and programming languages.",
    education: "B.S. in Cybersecurity Analytics and Operations, with certifications, honors and coursework.",
  },
  resumeUrl: "William_Zahradnik_Resume.pdf", // drop your PDF next to index.html to show the resume button

  experience: [
    {
      role: "Security Consultant, Cyber Strategy and Risk",
      org: "IBM",
      location: "University Park, PA",
      start: "May 2027",
      end: "May 2028",
      bullets: [
        "",
        "",
      ],
      tags: [],
    },
    {
      role: "Network Administrator Intern",
      org: "Applied Research Laboratory (ARL)",
      location: "University Park, PA",
      start: "Dec 2026",
      end: "May 2027",
      bullets: [
        "",
        "",
      ],
      tags: [],
    },
    {
      role: "Learning Assistant, Cyber 100",
      org: "Penn State, College of IST",
      location: "University Park, PA",
      start: "Aug 2026",
      end: "Dec 2026",
      bullets: [
        "Support instruction for an introductory cybersecurity course covering security principles, networking and systems fundamentals.",
        "Hold regular office hours to help 90+ students troubleshoot coursework and reinforce lecture material.",
        "Work with the instructor to update course materials and lab exercises.",
      ],
      tags: ["Teaching", "Networking", "Security fundamentals"],
    },
    {
      role: "Lead Consulting Intern",
      org: "Leadership Initiatives",
      location: "Washington, DC",
      start: "Summer 2025",
      end: "Summer 2026",
      bullets: [
        "Led needs assessment and research for cybersecurity protocol implementation at two DC non-profits, Freshfarm and Iona, grounding recommendations in the NIST CSF to structure risk identification and control selection.",
        "Facilitated daily meetings with stakeholders to gather feedback and confirm project requirements for a team of 12.",
        "Presented a final security proposal to the board of directors and secured $1,000 in implementation funding.",
      ],
      tags: ["NIST CSF", "Risk assessment", "Consulting"],
    },
    {
      role: "Lead Software Development Intern",
      org: "Indie Co.",
      location: "Falls Church, VA",
      start: "June 2024",
      end: "Aug 2024",
      bullets: [
        "Partnered with client stakeholders to define requirements and deliver an AI application using OpenAI’s API, enabling automated document analysis and natural-language interaction tailored to client workflows",
        "Engineered extraction and analysis pipelines to surface relevant information from key document types in response to user queries; produced client-facing technical documentation for onboarding and long-term maintainability",
      ],
      tags: ["Python", "Back-End Web Development", "Project Management"]
    }
  ],

  competitions: [
    {
      name: "NCAE Cyber Games",
      date: "2026-2",
      result: "6th/12",
      role: "Infrastructure Specialist",
      details: "Coordinated with teammates to triage and prioritize defense efforts across the infrastructure, owning the core router that enabled all machine scoring and external network access for the team. Applied router configuration skills in CentOS and MikroTik, including static IP setup, port-forwarding, and firewall rules, to maintain team infrastructure stability under active red-team pressure.",
    },
    {
      name: "Department of Energy CyberForce Competition",
      date: "2025-11",
      result: "16th/100",
      role: "Incident Response Team Member · Penn State CCSO · Chicago, IL",
      details:
        "Investigated a simulated breach at an oil facility, scoping the incident and setting recovery priorities before drafting client-ready recommendations. Monitored and responded to live attacks on Linux hosts using Elastic SIEM, then compiled findings into a full incident report. Highest finish ever recorded by a CCSO second team.",
    },
  ],

  // category: "network" (network design), "papers" or "personal" (personal development)
  // pdf: path to the paper (e.g. "papers/name.pdf"); shows a "Read paper" button
  projects: [
    {
      name: "CCSO Workshop Infrastructure",
      category: "personal",
      description:
        "Ansible-automated workshop environments running on CCSO's on-prem Kubernetes clusters, with Authentik SSO for member sign-in.",
      tags: ["Ansible", "Kubernetes", "Authentik"],
      repo: "",
      demo: "",
    },
    {
      name: "Campus Network Simulation",
      category: "network",
      description:
        "Simulated an 8-router campus network in Cisco Packet Tracer: addressing, forwarding paths and redundant links with RIP failover. Traced ARP and gateway forwarding in Wireshark to separate Layer 2 delivery from Layer 3 routing.",
      tags: ["Packet Tracer", "Wireshark", "RIP", "Routing & switching"],
      repo: "",
      demo: "",
    },
    {
      name: "Defending Water Infrastructure from IRGC-Affiliated Cyber Threats",
      category: "papers",
      description:
        "Risk assessment and best-practice response report on the 2023 IRGC attack on the Municipal Water Authority of Aliquippa, PA.",
      tags: ["Risk assessment", "Critical infrastructure", "Technical writing"],
      pdf: "papers/aliquippa-risk-assessment.pdf",
      repo: "",
      demo: "",
    },
    {
      name: "Securing the Pulse of America: A Proposal for Mandatory Cybersecurity Standards in Healthcare",
      category: "papers",
      description:
        "Proposal for infrastructure security measures in HIPAA-regulated healthcare, focused on network segmentation and IoT device management.",
      tags: ["HIPAA", "Network segmentation", "IoT"],
      pdf: "papers/hipaa-infra-proposal.pdf",
      repo: "",
      demo: "",
    },
    {
      name: "Personal Portfolio Website",
      category: "personal",
      description: "This site: a static portfolio.",
      tags: ["HTML", "CSS", "JavaScript"],
      repo: "https://github.com/Nubitect/personal-site",
      demo: "",
    },
  ],

  skills: {
    Security: ["Elastic SIEM", "Detection rules", "Elastic Defend", "Suricata", "Zeek", "StackRox", "Greenbone (OpenVAS)", "Threat intelligence feeds", "Kubernetes pod security", "Patch management", "Incident response", "NIST CSF", "Risk assessment", "Security policy"],
    Identity: ["IAM / SSO", "Authentik", "OpenID Connect", "Keystone federation", "DefGuard", "Ansible Vault"],
    Cloud: ["OpenStack (Nova, Neutron, Cinder, Glance, Keystone, Heat, Horizon)", "Oracle Cloud (OKE)", "Crossplane", "Cloudflare"],
    Kubernetes: ["Kubernetes", "Kubespray", "Helm", "Rancher", "Harbor", "Kyverno", "Calico", "MetalLB", "NGINX Ingress", "cert-manager", "ExternalDNS"],
    Automation: ["Ansible", "GitHub Actions", "Argo CD", "PXE boot", "Ubuntu Autoinstall", "cloud-init"],
    Infrastructure: ["Linux", "Docker", "containerd", "KVM / libvirt", "Cisco UCS servers", "Prometheus", "Beszel", "Uptime Kuma"],
    Networking: ["MikroTik RouterOS", "VLANs", "VXLAN", "Open vSwitch", "WireGuard", "NetFlow / IPFIX", "DNS", "TLS certificates", "Wireshark", "Cisco Packet Tracer", "OSPF/BGP (studying)"],
    "Storage and data": ["Ceph (Rook)", "Longhorn", "MinIO (S3)", "PostgreSQL", "MariaDB", "Redis", "RabbitMQ", "Memcached"],
    Languages: ["Python", "Bash", "SQL", "YAML", "Jinja2", "PowerShell"],
    Professional: ["Leadership", "Communication", "Technical writing"],
  },

  education: [
    {
      school: "The Pennsylvania State University · College of IST",
      degree: "B.S. Cybersecurity Analytics and Operations",
      when: "Current",
      note: "Minors in Economics and Politics & Public Policy · GPA 3.9/4.00",
    },
    {
      school: "DC International School",
      degree: "IB Diploma & Career Program Certificate",
      when: "",
      note: "GPA 4.46/5.00",
    },
  ],

  certifications: [
    { name: "AWS Certified Cloud Practitioner (CLF-C02)", year: "Exp. Dec 2026" },
    { name: "CompTIA Security+ (SY0-701)", year: "Oct 2026" },
  ],

  honors: [
    { name: "Kuhner Renaissance Scholarship", year: "2026-2027"},
    { name: "B&P Atkinson Trustee Schp IST", year: "2026-2027"},
    { name: "Jubelirer Trustee Scholarship", year: "2025-2026"},
    { name: "Dean's List", year: "Fall '25, Spring '26" },
    { name: "FIRST Robotics Competition Championships qualifier", year: "2021" },
  ],

  // One entry per term, e.g. { term: "Fall 2025", courses: ["CYBER 100: Intro to Cybersecurity", "IST 140: Intro to Programming"] }
  coursework: [
    { term: "Fall 2026", courses: ["CYBER 262: Cyber-Defense Studio", "ECON 104: Introductory Macroeconomic Analysis and Policy", "IST 210: Organization of Data", "IST 220: Networking and Telecommunications"]},
    { term: "Spring 2026", courses: ["ECON 302: Intermediate Microeconomic Analysis", "ENGL 15: Rhetoric and Composition", "IST 242: Intermediate and Object Oriented Application Development", "PLSC 1: American Politics", "STAT 200: Elementary Statistics"]},
    { term: "Fall 2025", courses: ["CAS 100A: Effective Speech", "CYBER 100: Computer Systems Literacy", "ECON 102: Introductory Microeconomic Analysis and Policy", "IST 140: Introduction to Application Development", "SRA 111: Introduction to Security and Risk Analysis"]},
  ],

  contact: [
    { label: "email", href: "mailto:wrz5020@psu.edu", text: "wrz5020@psu.edu" },
    { label: "linkedin", href: "https://www.linkedin.com/in/william-zahradnik", text: "linkedin.com/in/william-zahradnik" },
    { label: "github", href: "https://github.com/Nubitect", text: "github.com/Nubitect" },
  ],
};
