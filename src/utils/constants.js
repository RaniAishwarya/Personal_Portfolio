import { TbBrandPython } from "react-icons/tb";
import { FaJava, FaAws, FaDocker, FaGithub } from "react-icons/fa";
import { TbBrandJavascript } from "react-icons/tb";
import { GrReactjs } from "react-icons/gr";
import { IoLogoNodejs } from "react-icons/io";
import { SiMongodb, SiExpress } from "react-icons/si";

export const skills = [
  { name: "python", icon: TbBrandPython },
  { name: "Java", icon: FaJava },
  { name: "JavaScript", icon: TbBrandJavascript },
  { name: "React JS", icon: GrReactjs },
  { name: "Node JS", icon: IoLogoNodejs },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Express JS", icon: SiExpress },
  { name: "AWS", icon: FaAws },
  { name: "Docker", icon: FaDocker },
  { name: "GitHub", icon: FaGithub },
  
];


export const projects = [
  {
    name: "Chess Game",
    description: "A Real-time Multiplayer chess game built using the Socket.IO & MERN stack (MongoDB, Express, React, Node.js) combined with Chess.js.",
    Github: "",
    LiveDemo: "",
    img : "/project-images/chessgame.png"
  },
 
  {
    name: "Prescripto",
    description: "An AI-powered prescription analysis system that digitizes handwritten medical prescriptions using OCR, CRNN and NLP to extract medicine details, dosages with automated medication reminders.",
    Github: "",
    LiveDemo: "",
    img : "/project-images/prescripto.JPG"
  },
  {
    name: "VPC - Cloud Hosting",
    description : "This project designs an AWS Virtual Private Cloud to tackle three key challenges: security, availability, and traffic management. Goal is to create a secure and scalable infrastructure where we can host servers safely and securely.",
    Github: "",
    Blog: "",
    img : "/project-images/aws-vpc.avif"
  },
  {
    name: "Personal Portfolio",
    description: "I built this portfolio from the ground up using React JS and Tailwind CSS, with simple keyframe animations to enhance the user experience.",
    Github: "",
    LiveDemo: "",
    img : "/project-images/portfolio.png"
  },
  {
    name: "GrubGo",
    description: "A food donation platform that connects restaurants and supermarkets with NGOs and shelters through location-based matching, real-time updates and efficient surplus food management.",
    Github: "",
    LiveDemo: "",
    img : "/project-images/grubgo.png"
  },
 
];
