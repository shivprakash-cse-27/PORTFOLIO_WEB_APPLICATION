// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
// import webverseLogo from './assets/company_logo/webverse_logo.png';
// import agcLogo from './assets/company_logo/agc_logo.png';
// import newtonschoolLogo from './assets/company_logo/newtonschool_logo.png';

// Education Section Logo's
// import glaLogo from './assets/education_logo/gla_logo.png';
// import bsaLogo from './assets/education_logo/bsa_logo.png';
// import vpsLogo from './assets/education_logo/vps_logo.png';

// Project Section Logo's
import QuickBit from './assets/work_logo/QuickBit.png';
import QuickBitImage from './assets/work_logo/QuickBitImage.png';
import QuickBitNote from './assets/work_logo/QuickBiteNote.png';
import SJS from './assets/work_logo/SmartJudiciarySystem.png';
import QuickAi from './assets/work_logo/QuickAi.png';
import QuickAiImage from './assets/work_logo/QuickAiImage.png';
import AIPromptHub from './assets/work_logo/AIPromptHub.png';
import TemplateHub from './assets/work_logo/templateHub.png';
// import movierecLogo from './assets/work_logo/movie_rec.png';
// import taskremLogo from './assets/work_logo/task_rem.png';
// import npmLogo from './assets/work_logo/npm.png';
// import webverLogo from './assets/work_logo/web_dig.png';
// import cmLogo from './assets/work_logo/cm.png';
// import imagesearchLogo from './assets/work_logo/image_search.png';
// import removebgLogo from './assets/work_logo/remove_bg.png';

import eduIcon from './assets/edu-icon-dark.png'



// image  section
import image1 from './assets/gallery section/first code.jpg';
import hackathon1 from './assets/gallery section/24h hackathon 1.png';
import hackathon2 from './assets/gallery section/24h hackathon.jpg';
import hackathonteam from './assets/gallery section/hackathon team.jpg';
import setup from './assets/gallery section/learning and code setup.png';

const data = [
  {
    icon1: './assets/edu-icon.png',
    icon2: './assets/edu-icon-dark.png',
  },
];

export const SkillsInfo = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'JavaScript (ES6+)', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
      { name: 'Python', logo: pythonLogo },
    ],
  },
  {
    title: 'AI Tools',
    skills: [
      { name: 'Claude Code', icon: 'sparkles' },
      { name: 'Cursor', icon: 'terminal' },
      { name: 'OpenAI Codex', icon: 'cpu' },
      { name: 'Google Antigravity', icon: 'zap' },
      { name: 'OpenCode (AI-assisted coding & debugging)', icon: 'code' },
    ],
  },
  {
    title: 'CS Fundamentals',
    skills: [
      { name: 'Data Structures & Algorithms (DSA)', icon: 'layers' },
      { name: 'Object-Oriented Programming (OOP)', icon: 'box' },
      { name: 'Problem Solving', icon: 'compass' },
      { name: 'Debugging', icon: 'tool' },
      { name: 'Testing', icon: 'check' },
    ],
  },
  {
    title: 'Frontend Technologies',
    skills: [
      { name: 'React.js', logo: reactjsLogo },
      { name: 'Next.js', logo: nextjsLogo },
      { name: 'Redux / Redux Toolkit', logo: reduxLogo },
      { name: 'HTML5', logo: htmlLogo },
      { name: 'CSS3', logo: cssLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Responsive Design', icon: 'smartphone' },
    ],
  },
  {
    title: 'Backend & Databases',
    skills: [
      { name: 'Node.js', logo: nodejsLogo },
      { name: 'Express.js', logo: expressjsLogo },
      { name: 'REST APIs', icon: 'globe' },
      { name: 'JWT Authentication', icon: 'lock' },
      { name: 'SQL', icon: 'database' },
      { name: 'NoSQL', icon: 'database' },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
      { name: 'MySQL', logo: mysqlLogo },
    ],
  },
  {
    title: 'Development Tools',
    skills: [
      { name: 'Git & GitHub (Version Control)', logo: githubLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Figma', logo: figmaLogo },
      { name: 'n8n (workflow automation)', icon: 'gitbranch' },
    ],
  },
  {
    title: 'Productivity Tools',
    skills: [
      { name: 'MS Excel', icon: 'grid' },
      { name: 'MS Word', icon: 'filetext' },
      { name: 'MS PowerPoint', icon: 'sliders' },
    ],
  },
];

export const experiences = [
  // {
  //   id: 0,
  //   img: webverseLogo,
  //   role: "Fullstack Developer",
  //   company: "Webverse Digital",
  //   date: "April 2024 - Present",
  //   desc: "Developed dynamic and scalable web applications using the MERN stack, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
  //   skills: [
  //     "HTML",
  //     "CSS",
  //     "JavaScript",
  //     "React JS",
  //     // "TypeScript",
  //     "Node JS",
  //     "Tailwind CSS",
  //     "MongoDb",
  //     // "Redux",
  //     // " Next Js",
  //   ],
  // },
  // {
  //   id: 1,
  //   img: agcLogo,
  //   role: "Fullstack Engineer",
  //   company: "Agumentik Group of Companies",
  //   date: "July 2023 - March 2024",
  //   desc: "Contributed to innovative projects as a Fullstack Engineer, leading both frontend and backend development using technologies such as HTML, CSS, JavaScript, PHP, SQL, Bootstrap, and ReactJS. Worked closely with the team to deliver responsive, high-performance web applications and improve user experience through seamless integration of various technologies.",
  //   skills: [
  //     "ReactJS",
  //     // "Redux",
  //     "JavaScript",
  //     "Tailwind CSS",
  //     "HTML",
  //     "CSS",
  //     "SQL",
  //   ],
  // },
  //add on inter
  // {
  //   id: 2,
  //   img: newtonschoolLogo,
  //   role: "Frontend Intern",
  //   company: "Newton School",
  //   date: "September 2021 - August 2022",
  //   desc: "Worked as a Frontend Developer Intern, designing and implementing scalable UI components and responsive websites using HTML, CSS, JavaScript, Bootstrap, and Material UI. Collaborated with the design team to translate wireframes and prototypes from Figma into interactive, user-friendly web pages.",
  //   skills: [
  //     "HTML",
  //     "CSS",
  //     "Javascript",
  //     "Bootstrap",
  //     "Figma",
  //     "Material UI",
  //   ],
  // },
];

export const education = [
  {
    id: 1,
    //img: bsaLogo,
    img: eduIcon,
    school: "Swami Vivekanand Subharti University",
    date: "2023 - 2027",
    //grade: "73.2%",
    //desc: "I completed my Bachelor's degree in Computer Science (B.Sc.) from BSA College, Mathura. Throughout my studies, I was immersed in a variety of subjects that deepened my understanding of computing and technology. From exploring Data Structures and Algorithms to diving into Web Development and Database Management Systems, I gained practical insights into the world of software development. My time at BSA College allowed me to work on projects that applied theoretical concepts to real-world problems.",
    degree: "B Tech (Computer Science Engineering)",
  },
  {
    id: 2,
    img: eduIcon,
    school: "A.N.S+2 SCHOOL,SUGGI,GAYA",
    date: "March 2023",
    //grade: "78%",
    // desc: "I completed my class 12 education from Vatsalya Public School, Govardhan, under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
    degree: "BSE(XII) - PCM with Computer Science",
  },
  // {
  //   id: 3,
  //   img: vpsLogo,
  //   school: "Vatsalya Public School Govardhan, Mathura",
  //   date: "Apr 2015 - March 2016",
  //   grade: "87.5%",
  //   desc: "I completed my class 10 education from Vatsalya Public School, Govardhan, under the CBSE board, where I studied Science with Computer.",
  //   degree: "CBSE(X), Science with Computer Application",
  // },
];

export const projects = [
  
  {
  id: 0,
  title: "AI Prompt Hub",
  description:
    "Developed a premium full-stack AI prompt sharing platform using Next.js 14, Node.js, Express.js, and MongoDB, featuring 50,000+ prompts across multiple categories. Implemented secure authentication with JWT, Google/GitHub OAuth, and OTP login, along with prompt saving, collections, likes, one-click copy, trending prompts, and an admin panel. Integrated Cloudinary for image uploads and built a responsive glassmorphism UI with Tailwind CSS and Framer Motion, supporting Free, Pro, and Team pricing tiers.",
  image: AIPromptHub,
  tags: [
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Cloudinary",
    "JWT",
    "OAuth",
    "Tailwind CSS",
    "Framer Motion",
  ],
  github: "https://github.com/shivprakash-cse-27/AI-Prompt-Hub",
  webapp: "https://ai-prompt-hub-phi.vercel.app/",
},

{
  id: 1,
  title: "TemplateHub Pro",
  description:
    "Developed a full-stack marketplace for developers and designers to browse, preview, and download website templates and reusable UI components. Built with Next.js 16, Node.js, Express.js, MongoDB, and Cloudinary, featuring JWT authentication, admin CRUD management, template filtering, code snippet copying, and file uploads. Implemented real-time customer support chat using Socket.io with typing and read indicators, along with Zustand for efficient client-side state management and a responsive dark/light glassmorphism UI.",
  image: TemplateHub,
  tags: [
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Cloudinary",
    "Socket.io",
    "JWT",
    "Zustand",
    "CSS"
  ],
  github: "https://github.com/shivprakash-cse-27/Template-Hub",
  webapp: "https://template-hub-umber.vercel.app/",
},
  {
    id: 2,
    title: "QuickBit",
    description:
      "Developed a scalable multi-vendor food delivery platform featuring real-time order tracking with Socket.io for seamless live updates. Implemented secure JWT-based authentication, OTP verification, and integrated the Razorpay payment gateway for smooth and reliable transactions. Designed and optimized a geo-location based delivery management system using MongoDB 2dsphere indexing to ensure efficient route handling and accurate location-based services.",
    image: QuickBit,
    tags: [" React.js", " Node.js", " Express.js", "MongoDB", " Socket.io", "Redux", "Razorpay", " Tailwind CSS",],
    github: "https://github.com/shivprakash-cse-27/QuickBite",
    webapp: "https://quickbite-vcji.onrender.com",
  },
  {
    id: 3,
    title: "QuickBitImage",
    description:
      "A full-stack quiz-based platform designed for GATE/UGC NET students to practice previous year questions and create customized tests. The platform offers comprehensive profile stats and detailed results, helping students track and improve their preparation journey effectively.",
    image: QuickBitImage,
    tags: ["React JS", "Node.js", "MongoDB", "Express", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/shivprakash-cse-27/QuickBiteImage",
    webapp: "https://quickbiteimage.onrender.com",
  },
  {
    id: 4,
    title: "QuickBitNote",
    description:
      "A full-stack quiz-based platform designed for GATE/UGC NET students to practice previous year questions and create customized tests. The platform offers comprehensive profile stats and detailed results, helping students track and improve their preparation journey effectively.",
    image: QuickBitNote,
    tags: ["React JS", "Node.js", "MongoDB", "Express", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/shivprakash-cse-27/QuickBiteNote",
    webapp: "https://quickbite-note.onrender.com/",
  },
  {
    id: 5,
    title: "Smart Judiciary System",
    description:
      "An AI-powered solution designed to enhance judicial efficiency and transparency. The system utilizes natural language processing and machine learning algorithms to analyze legal documents, predict case outcomes, and provide insights for informed decision-making in the judicial process.",
    image: SJS,
    tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/shivprakash-cse-27/Judiciary-Case-Backlog-Reduction",
    webapp: "https://judiciary-case-backlog-reduction.onrender.com/",
  },
  {
    id: 6,
    title: "QuickAi",
    description:
      "A comprehensive AI-powered platform that offers a wide range of AI tools and services, including  text generation, and code generation. The platform provides users with an intuitive interface to access various AI capabilities, making it a one-stop solution for all their AI needs.",
    image: QuickAi,
    tags: ["React JS", "Node.js", "MongoDB", "Express", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/shivprakash-cse-27/Quick-ai",
    webapp: "https://quick-ai-40o7.onrender.com/",
  },
  {
    id: 7 ,
    title: "QuickAiImage",
    description:
      "An AI-powered image generation platform that allows users to create unique and customized images using advanced machine learning algorithms. The platform provides an easy-to-use interface for generating high-quality images based on user input and preferences.",
    image: QuickAiImage,
    tags: ["React JS", "Node.js", "MongoDB", "Express", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/shivprakash-cse-27/Quick-AI-Image-Studio",
    webapp: "https://quick-ai-image-studio.onrender.com/",
  },


  //
  // {
  //   id: 8,
  //   title: "Image Background Remover",
  //   description:
  //     "An efficient background removal app built with React.js and API integration. Users can upload any image, remove the background, and download the transparent version for further use.",
  //   image: removebgLogo,
  //   tags: ["React JS", "API", "Image Processing", "HTML", "CSS", "Javascript"],
  //   github: "https://github.com/codingmastr/Image-Background-Remover",
  //   webapp: "https://removeyourbg.netlify.app/",
  // },
];

export const creations = [
  {
    id: 0,
    image: image1,
    objectPosition: "object-center",
    title: "My First Step into Programming – Hello World",
    description:
      "My first programming experience in the computer lab, successfully running the classic Hello World program and taking the first step into the world of coding.",
  },
  {
    id: 1,
    image: hackathon1,
    objectPosition: "object-center",
    title: "AI Hackathon – VIGYANOTSAV 2026: Building a Smart Judicial System",
    description:
      "Participated in AI Hackathon – VIGYANOTSAV 2026 and developed a Smart Judicial System, an AI-powered solution designed to improve judicial efficiency and transparency while enhancing my AI, teamwork, and problem-solving skills.",
  },
  {
    id: 2,
    image: hackathon2,
    objectPosition: "",
    title: "Team Smart Judicial System – AI Hackathon VIGYANOTSAV 2026",
    description:
      "Team Smart Judicial System at AI Hackathon VIGYANOTSAV 2026, collaborating to build an AI-powered solution for enhancing efficiency and transparency in the judicial system.",
  },
  {
    id: 3,
    image: hackathonteam,
    objectPosition: "object-left",
    title: "Team Smart Judicial System – AI Hackathon VIGYANOTSAV 2026",
    description:
      "The full Smart Judicial System team showcasing collaboration, innovation, and AI-driven problem-solving during AI Hackathon VIGYANOTSAV 2026.",
  },
  {
    id: 4,
    image: setup,
    objectPosition: "object-center",
    title: "My Learning & Coding Workspace",
    description:
      "A productive coding and learning environment where I develop programming skills, work on projects, and explore new technologies.",
  },
];  