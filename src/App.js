import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, ChevronDown, Menu, X, Code, Database, Cloud, Briefcase, GraduationCap, User, Send, Award } from 'lucide-react';
import './App.css';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 100;

      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all fields');
      return;
    }
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const experiences = [
    {
      company: "Extreme Reach XR",
      role: "Full-stack Developer",
      period: "January 2025 – May 2025",
      location: "Boston, USA",
      achievements: [
        "Migrated legacy ASP.NET MVC applications to Angular framework, systematically converting C# codebase and modernizing architecture, resulting in 40% load time reduction",
        "Integrated Redis caching, RabbitMQ messaging, and Swagger documentation for backend optimization, achieving 35% API response time improvement",
        "Developed dynamic UI components using Kendo UI Framework with responsive design patterns, increasing user satisfaction scores by 50%",
        "Optimized SQL Server database queries and implemented stored procedures using OrmLite, improving query execution performance by 45%"
      ]
    },
    {
      company: "Jain Jagruti Center Startup",
      role: "Front-End Developer",
      period: "October 2022 – August 2023",
      location: "Mumbai, India",
      achievements: [
        "Architected React.js based student collaboration platform using HTML5, CSS3, and JavaScript to scale beyond 1,000 concurrent users, supporting 10,000+ active students",
        "Engineered server-side integration using Python, Angular, Node.js, and REST APIs to ensure system reliability, achieving 99.5% uptime",
        "Implemented CI/CD pipelines with Git, GitHub, Docker, and Jenkins to reduce development errors, decreasing bugs by 60%",
        "Collaborated in agile development, applying SDLC methodologies to accelerate feature delivery, increasing sprint velocity by 40%"
      ]
    },
    {
      company: "Tata Consultancy Services",
      role: "Backend Engineer",
      period: "June 2021 – June 2022",
      location: "Mumbai, India",
      achievements: [
        "Built enterprise Stock Market Banking Mobile API using Java, Hibernate, and Struts framework, processing 100,000+ daily transactions",
        "Secured NSDL applications implementing Oracle SQL, NoSQL, XML, and AES/DES encryption, improving security posture by 95%",
        "Designed microservices architecture with Redis concurrency optimization and Kafka integration, improving response times by 50%",
        "Delivered client solutions applying SOLID principles and agile methodologies, maintaining 98% client satisfaction rate"
      ]
    }
  ];

  const projects = [
    {
      title: "AI-Powered Agricultural Assistant with Multi-Agent LLM Architecture",
      company: "Personal Project",
      description: "Built an intelligent agricultural assistant implementing OpenAI function calling and RAG integration for automated farming consultations",
      technologies: ["OpenAI", "Python", "LLM", "RAG", "Multi-Agent Systems", "API Integration"],
      achievements: [
        "75% faster farmer decision-making through automated Chain-of-Thought reasoning",
        "60% improved farming accuracy through context-aware recommendations",
        "85% user engagement supporting real-time consultations across 3+ languages"
      ],
      github: true
    },
    {
      title: "Elasticsearch Parent-Child Indexing with Async Queue Processing",
      company: "Personal Project",
      description: "Advanced Big Data Indexing System with parent-child relationships and async processing capabilities",
      technologies: ["Elasticsearch", "Python", "OAuth 2.0", "JSON", "Queue Processing"],
      achievements: [
        "Architected system for 50K+ insurance plan JSON docs with 95% accuracy",
        "Cut response times by 60% through async PATCH/DELETE/POST message pipeline",
        "Ensured 100% data integrity with OAuth 2.0 and conditional JSON validation"
      ],
      github: true
    },
    {
      title: "AWS Research Assistant Web Page",
      company: "Reality Design Lab",
      description: "Automated workflow processing integrating MTurk API using AWS Signature V4 for real-time HIT submission management",
      technologies: ["AWS", "Google Apps Script", "MTurk API", "Amazon Mechanical Turk"],
      achievements: [
        "Automated workflow processing by 80%",
        "Eliminated 100% of manual approval errors",
        "Processed 29,300+ sci-fi/action films dataset for AR/VR developers"
      ]
    }
  ];

  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code size={24} />,
      skills: ["Java", "Python", "C++", "C#", "Go", ".NET", "JavaScript", "WPF", "XAML"]
    },
    {
      title: "Web Technologies",
      icon: <ExternalLink size={24} />,
      skills: ["React", "Angular", "Node.js", "Spring Boot", "Flask", "Django", "REST APIs", "GraphQL", "RabbitMQ"]
    },
    {
      title: "Cloud & DevOps",
      icon: <Cloud size={24} />,
      skills: ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes", "Terraform", "Jenkins", "Git", "SQS", "Kafka"]
    },
    {
      title: "Databases & Architecture",
      icon: <Database size={24} />,
      skills: ["PostgreSQL", "SQL Server", "Oracle", "MongoDB", "Redis", "DynamoDB", "Elasticsearch", "Microservices"]
    }
  ];

  const education = [
    {
      degree: "Master of Science, Computer Software Engineering",
      school: "Northeastern University",
      location: "Boston, USA",
      period: "Expected December 2025",
      current: true
    },
    {
      degree: "Bachelor of Engineering, Computer Science",
      school: "Mumbai University",
      location: "Mumbai, India",
      period: "June 2021",
      current: false
    }
  ];

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-brand">Deshna Shah</div>
          
          {/* Desktop Navigation */}
          <div className="nav-menu">
            {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`nav-link ${activeSection === item.toLowerCase() ? 'active' : ''}`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="mobile-menu">
            {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="mobile-nav-link"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className={`hero-content ${isVisible ? 'visible' : ''}`}>
          <div className="hero-avatar">
            <User size={64} />
          </div>
          <h1 className="hero-title">Deshna Shah</h1>
          <p className="hero-subtitle">Full-stack Developer & Software Engineer</p>
          <p className="hero-description">
            Master's student at Northeastern University with 3+ years of professional experience in Java, Python, React, 
            and cloud technologies. Specialized in scalable distributed systems and AI-powered applications.
          </p>

          <div className="hero-buttons">
            <a href="mailto:shah.des@northeastern.edu" className="btn btn-primary">
              <Mail size={20} />
              <span>Get In Touch</span>
            </a>
            <a href="https://github.com/deshna-s/" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <Github size={20} />
              <span>GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/deshna-shah-48031a147/" target="_blank" rel="noopener noreferrer" className="btn btn-linkedin">
              <Linkedin size={20} />
              <span>LinkedIn</span>
            </a>
          </div>

          <button
            onClick={() => scrollToSection('about')}
            className="scroll-indicator"
          >
            <ChevronDown size={32} />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          
          <div className="about-grid">
            <div className="about-text">
              <p>
                I'm a passionate full-stack developer currently pursuing my Master's in Computer Software Engineering 
                at Northeastern University. With over 3 years of professional experience, I've worked across the full 
                technology stack, from enterprise banking APIs to AI-powered agricultural assistants.
              </p>
              <p>
                My journey has taken me from backend engineering at Tata Consultancy Services to full-stack development 
                at innovative startups like Extreme Reach XR. I specialize in building scalable, high-performance applications 
                using modern technologies like React, Angular, Java, Python, and cloud platforms.
              </p>
              <p>
                I'm particularly interested in distributed systems, microservices architecture, AI/ML applications, 
                and creating seamless user experiences that solve real-world problems. My recent work includes multi-agent 
                LLM systems and advanced data indexing solutions.
              </p>
            </div>
            
            <div className="about-stats">
              <div className="stat-card">
                <MapPin size={20} />
                <div>
                  <div className="stat-label">Location</div>
                  <div className="stat-value">Boston, USA</div>
                </div>
              </div>
              
              <div className="stat-card">
                <GraduationCap size={20} />
                <div>
                  <div className="stat-label">Education</div>
                  <div className="stat-value">MS Computer Software Engineering</div>
                </div>
              </div>
              
              <div className="stat-card">
                <Briefcase size={20} />
                <div>
                  <div className="stat-label">Experience</div>
                  <div className="stat-value">3+ Years</div>
                </div>
              </div>
              
              <div className="stat-card">
                <Award size={20} />
                <div>
                  <div className="stat-label">Specialization</div>
                  <div className="stat-value">AI & Distributed Systems</div>
                </div>
              </div>
            </div>
          </div>

          {/* Education Section */}
          <div className="education-section">
            <h3 className="subsection-title">Education</h3>
            <div className="education-grid">
              {education.map((edu, index) => (
                <div key={index} className="education-card">
                  <div className="education-header">
                    <div className="education-school">
                      <GraduationCap size={20} />
                      <h4>{edu.school}</h4>
                    </div>
                    {edu.current && <span className="current-badge">Current</span>}
                  </div>
                  <p className="education-degree">{edu.degree}</p>
                  <div className="education-details">
                    <span>{edu.location}</span>
                    <span>{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section section-dark">
        <div className="container">
          <h2 className="section-title">Professional Experience</h2>
          
          <div className="experience-list">
            {experiences.map((exp, index) => (
              <div key={index} className="experience-card">
                <div className="experience-header">
                  <div className="experience-info">
                    <h3 className="experience-role">{exp.role}</h3>
                    <h4 className="experience-company">{exp.company}</h4>
                    <p className="experience-location">{exp.location}</p>
                  </div>
                  <div className="experience-period">{exp.period}</div>
                </div>
                
                <div className="achievements-list">
                  {exp.achievements.map((achievement, i) => (
                    <div key={i} className="achievement">
                      <div className="achievement-bullet"></div>
                      <p>{achievement}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  {project.github && (
                    <a href="https://github.com/deshna-s/" target="_blank" rel="noopener noreferrer" className="project-github">
                      <Github size={20} />
                    </a>
                  )}
                </div>
                
                {project.company && (
                  <p className="project-company">{project.company}</p>
                )}
                
                <p className="project-description">{project.description}</p>
                
                <div className="project-technologies">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
                
                <div className="project-achievements">
                  {project.achievements.map((achievement, i) => (
                    <div key={i} className="project-achievement">
                      <div className="achievement-bullet-small"></div>
                      <p>{achievement}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section section-dark">
        <div className="container">
          <h2 className="section-title">Technical Skills</h2>
          
          <div className="skills-grid">
            {skillCategories.map((category, index) => (
              <div key={index} className="skill-category">
                <div className="category-header">
                  <div className="category-icon">{category.icon}</div>
                  <h3 className="category-title">{category.title}</h3>
                </div>
                
                <div className="skills-list">
                  {category.skills.map((skill, i) => (
                    <div key={i} className="skill-item">
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          
          <div className="contact-grid">
            <div className="contact-info">
              <div>
                <h3 className="contact-heading">Let's Connect</h3>
                <p className="contact-text">
                  I'm always interested in new opportunities and collaborations. 
                  Whether you have a project in mind, want to discuss AI/ML applications, 
                  or just want to chat about technology, feel free to reach out!
                </p>
              </div>
              
              <div className="contact-links">
                <a href="mailto:shah.des@northeastern.edu" className="contact-link">
                  <Mail size={20} />
                  <span>shah.des@northeastern.edu</span>
                </a>
                <a href="tel:857-869-1147" className="contact-link">
                  <Phone size={20} />
                  <span>857-869-1147</span>
                </a>
                <div className="contact-link">
                  <MapPin size={20} />
                  <span>Boston, USA</span>
                </div>
              </div>
              
              <div className="social-links">
                <a href="https://github.com/deshna-s/" target="_blank" rel="noopener noreferrer" className="social-link github">
                  <Github size={24} />
                </a>
                <a href="https://www.linkedin.com/in/deshna-shah-48031a147/" target="_blank" rel="noopener noreferrer" className="social-link linkedin">
                  <Linkedin size={24} />
                </a>
              </div>
            </div>
            
            <div className="contact-form">
              <div className="form-group">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="form-input"
                  placeholder="Your name"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="form-input"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="form-textarea"
                  placeholder="Your message..."
                />
              </div>
              
              <button onClick={handleSubmit} className="btn btn-primary btn-full">
                <Send size={20} />
                <span>Send Message</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Deshna Shah. Built with React.js and modern web technologies.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;