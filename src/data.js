// ✏️ Saara content yahan se aata hai. Kuch badalna ho to sirf is file me badlo.
export const me = {
  name: "Navin Kukreja",
  email: "ncodify@gmail.com",
  phone: "7974850766",
  location: "Indore, Madhya Pradesh, India",
  linkedin: "https://www.linkedin.com/in/navin-kukreja-developer/",
  github: "https://github.com/navinexpo",
};

export const nav = [["About", "about"], ["Skills", "skills"], ["Work", "work"], ["Journey", "journey"], ["Studio", "studio"], ["Contact", "contact"]];

export const services = [
  ["AI Agents & Automation", "Agentic AI with LangChain, CrewAI, AutoGen and MCP that automates workflows, document processing and customer support."],
  ["Enterprise RAG & LLM Apps", "Retrieval systems on Pinecone and vector databases, with OpenAI and Claude wired into your SaaS product."],
  ["Full Stack Development", "React, Next.js, Node.js, Spring Boot, Go and more: complete products from UI to database."],
  ["System Design & Architecture", "Scalable, high-availability architecture, REST/GraphQL APIs and microservices planned before the first line is written."],
  ["Cloud & Platform Engineering", "Secure cloud-native deployments on AWS, GCP and Azure with Docker, Kubernetes and CI/CD."],
  ["Mentoring & Tech Leadership", "Leading distributed teams, code reviews and architecture talks that raise the whole team's level."],
];

export const skillGroups = [
  { name: "AI & Agents", note: "Production AI that does real work, not demos.", items: ["AI Agents", "Agentic AI", "LangChain", "CrewAI", "AutoGen", "MCP", "RAG", "Pinecone", "Vector Databases", "OpenAI", "Claude", "LLM Integration", "Natural Language → SQL", "Generative AI", "Chatbots", "ChatGPT", "FastAPI"] },
  { name: "Frontend", note: "Fast, accessible interfaces with careful motion.", items: ["HTML5", "CSS3", "SCSS", "JavaScript", "TypeScript", "React.js", "Redux Toolkit", "Redux Thunk", "Next.js", "SvelteKit", "Svelte", "AngularJS", "Tailwind CSS", "Bootstrap", "Chakra UI", "React Native", "Webpack", "jQuery", "Figma", "Responsive Design"] },
  { name: "Backend & APIs", note: "APIs that are easy to consume and safe to change.", items: ["Node.js", "Express.js", "NestJS", "Go", "Java", "Spring Boot", "Rust", ".NET", "REST APIs", "GraphQL", "Microservices", "Postman", "System Design"] },
  { name: "Data & Cloud", note: "From T-SQL stored procedures to Kubernetes clusters.", items: ["PostgreSQL", "MongoDB", "MS SQL Server", "Databricks", "Snowflake", "Redis", "ETL", "T-SQL / PL-SQL", "AWS", "EC2", "S3", "CodeDeploy", "GCP", "Azure", "Docker", "Kubernetes", "CI/CD", "GitOps", "Platform Engineering"] },
  { name: "Stacks & Platforms", note: "The right stack for the job, not the trendy one.", items: ["MERN", "MEAN", "PERN", "SaaS Development", "Salesforce", "Lightning Web Components", "Force.com", "WordPress", "Plugins", "Legacy Modernization", "3rd-Party Integrations"] },
  { name: "Leadership & Practice", note: "Shipping well as a team.", items: ["Technology Leadership", "Engineering Leadership", "Leading Dev Teams", "Professional Mentoring", "Solution Architecture", "Code Review", "Agile", "Scrum", "Kanban", "Sprint Planning", "Git", "GitHub", "Jira", "Testing Practices", "Application Optimization"] },
];

// Client names are not shared. Add live links or screenshots when you can.
export const projects = [
  { n: "01", name: "Enterprise RAG Search", img: "", type: "AI / RAG", stack: "LangChain · Pinecone · OpenAI · Claude · Node.js", problem: "Teams were losing hours hunting for answers across huge piles of documents.", approach: "Built a retrieval-augmented search system on Pinecone and vector databases, with LLMs answering from the retrieved sources.", result: "Semantic search across 50,000+ indexed documents." },
  { n: "02", name: "Natural Language → SQL", img: "", type: "AI / ANALYTICS", stack: "OpenAI · Anthropic · PostgreSQL · React", problem: "Non-technical users depended on engineers for every report.", approach: "Integrated OpenAI and Anthropic models so people can ask questions in plain language and get analytics generated for them.", result: "Self-serve analytics through conversation, inside enterprise analytics platforms." },
  { n: "03", name: "High-Traffic MERN Platform", img: "", type: "SAAS / FULL STACK", stack: "React · Node.js · TypeScript · PostgreSQL · AWS", problem: "A growing SaaS platform was slowing down under heavy load.", approach: "Redesigned APIs and database access, then trimmed the frontend with code splitting, lazy loading and bundle optimization.", result: "10,000+ concurrent users, 40% better performance and 35% faster page loads." },
  { n: "04", name: "AI Agents & Workflow Automation", img: "", type: "AGENTIC AI", stack: "LangChain · CrewAI · AutoGen · MCP · AWS", problem: "Repetitive operations, document handling and support queries were eating team time.", approach: "Designed AI agents that handle business workflows, document processing and customer support, deployed as scalable microservices.", result: "Less manual work, higher team productivity and high-availability AI services." },
];

export const caseStudy = {
  title: "Case study: scaling a MERN SaaS platform to 10,000+ concurrent users",
  steps: [
    ["Measure", "Profiled slow API routes, heavy queries and bundle size before changing anything, so every fix had a number behind it."],
    ["Optimize", "Reworked APIs and database access. Result: about 40% better application performance."],
    ["Streamline", "Code splitting, lazy loading and bundle trimming cut page load times by around 35%."],
    ["Ship & Mentor", "Containerised with Docker on AWS (EC2, S3) with CI/CD, while mentoring juniors through code reviews and architecture talks."],
  ],
};

export const jobs = [
  { when: "JUN 2026 — PRESENT", role: "Lead Data & Cloud Engineer", co: "ElevenCoreX · Remote, India", text: "Building AI-native applications that automate business workflows and deliver measurable impact, using LLMs, AI agents and modern cloud architecture.", points: ["AI agents with LangChain, CrewAI, AutoGen and MCP", "Enterprise RAG systems on Pinecone indexing 50,000+ documents", "OpenAI, Claude and custom LLMs integrated into SaaS platforms", "Natural Language → SQL in enterprise analytics platforms", "Scalable AI microservices on AWS with Docker and Kubernetes", "Leading distributed teams and mentoring developers"] },
  { when: "MAY 2022 — MAY 2026", role: "Senior Data & Backend System Engineer", co: "The RapidHire · Indore", text: "Led development of scalable, AI-powered SaaS applications for global clients.", points: ["Architected a MERN platform for 10,000+ concurrent users, up 40% in performance", "Natural Language → SQL with OpenAI and Anthropic LLMs", "REST APIs and React components with Node.js, TypeScript, PostgreSQL and AWS", "Cut page load times by 35% through code splitting and lazy loading", "Docker, EC2, S3 and CI/CD for reliable releases", "Mentored junior engineers through reviews and best practices"] },
  { when: "APR 2019 — MAY 2022", role: "Database & Backend Software Engineer", co: "Samyak Computer Pvt. Ltd. · Indore", text: "Started the full stack journey: responsive web apps, APIs and integrations in an Agile team.", points: ["React.js, Bootstrap, Node.js and Express.js applications", "Payment gateways, authentication, notifications and third-party APIs", "Refactored legacy modules into component-based architecture", "Production support, deployment and maintenance"] },
  { when: "JUN 2016 — APR 2019", role: "Systems & Infrastructure Engineer", co: "TFD Communications Pvt. Ltd. · Indore", text: "Enterprise data work for financial accounting, billing and reconciliation applications.", points: ["ETL workflows, relational schemas and T-SQL / PL-SQL stored procedures", "Legacy ERP and financial data migrations", "Automated validation scripts to remove duplicate records", "UAT, release management and root-cause fixes with finance, QA and ops"] },
];

export const edu = { school: "RGPV University · JDCT", degree: "B.E., Electrical, Electronics & Communication Engineering", when: "2007 — 2011", extra: "Chess player · Trip organizer · Anti-ragging member · Blood donation group" };

export const stats = [[10, "+", "Years of experience"], [10000, "+", "Concurrent users served"], [50000, "+", "Documents indexed (RAG)"], [40, "%", "Performance gain on a MERN platform"]];

export const steps = [["01", "Listen", "A call to understand your goals, users and constraints."], ["02", "Plan", "Scope, timeline and a clear, fixed roadmap."], ["03", "Design", "Layouts, motion and prototypes you can react to."], ["04", "Build", "Clean, tested code with regular progress demos."], ["05", "Launch", "Deployment, monitoring and support after go-live."]];

export const plans = [["Launch Pack", "A fast, polished landing page or portfolio with animation."], ["Product Build", "A full web or AI app with auth, data, dashboards and APIs."], ["Retainer", "Ongoing development, fixes and new features every month."]];

export const studioServices = ["Application Development", "Web Design", "Brand Design", "Video Editing", "Video Production", "Audio Engineering", "Corporate Events", "Event Coordination", "Live Events", "Product Launch Events"];

// Sample text: replace with real client feedback.
export const quotes = [["Sample", "Replace this with a real client testimonial. Short and specific works best."], ["Sample", "Add the client's name, role and company here."], ["Sample", "Real quotes build more trust than any design effect."]];

export const faqs = [["Do you take freelance projects?", "Yes. I work with startups, agencies and enterprises, remotely from Indore, India."], ["Can you build AI features into my product?", "Yes: LLM integration, RAG search, AI agents and workflow automation are what I do every day."], ["What do you need to start?", "A short brief: goal, audience, deadline and any references you like."], ["Do you also teach?", "I mentor developers and run a YouTube channel that explains tech concepts and trends simply."], ["Do you work with a team?", "Yes. KUKREJA//LAB can bring designers and developers in when a project needs them."]];
