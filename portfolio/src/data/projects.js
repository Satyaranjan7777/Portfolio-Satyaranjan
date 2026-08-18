import chatBg from '../assets/images/images.png';
import todo from "../assets/images/todo-app.jpg";
import foodApp from "../assets/images/urban-taste.png";
import cms from "../assets/images/cms-img.png";
import ezzyShopImg from "../assets/images/ezzyshop.png";

export const PROJECTS = [
  {
    id: 1,
    name: "Candidate Management System",
    title: "Candidate Management System",
    type: "internship", // badge: "Internship Project"
    featured: true,
    description:
      "A full-stack recruitment management platform developed during my MERN Stack internship to manage candidates, clients, jobs, recruiters, placements, invoices, and communication from one centralized dashboard.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "Cloudinary", "JWT", "XLSX"],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "Cloudinary", "JWT", "XLSX"],
    features: [
      "Excel bulk import with validation & duplicate detection",
      "Real-time team messaging via Socket.IO",
      "Client & invoice management with PDF generation",
      "Role-based dashboards for Admin, Manager, Recruiter",
    ],
    note: "Internship project — developed during MERN Stack internship. Source code is proprietary.",
    github: null, // no personal repo — show "Private / Proprietary" label
    live: null,
    image: cms,
    color: "#38BDF8",
  },
  {
    id: 2,
    name: "EzzyShop",
    title: "EzzyShop",
    type: "personal",
    featured: false,
    description:
      "A production-style full-stack E-Commerce application built with the MERN stack featuring secure JWT authentication, product catalog with search/filters, cart management, address handling, COD checkout, order history, and an admin management dashboard.",
    tags: ["React.js", "Node.js", "MongoDB", "Zustand", "Tailwind CSS", "JWT", "Express.js"],
    techStack: [
      "React.js",
      "Vite",
      "Zustand",
      "Axios",
      "React Hook Form",
      "Zod",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "bcrypt.js"
    ],
    features: [
      "JWT auth & role-based authorization",
      "Product search, filtering, sorting & pagination",
      "Cart & address management with COD checkout",
      "Admin panel for products, categories & orders",
    ],
    github: "https://github.com/Satyaranjan7777/EzzyShop",
    live: "https://ezzyshop.onrender.com/",
    image: ezzyShopImg,
    color: "#06B6D4",
  },
  {
    id: 3,
    name: "Draft-chat",
    title: "Draft-Chat",
    type: "personal",
    featured: false,
    description:
      "Built a real-time MERN chat application with secure authentication, one-to-one messaging, online user tracking, persistent chat history, Cloudinary media uploads, and responsive DaisyUI themes.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "Zustand", "JWT Authentication", "Cloudinary", "Tailwind CSS", "DaisyUI", "Real-Time Chat", "REST API", "Responsive Design"],
    techStack: ["React.js",
  "Zustand",
  "Tailwind CSS",
  "DaisyUI",
  "React Router",
  "Axios",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Mongoose",
  "Socket.IO",
  "JWT",
  "bcrypt.js",
  "Multer",
  "Cloudinary",
  "Vite"],
    features: [
      "Real-time messaging",
      "JWT authentication",
      "persistent chat history",
      "Cloudinary media uploads",
    ],
    github: "https://github.com/Satyaranjan7777/Draft_Chat",
    live: "https://draft-chat.netlify.app/",
    image: chatBg,
    color: "#818CF8",
  },
  {
    id: 4,
    name: "To-Do App",
    title: "To-Do App",
    type: "personal",
    featured: false,
    description:
      "A full-stack task management app with Node.js, Express, and MongoDB backend. Features complete CRUD operations, jQuery-driven frontend interactions, and database integration — demonstrating end-to-end full stack thinking.",
    tags: ["Node.js", "Express.js", "MongoDB", "jQuery", "HTML/CSS"],
    techStack: ["Node.js", "Express.js", "MongoDB", "jQuery", "HTML/CSS"],
    features: [
      "Full CRUD operations",
      "MongoDB database integration",
      "RESTful backend API",
      "jQuery dynamic UI updates",
    ],
    github: "https://github.com/Satyaranjan7777/To-Do-App",
    live: null,
    image: todo, // add todo.png to src/assets/images/ and import it to show here
    color: "#10B981",
  },
  {
    id: 5,
    name: "Urban Taste — Restaurant Website",
    title: "Urban Taste — Restaurant Website",
    type: "personal",
    featured: false,
    description:
      "A professional restaurant landing page with a clean, responsive UI. Built with HTML, CSS, and Bootstrap — showcasing strong UI fundamentals, layout structure, and mobile-first design.",
    tags: ["HTML", "CSS", "Bootstrap"],
    techStack: ["HTML", "CSS", "Bootstrap"],
    features: [
      "Responsive mobile-first design",
      "Clean restaurant UI layout",
      "Bootstrap grid system",
      "Smooth section navigation",
    ],
    github: "https://github.com/Satyaranjan7777/Urban_Taste-Restaurant",
    live: "https://urban-taste-restaurant.vercel.app/",
    image: foodApp, // add urbantaste.png to src/assets/images/ and import it to show here
    color: "#F472B6",
  }
];
