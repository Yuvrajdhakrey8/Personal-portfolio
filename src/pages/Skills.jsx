import {
  Code2,
  Layout,
  Server,
  Database,
  Cloud,
  Wrench,
  Shield,
  Layers,
  FileText,
  BarChart3,
  Clock,
  Calendar,
} from "lucide-react";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import {
  JavaScriptLogo,
  ReactLogo,
  TypeScriptLogo,
  NodeLogo,
  MongoDBLogo,
  VSCodeLogo,
  GitLogo,
  TailwindLogo,
  NextjsLogo,
  VercelLogo,
  ReduxLogo,
  ExpressLogo,
  BcryptLogo,
  JWTLogo,
  AWSLogo,
  PostmanLogo,
} from "@/components/TechLogos";

const skills = [
  {
    category: "Frontend",
    icon: <Code2 className="w-6 h-6" />,
    items: [
      { name: "React.js", icon: <ReactLogo /> },
      { name: "Next.js", icon: <NextjsLogo /> },
      { name: "TypeScript", icon: <TypeScriptLogo /> },
      { name: "JavaScript (ES6+)", icon: <JavaScriptLogo /> },
      { name: "HTML5", icon: <Layout className="w-4 h-4" /> },
      { name: "CSS3", icon: <Layout className="w-4 h-4" /> },
      { name: "Tailwind CSS", icon: <TailwindLogo /> },
      { name: "SASS / SCSS", icon: <Layout className="w-4 h-4" /> },
    ],
  },
  {
    category: "UI, State & Charts",
    icon: <Layers className="w-6 h-6" />,
    items: [
      { name: "Material UI (MUI)", icon: <Layout className="w-4 h-4" /> },
      { name: "ShadCN UI", icon: <Layout className="w-4 h-4" /> },
      { name: "Redux Toolkit", icon: <ReduxLogo /> },
      { name: "Zustand", icon: <Layers className="w-4 h-4" /> },
      { name: "Formik & Yup", icon: <FileText className="w-4 h-4" /> },
      { name: "AG Grid", icon: <BarChart3 className="w-4 h-4" /> },
      { name: "ApexCharts", icon: <BarChart3 className="w-4 h-4" /> },
      { name: "Highcharts / Chart.js", icon: <BarChart3 className="w-4 h-4" /> },
    ],
  },
  {
    category: "Backend & APIs",
    icon: <Server className="w-6 h-6" />,
    items: [
      { name: "Node.js", icon: <NodeLogo /> },
      { name: "Express.js", icon: <ExpressLogo /> },
      { name: "REST APIs", icon: <Server className="w-4 h-4" /> },
      { name: "GraphQL", icon: <Server className="w-4 h-4" /> },
      { name: "TypeORM", icon: <Database className="w-4 h-4" /> },
      { name: "Mongoose", icon: <MongoDBLogo /> },
      { name: "Webhooks", icon: <Server className="w-4 h-4" /> },
      { name: "Socket.IO", icon: <Server className="w-4 h-4" /> },
    ],
  },
  {
    category: "Security & Automation",
    icon: <Shield className="w-6 h-6" />,
    items: [
      { name: "JWT", icon: <JWTLogo /> },
      { name: "RBAC", icon: <Shield className="w-4 h-4" /> },
      { name: "Joi Validation", icon: <Shield className="w-4 h-4" /> },
      { name: "Cron (node-schedule)", icon: <Clock className="w-4 h-4" /> },
      { name: "Bcrypt", icon: <BcryptLogo /> },
      { name: "OAuth 2.0", icon: <Shield className="w-4 h-4" /> },
    ],
  },
  {
    category: "Databases & Storage",
    icon: <Database className="w-6 h-6" />,
    items: [
      { name: "MongoDB", icon: <MongoDBLogo /> },
      { name: "PostgreSQL", icon: <Database className="w-4 h-4" /> },
      { name: "Relational DB Design", icon: <Database className="w-4 h-4" /> },
      { name: "AWS S3", icon: <AWSLogo /> },
      { name: "Azure Blob Storage", icon: <Cloud className="w-4 h-4" /> },
      { name: "MySQL", icon: <Database className="w-4 h-4" /> },
    ],
  },
  {
    category: "Cloud, Integrations & Tools",
    icon: <Wrench className="w-6 h-6" />,
    items: [
      { name: "AWS EC2 & CI/CD", icon: <AWSLogo /> },
      { name: "Vercel & Netlify", icon: <VercelLogo /> },
      { name: "GoHighLevel (GHL)", icon: <Wrench className="w-4 h-4" /> },
      { name: "Twilio & SendGrid", icon: <Server className="w-4 h-4" /> },
      { name: "Calendly", icon: <Calendar className="w-4 h-4" /> },
      { name: "PDFKit / PDFMake / IronPDF", icon: <FileText className="w-4 h-4" /> },
      { name: "Git & GitHub", icon: <GitLogo /> },
      { name: "Postman & VS Code", icon: <PostmanLogo /> },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="min-h-screen pt-20 px-4 max-w-6xl mx-auto pb-20">
      <ScrollAnimation>
        <h2 className="text-4xl font-bold mb-4 gradient-text">
          Technical Skills
        </h2>
      </ScrollAnimation>

      <ScrollAnimation>
        <p className="text-gray-400 mb-12 max-w-2xl">
          A comprehensive overview of my technical expertise and tools I work
          with
        </p>
      </ScrollAnimation>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skills.map((skillGroup) => (
          <ScrollAnimation key={skillGroup.category}>
            <div className="bg-gray-800/50 p-6 rounded-lg backdrop-blur-sm hover:bg-gray-800/70 transition-all border border-white/5">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-white/10 rounded-lg">
                  {skillGroup.icon}
                </div>
                <h3 className="text-lg font-semibold">{skillGroup.category}</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {skillGroup.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="bg-gray-700/50 px-4 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-white/10 transition-all group"
                  >
                    <div className="text-gray-400 group-hover:text-white transition-colors">
                      {skill.icon}
                    </div>
                    <span className="text-gray-400 group-hover:text-white transition-colors text-sm">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollAnimation>
        ))}
      </div>
    </section>
  );
};

export default Skills;
