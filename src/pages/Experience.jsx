import { motion } from "framer-motion";
import {
  Briefcase,
  MapPin,
  Building2,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import webstrailImg from "@/assets/experience/webstrail_logo.png";
import zechromeImg from "@/assets/experience/zechrome.jpg";
import rainbowImg from "@/assets/experience/rainbow.jpg";

const experiences = [
  {
    title: "Full Stack Developer",
    company: "WebStrail Technologies",
    location: "India",
    period: "May 2025 - Present",
    type: "Full Time",
    image: webstrailImg,
    certificateUrl: "#",
    description: [
      "Fortune Management (Lead Engineer): Replaced manual Excel workflows with a unified full-stack CRM (React.js, TypeScript, Node.js, MongoDB) featuring RBAC, analytics dashboards, and cloud document management.",
      "AI PDF Generation & Cost Optimization: Built a dynamic, editable AI-assisted PDF editor and printing system (PDFKit, PDFMake, IronPDF) while minimizing AI generation costs; delivered Annual Planning and 3-Year Proforma modules.",
      "Trublu-PFH (Dental CRM): Engineered automated monthly subscription billing, configurable pricing tiers, and retention email workflows; applied PostgreSQL and GraphQL while improving application performance.",
      "Database Security Hardening: Eliminated an exposed database connection-URL vulnerability by enforcing access restrictions and block policies to prevent unauthorized system access.",
      "GoHighLevel (GHL) Webhooks: Independently configured and maintained GHL API integrations and webhooks for reliable, real-time synchronization of live customer data.",
      "Workflow Automation (Voter List GBA & Apartment Roster Matcher): Built the Voter List GBA frontend and repository from scratch, eliminating 3 manual scripts via a single automated pipeline; built and deployed the full-stack Apartment Roster Matcher app.",
      "Fundraising Platform: Led full-stack development (Node.js, Express.js, MongoDB, React.js, JWT, RBAC, AWS S3, Azure Blob Storage), preventing failed-payment and duplicate-submission edge cases.",
      "Atharva Deployment: Deployed Atharva from scratch on AWS EC2 with an automated CI/CD pipeline, relational booking database, Calendly scheduling, and email automation.",
      "Code Quality & Mentorship: Conducted regular pre-release PR reviews across staging and production, mentored 3 junior developers on architecture and debugging, and joined client meetings for direct requirement gathering.",
    ],
  },
  {
    title: "Web Developer",
    company: "Zechrome Technologies",
    location: "India",
    period: "Aug 2023 - Mar 2025",
    type: "Full Time",
    image: zechromeImg,
    certificateUrl: "#",
    description: [
      "Built and maintained scalable full-stack web applications using React.js, Next.js, TypeScript, Node.js, Express.js, and MongoDB.",
      "Delivered reusable, responsive UI components with Material UI (MUI) and SCSS to accelerate frontend development.",
      "Designed and maintained REST APIs for client projects and upheld code quality through peer reviews and junior mentoring.",
    ],
  },
  {
    title: "Web Development Intern",
    company: "Rainbow IT Services",
    location: "India",
    period: "Jun 2022 - Jul 2022",
    type: "Internship",
    image: rainbowImg,
    certificateUrl: "#",
    description: [
      "Built functional frontend web applications using HTML5, CSS3, JavaScript, and React.js.",
      "Debugged UI issues and improved page responsiveness and performance across frontend modules.",
    ],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="min-h-screen pt-16 sm:pt-20 px-4 max-w-5xl mx-auto pb-16 sm:pb-20"
    >
      <ScrollAnimation>
        <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 gradient-text flex items-center gap-3">
          <Briefcase className="w-7 h-7 sm:w-8 sm:h-8" />
          Professional Experience
        </h2>
      </ScrollAnimation>

      <div className="space-y-8 sm:space-y-12">
        {experiences.map((exp) => (
          <ScrollAnimation key={`${exp.company}-${exp.title}`}>
            <div className="group relative bg-gray-800/50 rounded-xl sm:rounded-2xl overflow-hidden backdrop-blur-sm hover:bg-gray-800/70 transition-all border border-white/5">
              <div className="grid grid-cols-1 md:grid-cols-[1fr,300px]">
                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-3 mb-4 sm:mb-6">
                    <div className="p-2 sm:p-3 bg-white/10 rounded-lg sm:rounded-xl group-hover:bg-white/20 transition-colors">
                      <Building2 className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold mb-1">
                        {exp.title}
                      </h3>
                      <p className="text-gray-400 text-base sm:text-lg">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-gray-300 mb-4 sm:mb-6 text-sm sm:text-base">
                    <MapPin className="w-4 h-4" />
                    <span>{exp.location}</span>
                    <span>•</span>
                    <span>{exp.period}</span>
                  </div>

                  <ul className="space-y-3 sm:space-y-4">
                    {exp.description.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-gray-300 text-sm sm:text-base"
                      >
                        <ArrowRight className="w-5 h-5 mt-0.5 text-gray-400 flex-shrink-0" />
                        <span className="leading-relaxed">
                          {(() => {
                            const colonIdx = item.indexOf(": ");
                            if (colonIdx !== -1) {
                              return (
                                <>
                                  <span className="text-white font-medium">
                                    {item.slice(0, colonIdx + 1)}
                                  </span>{" "}
                                  {item.slice(colonIdx + 2)}
                                </>
                              );
                            }
                            return item;
                          })()}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* <motion.a
                    href={exp.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="md:hidden mt-6 inline-flex items-center gap-2 px-6 py-2.5 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-lg transition-all duration-300 text-sm font-medium"
                    whileHover={{ scale: 1.02 }}
                  >
                    View Certificate
                    <ExternalLink className="w-4 h-4" />
                  </motion.a> */}
                </div>

                <div className="relative hidden md:block">
                  <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-500">
                    <img
                      src={exp.image}
                      alt={exp.company}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-800/80 to-transparent" />
                  </div>
                  {/* <div className="relative h-full flex items-center justify-center">
                    <motion.a
                      href={exp.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-8 py-3 text-white font-bold bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl flex items-center gap-2 transition-all duration-300 hover:scale-105 border border-white/10 hover:border-white/20"
                      whileHover={{ y: -5 }}
                    >
                      View Certificate
                      <ExternalLink className="w-4 h-4" />
                    </motion.a>
                  </div> */}
                </div>
              </div>
            </div>
          </ScrollAnimation>
        ))}
      </div>
    </section>
  );
};

export default Experience;
