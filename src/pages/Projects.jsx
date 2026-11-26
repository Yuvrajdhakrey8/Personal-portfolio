import { Github, ExternalLink } from "lucide-react";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import project1 from "@/assets/projects_img/project-1.png";
import project2 from "@/assets/projects_img/project-2.png";
import project3 from "@/assets/projects_img/project-3.png";
import project4 from "@/assets/projects_img/project-4.png";
import project5 from "@/assets/projects_img/project-5.png";
import fundraisingImg from "@/assets/projects_img/fundraising.png";

const projects = [
  {
    title: "Fortune Management",
    description:
      "Lead Engineer on a unified full-stack CRM replacing manual Excel workflows, featuring RBAC, analytics dashboards, cloud document management, and an AI-assisted PDF editor (PDFKit, PDFMake, IronPDF).",
    image: project1,
    github: "https://github.com/Yuvrajdhakrey8",
    // live: "#",
    tags: ["React.js", "TypeScript", "Node.js", "MongoDB", "RBAC", "PDFKit"],
  },
  {
    title: "FlairX AI",
    description:
      "AI-powered technical interview platform. Architected and led backend development with JWT authentication, RBAC, Joi validation, Twilio voice/SMS scheduling, and automated cron follow-ups.",
    image: project2,
    github: "https://github.com/Yuvrajdhakrey8",
    live: "#",
    tags: ["Node.js", "TypeScript", "PostgreSQL", "TypeORM", "Twilio SDK", "RBAC"],
  },
  {
    title: "Rehq",
    description:
      "Property dealings and management application featuring a scalable backend architecture, real-time messaging via Socket.IO, and automated calling and email workflows via Twilio SDK.",
    image: project3,
    github: "https://github.com/Yuvrajdhakrey8",
    live: "#",
    tags: ["Node.js", "Express.js", "MongoDB", "Socket.IO", "Twilio SDK"],
  },
  {
    title: "Aura Chat App",
    description:
      "Full-stack real-time messaging platform supporting authentication, single and group chats, and file sharing, built with modern UI components and real-time event streaming.",
    image: project4,
    github: "https://github.com/Yuvrajdhakrey8",
    live: "#",
    tags: ["React.js", "Node.js", "MongoDB", "Socket.IO", "Zustand", "ShadCN UI"],
  },
  {
    title: "Atharva",
    description:
      "Deployed from scratch on AWS EC2 with an automated CI/CD pipeline, relational booking database, Calendly scheduling, and automated email workflows.",
    image: project5,
    github: "https://github.com/Yuvrajdhakrey8",
    // live: "#",
    tags: [
      "AWS EC2",
      "CI/CD",
      "Relational DB",
      "Calendly",
      "Email Automation",
    ],
  },
  {
    title: "Fundraising Platform",
    description:
      "Led full-stack development for an NGO fundraising platform with JWT, RBAC, AWS S3, and Azure Blob Storage, engineered to prevent failed-payment and duplicate-submission edge cases.",
    image: fundraisingImg,
    github: "https://github.com/Yuvrajdhakrey8",
    live: "#",
    tags: [
      "React.js",
      "Node.js",
      "MongoDB",
      "RBAC",
      "AWS S3",
      "Azure Blob",
    ],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="min-h-screen pt-20 px-4 max-w-6xl mx-auto pb-20">
      <ScrollAnimation>
        <h2 className="text-4xl font-bold mb-12 gradient-text">
          Featured Projects
        </h2>
      </ScrollAnimation>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ScrollAnimation key={project.title}>
            <div className="bg-gray-800/50 rounded-lg overflow-hidden backdrop-blur-sm h-full flex flex-col">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4 flex-grow">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-sm bg-purple-500/20 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>Code</span>
                  </a>
                </div>
              </div>
            </div>
          </ScrollAnimation>
        ))}
      </div>
    </section>
  );
};

export default Projects;
