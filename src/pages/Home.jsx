
import React from "react";
import "./Home.css";

const profile = {
  name: "Chandra Mahesh Goud Yarlagadda",
  email: "chandramahesh9193@gmail.com",
  phone: "+91-7036634243",
  location: "Hyderabad, Telangana, India",
  github: "https://github.com/Chandra99275",
  linkedin:
    "https://www.linkedin.com/in/chandramaheshgoud-yarlagadda-25393b368/",
};

const projects = [
  {
    number: "01",
    icon: "🏢",
    name: "NexusHR",
    category: "HR Workforce Management Platform",
    date: "July 2026",
    description:
      "A workforce management platform for handling employee records, attendance and leave workflows, supported by a Spring Boot backend and a React analytics dashboard.",
    details: [
      "Built a layered Spring Boot backend with 20+ REST API endpoints.",
      "Applied Java 8 Streams, Lambdas and Optional for filtering, grouping and reporting.",
      "Implemented custom exceptions and JUnit tests for the service layer.",
      "Created a React and TypeScript analytics dashboard.",
      "Designed a normalized PostgreSQL schema using joins, indexes and views.",
    ],
    stack: ["Java", "Spring Boot", "Spring Data JPA", "React", "TypeScript", "PostgreSQL"],
    color: "blue",
  },
  {
    number: "02",
    icon: "🤝",
    name: "SyncSpace",
    category: "Real-Time Collaboration Platform",
    date: "August 2026",
    description:
      "A real-time collaboration application featuring a shared whiteboard and code editor, allowing multiple users to work together with synchronized updates.",
    details: [
      "Developed a shared whiteboard and code editor.",
      "Implemented multi-user synchronization using Socket.IO and WebSockets.",
      "Added JWT authentication and protected routes.",
      "Used password hashing to improve account security.",
    ],
    stack: ["React.js", "Node.js", "Socket.IO", "MongoDB", "JWT"],
    color: "purple",
  },
  {
    number: "03",
    icon: "💰",
    name: "Personal Financial Management System",
    category: "Full Stack Web Application",
    date: "November 2025",
    description:
      "A personal finance application that helps users manage income, expenses, budgets and transaction history through an interactive dashboard.",
    details: [
      "Built dashboards for income, expenses and budgets.",
      "Implemented transaction history management.",
      "Used MongoDB aggregation to generate spending summaries.",
      "Connected frontend features with backend APIs.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    color: "green",
  },
  {
    number: "04",
    icon: "📰",
    name: "Fake News Detection System",
    category: "AI / Machine Learning",
    date: "April 2025",
    description:
      "A Python-based machine learning project that analyzes the text content of news articles and classifies them as real or fake.",
    details: [
      "Built a text-based news classification system.",
      "Applied AI and machine learning concepts to analyze article content.",
      "Focused on identifying patterns in news text.",
    ],
    stack: ["Python", "Artificial Intelligence", "Machine Learning"],
    color: "orange",
  },
];

const skillGroups = [
  {
    icon: "☕",
    title: "Java Development",
    subtitle: "Core programming and backend development",
    skills: [
      "Core Java",
      "Object-Oriented Programming",
      "Collections Framework",
      "Java 8",
      "Lambda Expressions",
      "Functional Interfaces",
      "Method References",
      "Streams API",
      "Parallel Streams",
      "Optional Class",
      "Exception Handling",
      "Arrays and Strings",
      "Searching and Sorting",
      "Data Structures and Algorithms",
      "JDBC",
      "Spring Boot",
      "Spring Data JPA",
      "JUnit",
    ],
  },
  {
    icon: "🌐",
    title: "Frontend Development",
    subtitle: "Building responsive and interactive interfaces",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript ES6",
      "React.js",
      "TypeScript",
      "DOM Manipulation",
      "Event Handling",
      "Responsive Web Design",
      "Flexbox",
      "CSS Grid",
      "Reusable Components",
    ],
  },
  {
    icon: "⚙️",
    title: "Backend Development",
    subtitle: "Server-side logic and API development",
    skills: [
      "Spring Boot",
      "Spring Data JPA",
      "Node.js",
      "Express.js",
      "REST API Development",
      "JDBC",
      "JWT Authentication",
      "Protected Routes",
      "API Integration",
    ],
  },
  {
    icon: "🗄️",
    title: "Database Management",
    subtitle: "Working with relational and NoSQL databases",
    skills: [
      "ANSI SQL",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "SQL Joins",
      "Subqueries",
      "Views and Indexes",
      "GROUP BY and HAVING",
      "SQL Functions",
      "MongoDB Aggregation",
    ],
  },
  {
    icon: "🛠️",
    title: "Developer Tools",
    subtitle: "Development, testing and collaboration",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "JUnit",
      "JWT",
      "REST APIs",
      "Debugging",
      "Code Reviews",
      "API Testing",
    ],
  },
  {
    icon: "✨",
    title: "Generative AI",
    subtitle: "AI integration and responsible usage",
    skills: [
      "Generative AI Fundamentals",
      "Prompt Engineering",
      "Gemini API Integration",
      "AI-assisted Applications",
      "Hallucination Awareness",
      "Bias Awareness",
      "Data Privacy",
      "Ethical AI Considerations",
    ],
  },
];

const internships = [
  {
    icon: "☕",
    role: "Java Developer Intern",
    company: "Zidio",
    period: "March 2026 – June 2026",
    type: "Java Development",
    points: [
      "Developed and maintained Java application modules using Core Java and OOP principles.",
      "Worked with the Java Collections Framework.",
      "Used JDBC and SQL databases while working with REST APIs.",
      "Fixed application defects and collaborated with the team through Git.",
    ],
  },
  {
    icon: "💻",
    role: "Software Development Engineering Intern",
    company: "BlueStock",
    period: "November 2025 – December 2025",
    type: "Software Engineering",
    points: [
      "Debugged and fixed defects in an existing codebase.",
      "Worked on improving application stability.",
      "Tested changes before merging them through Git.",
      "Collaborated with developers on feature work, code reviews and daily engineering tasks.",
    ],
  },
  {
    icon: "🎨",
    role: "Web Development Intern",
    company: "Infyntrek Technologies",
    period: "September 2025 – December 2025",
    type: "Remote",
    points: [
      "Built responsive web interfaces using HTML5, CSS3 and JavaScript.",
      "Created reusable React.js components for mobile and desktop experiences.",
      "Integrated REST APIs with frontend components.",
      "Worked on delivering functional web application features.",
    ],
  },
  {
    icon: "🚀",
    role: "Full Stack Development Intern",
    company: "Cognify",
    period: "October 2025 – November 2025",
    type: "Remote",
    points: [
      "Developed full-stack features using React.js, Node.js, Express.js and MongoDB.",
      "Worked in a five-member development team.",
      "Owned frontend components and REST API integration.",
      "Collaborated using Git and validated endpoints with Postman.",
    ],
  },
];

const education = [
  {
    icon: "🎓",
    qualification: "B.Tech – Computer Science and Engineering",
    specialization: "Cyber Security",
    institution: "MLR Institute of Technology and Management (MLRITM)",
    period: "2024 – 2027",
    score: "7.8 / 10 CGPA",
  },
  {
    icon: "📘",
    qualification: "Diploma – Electronics and Communication Engineering",
    specialization: "ECET",
    institution: "Diploma Education",
    period: "2021 – 2024",
    score: "8.05 / 10",
  },
  {
    icon: "🏫",
    qualification: "Secondary School Certificate",
    specialization: "SSC",
    institution: "ZPHS Gowdavally",
    period: "2020",
    score: "10.0 / 10",
  },
];

const certifications = [
  {
    icon: "☕",
    name: "Java Programming",
    provider: "Infosys Springboard",
    date: "April 2025",
    description:
      "Certification in Java programming fundamentals and core programming concepts.",
  },
  {
    icon: "🐍",
    name: "Python Programming",
    provider: "Internshala",
    date: "September 2025",
    description:
      "Certification in Python programming and foundational development concepts.",
  },
  {
    icon: "🌐",
    name: "Web Development",
    provider: "Internshala",
    date: "November 2025",
    description:
      "Certification in web development fundamentals and frontend technologies.",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="section-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function Home() {
  return (
    <div className="portfolio">
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-mark">CM</span>
          <span>Chandra<span className="brand-dot">.</span></span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#internships">Internships</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href={`mailto:${profile.email}`} className="nav-contact">
          Let's Talk <span>↗</span>
        </a>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section-container" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="availability-dot"></span>
              OPEN TO OPPORTUNITIES
            </div>

            <p className="hero-intro">Hello, I'm</p>
            <h1>
              Chandra Mahesh
              <span>Goud Yarlagadda.</span>
            </h1>

            <h2 className="hero-role">
              Full Stack Developer <span>·</span> Java Developer
              <span>·</span> Software Developer
            </h2>

            <p className="hero-description">
              I build responsive web applications, develop Java-based
              backend systems and turn ideas into practical software
              solutions. I enjoy solving problems, learning new technologies
              and creating applications that are reliable and easy to use.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn-primary">
                Explore My Work <span>↗</span>
              </a>
              <a href="#contact" className="btn-secondary">
                Get In Touch
              </a>
            </div>

            <div className="hero-socials">
              <a href={profile.github} target="_blank" rel="noreferrer">
                ◉ GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                in LinkedIn
              </a>
              <a href={`mailto:${profile.email}`}>✉ Email</a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one"></div>
            <div className="visual-orbit orbit-two"></div>

            <div className="developer-card">
              <div className="editor-top">
                <div className="editor-dots">
                  <i></i><i></i><i></i>
                </div>
                <span>developer.java</span>
                <span className="editor-menu">•••</span>
              </div>

              <div className="editor-code">
                <p><span className="code-muted">01</span> <span className="code-purple">public class</span> <span className="code-yellow">Developer</span> {"{"}</p>
                <p><span className="code-muted">02</span> &nbsp;&nbsp;<span className="code-purple">String</span> name = <span className="code-green">"Chandra"</span>;</p>
                <p><span className="code-muted">03</span> &nbsp;&nbsp;<span className="code-purple">String</span> role = <span className="code-green">"Full Stack Developer"</span>;</p>
                <p><span className="code-muted">04</span> &nbsp;&nbsp;<span className="code-purple">String</span> backend = <span className="code-green">"Java & Spring Boot"</span>;</p>
                <p><span className="code-muted">05</span> &nbsp;&nbsp;<span className="code-purple">String</span> frontend = <span className="code-green">"React & JavaScript"</span>;</p>
                <p><span className="code-muted">06</span></p>
                <p><span className="code-muted">07</span> &nbsp;&nbsp;<span className="code-purple">void</span> <span className="code-yellow">buildFuture</span>() {"{"}</p>
                <p><span className="code-muted">08</span> &nbsp;&nbsp;&nbsp;&nbsp;learn();</p>
                <p><span className="code-muted">09</span> &nbsp;&nbsp;&nbsp;&nbsp;build();</p>
                <p><span className="code-muted">10</span> &nbsp;&nbsp;&nbsp;&nbsp;improve();</p>
                <p><span className="code-muted">11</span> &nbsp;&nbsp;{"}"}</p>
                <p><span className="code-muted">12</span> {"}"}</p>
              </div>

              <div className="editor-footer">
                <span>● Java</span>
                <span>UTF-8</span>
                <span>Ready to build</span>
              </div>
            </div>

            <div className="floating-card floating-java">
              <span>☕</span>
              <div><strong>Java</strong><small>Backend Development</small></div>
            </div>
            <div className="floating-card floating-react">
              <span>⚛️</span>
              <div><strong>React</strong><small>Frontend Development</small></div>
            </div>
            <div className="floating-card floating-api">
              <span>⚙️</span>
              <div><strong>REST APIs</strong><small>Application Integration</small></div>
            </div>
          </div>
        </section>

        {/* QUICK STATS */}
        <section className="stats-strip section-container">
          <div className="stat-item">
            <strong>04+</strong>
            <span>Internships</span>
          </div>
          <div className="stat-item">
            <strong>04</strong>
            <span>Projects</span>
          </div>
          <div className="stat-item">
            <strong>03</strong>
            <span>Certifications</span>
          </div>
          <div className="stat-item">
            <strong>2027</strong>
            <span>Graduation</span>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section-container section-block" id="about">
          <SectionHeading
            eyebrow="01 / ABOUT ME"
            title="A little about my journey"
            description="A developer focused on building useful software and continuously improving technical skills."
          />

          <div className="about-grid">
            <div className="about-main">
              <span className="about-icon">👨‍💻</span>
              <h3>Turning ideas into working applications.</h3>
              <p>
                I am a Computer Science and Engineering student specializing
                in Cyber Security at MLRITM, with an interest in Full Stack
                Development, Java Development and Software Engineering.
              </p>
              <p>
                My technical foundation includes Core Java, Object-Oriented
                Programming, Java 8 features, Spring Boot, React.js,
                JavaScript, REST APIs and database technologies such as
                MySQL, PostgreSQL and MongoDB.
              </p>
              <p>
                Through academic projects and four internships, I have gained
                practical exposure to application development, debugging,
                frontend implementation, API integration, database
                operations and collaborative software development.
              </p>
              <p>
                I aim to contribute to a development team where I can build
                quality applications, strengthen my engineering fundamentals
                and grow as a software professional.
              </p>
            </div>

            <div className="about-side">
              <div className="about-highlight">
                <span>☕</span>
                <div>
                  <h4>Java & Backend</h4>
                  <p>OOP, Spring Boot, JDBC and REST APIs</p>
                </div>
              </div>
              <div className="about-highlight">
                <span>⚛️</span>
                <div>
                  <h4>Frontend Development</h4>
                  <p>React, JavaScript and responsive interfaces</p>
                </div>
              </div>
              <div className="about-highlight">
                <span>🗄️</span>
                <div>
                  <h4>Database Technologies</h4>
                  <p>MySQL, PostgreSQL and MongoDB</p>
                </div>
              </div>
              <div className="about-highlight">
                <span>🚀</span>
                <div>
                  <h4>Software Engineering</h4>
                  <p>Debugging, testing, Git and team collaboration</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CAREER INTERESTS */}
        <section className="career-section">
          <div className="section-container">
            <SectionHeading
              eyebrow="CAREER INTERESTS"
              title="Where I want to contribute"
              description="I am interested in opportunities across application development and software engineering."
            />
            <div className="career-grid">
              <article className="career-card">
                <span>🌍</span>
                <h3>Full Stack Developer</h3>
                <p>
                  Developing complete web applications with responsive
                  frontend interfaces, backend services, REST APIs and
                  database integration.
                </p>
                <div>React · JavaScript · Node.js · Express · Databases</div>
              </article>
              <article className="career-card">
                <span>☕</span>
                <h3>Java Developer</h3>
                <p>
                  Building backend applications using Java fundamentals,
                  object-oriented design, Spring Boot, JDBC and persistence
                  technologies.
                </p>
                <div>Core Java · OOP · Spring Boot · JPA · JDBC</div>
              </article>
              <article className="career-card">
                <span>💡</span>
                <h3>Software Developer</h3>
                <p>
                  Contributing to software development through problem
                  solving, debugging, testing, API development and
                  collaborative engineering practices.
                </p>
                <div>Problem Solving · Git · JUnit · REST APIs</div>
              </article>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section-container section-block" id="projects">
          <SectionHeading
            eyebrow="02 / PROJECTS"
            title="Projects I've worked on"
            description="Practical projects that demonstrate my experience with frontend, backend, databases and AI/ML."
          />

          <div className="projects-grid">
            {projects.map((project) => (
              <article className={`project-card ${project.color}`} key={project.number}>
                <div className="project-top">
                  <span className="project-icon">{project.icon}</span>
                  <span className="project-number">{project.number}</span>
                </div>
                <span className="project-category">{project.category}</span>
                <h3>{project.name}</h3>
                <span className="project-date">📅 {project.date}</span>
                <p className="project-description">{project.description}</p>

                <div className="project-details">
                  {project.details.map((detail, index) => (
                    <p key={index}><span>✓</span> {detail}</p>
                  ))}
                </div>

                <div className="project-stack">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section className="skills-section" id="skills">
          <div className="section-container section-block">
            <SectionHeading
              eyebrow="03 / TECHNICAL SKILLS"
              title="My technology toolkit"
              description="A detailed overview of the programming languages, frameworks, databases and tools I have worked with."
            />

            <div className="skills-intro">
              <span>🧠</span>
              <p>
                My strongest development foundation is in Java programming
                and full-stack web development. I have also worked with
                databases, API integration, software testing and Generative
                AI concepts through projects and internships.
              </p>
            </div>

            <div className="skills-grid">
              {skillGroups.map((group) => (
                <article className="skill-card" key={group.title}>
                  <div className="skill-card-heading">
                    <span className="skill-icon">{group.icon}</span>
                    <div>
                      <h3>{group.title}</h3>
                      <p>{group.subtitle}</p>
                    </div>
                  </div>
                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* INTERNSHIPS */}
        <section className="section-container section-block" id="internships">
          <SectionHeading
            eyebrow="04 / EXPERIENCE"
            title="My internship journey"
            description="Four internship experiences that helped me understand real development workflows and teamwork."
          />

          <div className="experience-summary">
            <span>💼</span>
            <p>
              My internship experience spans Java development, software
              engineering, web development and full-stack application
              development. These roles gave me exposure to coding,
              debugging, responsive interfaces, API integration, testing
              and collaboration.
            </p>
          </div>

          <div className="timeline">
            {internships.map((internship, index) => (
              <article className="timeline-item" key={internship.company}>
                <div className="timeline-marker">
                  <span>{internship.icon}</span>
                </div>
                <div className="internship-card">
                  <div className="internship-topline">
                    <span className="internship-type">{internship.type}</span>
                    <span className="internship-period">{internship.period}</span>
                  </div>
                  <h3>{internship.role}</h3>
                  <h4>{internship.company}</h4>
                  <ul>
                    {internship.points.map((point, pointIndex) => (
                      <li key={pointIndex}>{point}</li>
                    ))}
                  </ul>
                  <span className="experience-index">
                    EXPERIENCE 0{index + 1}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section className="education-section" id="education">
          <div className="section-container section-block">
            <SectionHeading
              eyebrow="05 / EDUCATION"
              title="Academic background"
              description="My educational journey and academic qualifications."
            />

            <div className="education-grid">
              {education.map((item) => (
                <article className="education-card" key={item.qualification}>
                  <span className="education-icon">{item.icon}</span>
                  <span className="education-period">{item.period}</span>
                  <h3>{item.qualification}</h3>
                  <p>{item.specialization}</p>
                  <h4>{item.institution}</h4>
                  <div className="education-score">🏅 {item.score}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section className="section-container section-block" id="certifications">
          <SectionHeading
            eyebrow="06 / CERTIFICATIONS"
            title="Learning and certifications"
            description="Certifications that support my programming and web development foundation."
          />

          <div className="certification-grid">
            {certifications.map((certificate) => (
              <article className="certificate-card" key={certificate.name}>
                <div className="certificate-icon">{certificate.icon}</div>
                <span className="certificate-label">CERTIFICATION</span>
                <h3>{certificate.name}</h3>
                <h4>{certificate.provider}</h4>
                <p>{certificate.description}</p>
                <div className="certificate-date">
                  <span>📅</span> {certificate.date}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <div className="section-container contact-inner">
            <div className="contact-copy">
              <span className="section-eyebrow">07 / CONTACT</span>
              <h2>Let's build something meaningful together.</h2>
              <p>
                I am interested in Full Stack Developer, Java Developer and
                Software Developer opportunities. If you are looking for an
                enthusiastic developer who enjoys learning and building
                applications, let's connect.
              </p>
              <a href={`mailto:${profile.email}`} className="btn-primary">
                Send Me an Email <span>↗</span>
              </a>
            </div>

            <div className="contact-details">
              <a href={`mailto:${profile.email}`} className="contact-row">
                <span>✉️</span>
                <div><small>Email</small><strong>{profile.email}</strong></div>
                <b>↗</b>
              </a>
              <a href={`tel:${profile.phone}`} className="contact-row">
                <span>📞</span>
                <div><small>Phone</small><strong>{profile.phone}</strong></div>
                <b>↗</b>
              </a>
              <div className="contact-row">
                <span>📍</span>
                <div><small>Location</small><strong>{profile.location}</strong></div>
              </div>
              <a href={profile.github} target="_blank" rel="noreferrer" className="contact-row">
                <span>💻</span>
                <div><small>GitHub</small><strong>github.com/Chandra99275</strong></div>
                <b>↗</b>
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-row">
                <span>🔗</span>
                <div><small>LinkedIn</small><strong>Connect with me</strong></div>
                <b>↗</b>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand">
          <span className="brand-mark">CM</span>
          <span>Chandra<span className="brand-dot">.</span></span>
        </a>
        <p>Designed & built with care by Chandra Mahesh Goud Yarlagadda.</p>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default Home;
