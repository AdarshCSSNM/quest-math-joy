export interface JobListing {
  id: string;
  company: string;
  role: string;
  description: string;
  type: "internship" | "pre-placement" | "full-time";
  location: string;
  link: string;
}

export const jobListings: JobListing[] = [
  {
    id: "1",
    company: "TechCorp Solutions",
    role: "Software Engineer Intern",
    description: "Work on cutting-edge web applications with our engineering team. Exposure to React, Node.js, and cloud technologies.",
    type: "internship",
    location: "Bangalore, India",
    link: "#",
  },
  {
    id: "2",
    company: "DataVerse Analytics",
    role: "Data Science - Pre-Placement Offer",
    description: "Join our analytics team for a 6-month internship with a guaranteed PPO for top performers. Python, ML, and statistics skills required.",
    type: "pre-placement",
    location: "Hyderabad, India",
    link: "#",
  },
  {
    id: "3",
    company: "CloudMatrix Inc.",
    role: "Full Stack Developer",
    description: "Build scalable cloud-native applications. Experience with AWS, Docker, and modern JavaScript frameworks preferred.",
    type: "full-time",
    location: "Remote",
    link: "#",
  },
  {
    id: "4",
    company: "QuantEdge Finance",
    role: "Quantitative Analyst Intern",
    description: "Apply mathematical models to financial markets. Strong foundation in probability, statistics, and programming required.",
    type: "internship",
    location: "Mumbai, India",
    link: "#",
  },
  {
    id: "5",
    company: "NeuralPath AI",
    role: "ML Engineer - Pre-Placement Offer",
    description: "Research and deploy machine learning models at scale. Top performers receive a full-time offer upon graduation.",
    type: "pre-placement",
    location: "Pune, India",
    link: "#",
  },
  {
    id: "6",
    company: "CyberShield Security",
    role: "Security Engineer",
    description: "Protect enterprise systems from cyber threats. Knowledge of cryptography, network security, and penetration testing valued.",
    type: "full-time",
    location: "Delhi NCR, India",
    link: "#",
  },
  {
    id: "7",
    company: "RoboTech Labs",
    role: "Embedded Systems Intern",
    description: "Design and program embedded systems for robotics applications. C/C++ and microcontroller experience preferred.",
    type: "internship",
    location: "Chennai, India",
    link: "#",
  },
  {
    id: "8",
    company: "InfinityScale",
    role: "DevOps Engineer - Pre-Placement",
    description: "Automate infrastructure and CI/CD pipelines. Kubernetes, Terraform, and Linux administration skills needed.",
    type: "pre-placement",
    location: "Bangalore, India",
    link: "#",
  },
];
