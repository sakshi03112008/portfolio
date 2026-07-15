import { useState, useRef, useEffect } from "react";
import "./App.css";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaGithub, 
  FaLinkedin, 
  FaInstagram, 
  FaSpotify, 
  FaCheckCircle, 
  FaChevronDown, 
  FaChevronUp, 
  FaWhatsapp 
} from "react-icons/fa";

// Asset imports
import profile from "./assets/it's me.jpeg";
import project1 from "./assets/project1.jpeg";
import project2 from "./assets/project2.jpeg";
import project3 from "./assets/project3.jpeg";

import reactCertificate from "./assets/react-certificate.jpeg";
import javaCertificate from "./assets/java-certificate.jpeg";
import webCertificate from "./assets/web-certificate.jpeg";

// Audio File Import
import safarnamaSong from "./assets/safarnama.mp3"; 

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  
  // Custom Roadmap State
  const [expandedStep, setExpandedStep] = useState(null);
  const [completedSteps, setCompletedSteps] = useState([1, 2, 3, 4, 5]); 

  // --- NEW FEATURES STATE & LOGIC ---
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentProgress = (window.pageYOffset / totalScroll) * 100;
        setScrollProgress(currentProgress);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Projects Data
  const projects = [
    {
      id: 1,
      image: project1,
      title: "Portfolio Website",
      description: "React JS portfolio website with animations.",
      url: "https://github.com/yourusername/portfolio-repo"
    },
    {
      id: 2,
      image: project2,
      title: "Amazon Clone",
      description: "E-commerce website using HTML, CSS and JavaScript.",
      url: "https://yourusername.github.io/amazon-clone"
    },
    {
      id: 3,
      image: project3,
      title: "Netflix Clone",
      description: "OTT platform using Java, JDBC and MySQL CRUD database rules.",
      url: "https://github.com/yourusername/netflix-clone"
    }
  ];

  // Roadmap Data
  const roadmapSteps = [
    {
      id: 1,
      title: "JavaScript Basics",
      emoji: "🚀",
      topics: [
        "What is JavaScript?",
        "Variables (var, let, const)",
        "Data Types & Operators",
        "Type Conversion",
        "Basic Input/Output (alert, prompt, console.log)"
      ]
    },
    {
      id: 2,
      title: "Control Flow & Functions",
      emoji: "🔄",
      topics: [
        "Conditional Statements (if, else, else if)",
        "Loops (for, while, do...while)",
        "Break & Continue",
        "Functions (Declaration, Expression, Arrow)",
        "Scope (Global, Local) & Hoisting"
      ]
    },
    {
      id: 3,
      title: "Objects & Arrays",
      emoji: "📦",
      topics: [
        "Arrays (Create, Access, Methods)",
        "Objects (Create, Access, Methods)",
        "Nested Objects & Arrays",
        "The 'this' keyword"
      ]
    },
    {
      id: 4,
      title: "DOM Manipulation",
      emoji: "🎨",
      topics: [
        "What is DOM?",
        "Selectors (getElementById, querySelector, etc.)",
        "Changing Content, Styles, and Attributes",
        "Creating, Adding, and Removing Elements",
        "Event Listeners"
      ]
    },
    {
      id: 5,
      title: "Events & Form Handling",
      emoji: "📝",
      topics: [
        "Common Events (click, mouseover, keydown, etc.)",
        "Event Object",
        "Form Handling & Form Validation"
      ]
    },
    {
      id: 6,
      title: "Asynchronous JavaScript",
      emoji: "⏳",
      topics: [
        "Callbacks & Promises",
        "Async/Await",
        "Error Handling (try...catch)",
        "Fetch API (GET, POST)"
      ]
    },
    {
      id: 7,
      title: "ES6+ Features",
      emoji: "⚡",
      topics: [
        "Let & Const / Arrow Functions",
        "Template Literals & Destructuring",
        "Spread & Rest Operators",
        "Default Parameters",
        "Modules (import/export) & Classes"
      ]
    },
    {
      id: 8,
      title: "Advanced Concepts",
      emoji: "🧠",
      topics: [
        "Closures",
        "Prototypes & Prototypal Inheritance",
        "this, call(), apply(), bind()",
        "Event Loop",
        "Local Storage & Session Storage",
        "JSON"
      ]
    },
    {
      id: 9,
      title: "Practice & Build Projects",
      emoji: "🏆",
      topics: [
        "Solve JavaScript Problems (HackerRank, LeetCode)",
        "Build Small Projects (DOM-based)",
        "Build Real-World Web Apps",
        "Contribute to Open Source"
      ]
    }
  ];

  // Toggle Music
  const toggleMusic = (e) => {
    e.preventDefault(); 
    if (!audioRef.current) {
      audioRef.current = new Audio(safarnamaSong);
      audioRef.current.loop = true; 
    }
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => 
        console.log("Audio play blocked by browser interaction rules:", err)
      );
    }
    setIsPlaying(!isPlaying);
  };

  // Toggle Accordion step
  const toggleStep = (id) => {
    setExpandedStep(expandedStep === id ? null : id);
  };

  // Check/Uncheck roadmap completion
  const toggleComplete = (id, e) => {
    e.stopPropagation(); 
    if (completedSteps.includes(id)) {
      setCompletedSteps(completedSteps.filter(stepId => stepId !== id));
    } else {
      setCompletedSteps([...completedSteps, id]);
    }
  };

  // Calculate percentage of JS Mastery
  const progressPercent = Math.round((completedSteps.length / roadmapSteps.length) * 100);

  return (
    <div className={isLightMode ? "light-theme" : ""}>
      {/* Scroll Progress Indicator Bar */}
      <div className="scroll-progress-container">
        <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }}></div>
      </div>

      {/* Background Stars */}
      <div className="stars-container">
        <div className="stars small-stars"></div>
        <div className="stars medium-stars"></div>
        <div className="stars large-stars"></div>
      </div>

      {/* NAVBAR */}
      <nav>
        <h1>Sakshi</h1>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#roadmap">JS Roadmap</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#certificates">Certificates</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        
        {/* Theme Toggle Button */}
        <button className="theme-toggle-btn" onClick={() => setIsLightMode(!isLightMode)}>
          {isLightMode ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <motion.div
          className="left"
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h3>Welcome to my Portfolio</h3>
          <h1>Hi, I'm <span style={{ WebkitTextFillColor: "initial" }}>Sakshi Mane</span></h1>
          <div className="typing">React & Frontend Developer</div>
          <p>I build dynamic, responsive interfaces using modern JavaScript frameworks.</p>

          <div className="buttons">
            <button>Hire Me</button>
            <a href="/resume.pdf" download="Sakshi_Mane_Resume.pdf" style={{ textDecoration: 'none' }}>
              <button className="outline">Download CV</button>
            </a>
          </div>

          <div className="social">
            <a href="https://github.com" target="_blank" rel="noreferrer"><FaGithub /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FaLinkedin /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /></a>
            
            <a href="https://wa.me/919876543210" className="whatsapp-link" target="_blank" rel="noreferrer">
              <FaWhatsapp />
            </a>

            <a href="#" className="music-link" onClick={toggleMusic}>
              <FaSpotify />
              {isPlaying && (
                <div className="music-equalizer">
                  <span></span><span></span><span></span>
                </div>
              )}
            </a>
          </div>
        </motion.div>

        <motion.div
          className="right"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <img src={profile} alt="Sakshi Profile" />
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about" id="about">
        <h2>About Me</h2>
        <p className="about-lead">I'm a passionate frontend engineer currently pursuing my Diploma in Computer Engineering...</p>
        
        <div className="about-sticky-track">
          <div className="about-card card-1">
            <h3>Design</h3>
            <p>Creating clean, modern interfaces that ensure a delightful and fluid user experience across devices.</p>
          </div>
          <div className="about-card card-2">
            <h3>Development</h3>
            <p>Writing reliable, modular React applications backed by clean architecture and optimized codebases.</p>
          </div>
          <div className="about-card card-3">
            <h3>Growth</h3>
            <p>Constantly learning new frontend tech, exploring frameworks, and sharpening systems design workflows.</p>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="skills" id="skills">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2>My Skills</h2>
          <div className="skill-box">
            <div className="skill">
              <div className="skill-title"><span>HTML</span><span>95%</span></div>
              <div className="progress html"><div></div></div>
            </div>
            <div className="skill">
              <div className="skill-title"><span>CSS</span><span>90%</span></div>
              <div className="progress css"><div></div></div>
            </div>
            <div className="skill">
              <div className="skill-title"><span>JavaScript</span><span>85%</span></div>
              <div className="progress js"><div></div></div>
            </div>
            <div className="skill">
              <div className="skill-title"><span>React JS</span><span>85%</span></div>
              <div className="progress react"><div></div></div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* INTERACTIVE ROADMAP SECTION */}
      <section className="roadmap-section" id="roadmap">
        <h2>My JavaScript Journey</h2>
        <p className="roadmap-subtitle">Interactive guide mapping my growth from JavaScript foundations to advanced architecture.</p>
        
        <div className="progress-widget">
          <div className="widget-header">
            <span>Roadmap Mastery</span>
            <span className="percent">{progressPercent}% Completed</span>
          </div>
          <div className="widget-bar">
            <div className="widget-fill" style={{ width: `${progressPercent}%` }}></div>
          </div>
          <p className="widget-desc">Click the checkmarks below to update my learning status in real-time!</p>
        </div>

        <div className="roadmap-accordion">
          {roadmapSteps.map((step) => {
            const isCompleted = completedSteps.includes(step.id);
            const isOpen = expandedStep === step.id;

            return (
              <div 
                className={`roadmap-node ${isCompleted ? "node-completed" : ""} ${isOpen ? "node-open" : ""}`} 
                key={step.id}
                onClick={() => toggleStep(step.id)}
              >
                <div className="node-header">
                  <div className="node-info">
                    <span className="node-num">{step.id}</span>
                    <span className="node-emoji">{step.emoji}</span>
                    <h3>{step.title}</h3>
                  </div>
                  <div className="node-actions">
                    <button 
                      className={`checkmark-btn ${isCompleted ? "checked" : ""}`} 
                      onClick={(e) => toggleComplete(step.id, e)}
                      title={isCompleted ? "Mark as Incomplete" : "Mark as Completed"}
                    >
                      <FaCheckCircle />
                    </button>
                    <span className="arrow-icon">
                      {isOpen ? <FaChevronUp /> : <FaChevronDown />}
                    </span>
                  </div>
                </div>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div 
                      className="node-body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ul>
                        {step.topics.map((topic, index) => (
                          <li key={index}>✦ {topic}</li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="projects" id="projects">
        <h2>My Projects</h2>
        <div className="project-container">
          {projects.map((project) => (
            <div className="project-card" key={project.id}>
              <img src={project.image} alt={project.title} />
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.url} target="_blank" rel="noreferrer">
                <button>View Project</button>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section className="education" id="education">
        <h2>Education</h2>
        <div className="timeline">
          <div className="timeline-card">
            <h3>Diploma in Computer Engineering</h3>
            <h4>2024 - Present</h4>
            <p>Learning modern software design patterns, Java, ReactJS, and MySQL.</p>
          </div>
          <div className="timeline-card">
            <h3>SSC</h3>
            <h4>Completed</h4>
            <p>Completed Secondary School Certificate Education with honors.</p>
          </div>
        </div>
      </section>

      {/* CERTIFICATES SECTION */}
      <section className="certificate" id="certificates">
        <h2>My Certificates</h2>
        <div className="certificate-container">
          <div className="certificate-card" onClick={() => window.open(reactCertificate)}>
            <div className="certificate-icon">🏆</div>
            <h3>React JS</h3>
            <p>Frontend Development Certificate</p>
          </div>
          <div className="certificate-card" onClick={() => window.open(javaCertificate)}>
            <div className="certificate-icon">☕</div>
            <h3>Java Programming</h3>
            <p>Core Java Programming Certificate</p>
          </div>
          <div className="certificate-card" onClick={() => window.open(webCertificate)}>
            <div className="certificate-icon">💻</div>
            <h3>Web Development</h3>
            <p>HTML, CSS & JavaScript Certificate</p>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="contact" id="contact">
        <form 
          onSubmit={(e) => {
            e.preventDefault(); 
            alert("Message is sent!"); 
            e.target.reset(); 
          }}
        >
          <h2>Contact Me</h2>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea rows="6" placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

      {/* FOOTER */}
      <footer>
        <h2>Sakshi Mane</h2>
        <p>React Developer | Frontend Developer</p>
        <div className="footer-icons">
          <a href="#"><FaGithub /></a>
          <a href="#"><FaLinkedin /></a>
          <a href="#"><FaInstagram /></a>
          <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer"><FaWhatsapp /></a>
        </div>
        <p className="copy">© 2026 All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;