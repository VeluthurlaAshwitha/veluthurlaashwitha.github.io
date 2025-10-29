import profile from "./assets/profile.jpg";

import html from "./assets/techstack/html.png";
import css from "./assets/techstack/css.png";
import sass from "./assets/techstack/sass.png";
import js from "./assets/techstack/js.png";
import react from "./assets/techstack/react.png";
import redux from "./assets/techstack/redux.png";
import tailwind from "./assets/techstack/tailwind.png";
import bootstrap from "./assets/techstack/bootstrap.png";
import vscode from "./assets/techstack/vscode.png";
import github from "./assets/techstack/github.png";
import git from "./assets/techstack/git.png";
import npm from "./assets/techstack/npm.png";
import postman from "./assets/techstack/postman.png";
import figma from "./assets/techstack/figma.png";
// Porject Images
import projectImage1 from "./assets/projects/project1.jpg";
import projectImage2 from "./assets/projects/project2.jpg";
import projectImage3 from "./assets/projects/project3.jpg";
import projectImage4 from "./assets/projects/project4.jpg";
import projectImage5 from "./assets/projects/project5.jpg";
import projectImage6 from "./assets/projects/project6.jpg";

// Logos
export const logos = {
  logo: "VA",
};

// Enter your Personal Details here
export const personalDetails = {
  name: "Veluthurla Ashwitha",
  tagline: "I build things for web",
  img: profile,
  about: `I am Veluthurla Ashwitha, a dedicated and enthusiastic computer science student at Jain Deemed-to-be University, Bengaluru, pursuing a B.Tech in Computer Science Engineering. With a strong academic background, including a CGPA of 9.42/10, I have developed a solid foundation in core concepts like algorithms, data structures, computer networks, and operating systems. Driven by my passion for technology and problem-solving, I enjoy working on innovative projects, exploring machine learning, and building responsive web applications. I am always eager to learn new skills and stay updated with the latest advancements in AI, software development, and cloud computing. My goal is to leverage my technical expertise and creativity to develop impactful solutions and contribute to cutting-edge technology.`,
};

// Enter your Social Media URLs here
export const socialMediaUrl = {
  linkdein: "https://www.linkedin.com/ashwitha-veluthurla",
  github: "https://www.github.com/VeluthurlaAshwitha",
  twitter: "#",
  instagram: "#",
};

// Enter your Work Experience here
export const workDetails = [
  {
    Position: "Software Developer Intern",
    Company: `AscendSoft`,
    Location: "Online",
    Type: "Internship",
    Duration: "January – April 2025",
    Responsibilities: [
      "Worked on Linux-based environments using PHP and JavaScript for backend/frontend development.",
      "Assisted in debugging, testing, and performance optimization.",
      "Participated in code reviews and feature implementation.",
    ],
  },
];


// Enter your Education Details here
export const eduDetails = [
  {
    Position: "B.Tech - Computer Science Engineering",
    Company: "Jain Deemed-to-be University",
    Location: "Bengaluru",
    Type: "Full Time",
    Duration: "2022 – 2026",
    Details: ["CGPA: 9.42/510"],
  },
  {
    Position: "Class XII",
    Company: "Narayana Junior College",
    Location: "Andhra Pradesh",
    Type: "Full Time",
    Duration: "2020 – 2022",
    Details: ["Score: 94"],
  },
  {
    Position: "Class X (ICSE)",
    Company: "Ongole Public School",
    Location: "Andhra Pradesh",
    Type: "Full Time",
    Duration: "2019 – 2020",
    Details: ["Score: 94"],
  },
];


// Tech Stack and Tools
export const techStackDetails = {
  html: html,
  css: css,
  js: js,
  react: react,
  tailwind: tailwind,
  vscode: vscode,
  postman: postman,
  npm: npm,
  git: git,
  github: github,
};

// Enter your Project Details here
export const projectDetails = [
  {
    title: "AI-Based Personal Health Care Assistant",
    image: projectImage1,
    description: `Designed a responsive health assistant web app enabling users to track vitals, view health trends, and receive personalized suggestions via an intuitive UI.`,
    techstack: "Node.js, React.js, JavaScript, CSS3, MongoDB, HTML5",
    previewLink: "",
    githubLink: "https://github.com/VeluthurlaAshwitha/AI_Based_Healthcare_Assistant",
  },
  {
    title: "Shrimp Disease Detection using ML",
    image: projectImage2,
    description: `Built a computer vision pipeline using YOLOv8 to detect and classify shrimp diseases from images with real-time prediction capability.`,
    techstack: "Python, YOLOv8, OpenCV, Pandas, NumPy, Google Colab",
    previewLink: "",
    githubLink: "https://github.com/VeluthurlaAshwitha/Shrimp-disease-detection",
  },
  {
    title: "EduBot University Chatbot Portal",
    image: projectImage3,
    description: `Developed a student-centric portal offering login, academic dashboards, and both a predefined and AI-powered chatbot using Gemini for instant query resolution.`,
    techstack: "Python, Flask, HTML, CSS, JavaScript, Gemini API",
    previewLink: "",
    githubLink: "https://github.com/VeluthurlaAshwitha/EduBot",
  },
];

// Enter your Contact Details here
export const contactDetails = {
  email: "veluthurlaashwitha@gmail.com",
};
