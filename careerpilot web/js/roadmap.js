/**
 * Career Pilot - Career Roadmap Module JavaScript Logic & Data
 */

const ROADMAPS_DATA = {
    "software-engineer": {
        title: "Software Engineer",
        overview: "Design, develop, test, and maintain software applications using computer science principles and programming languages.",
        growth: "+22% (Much faster than average)",
        beginnerSalary: 78000,
        midSalary: 118000,
        seniorSalary: 165000,
        responsibilities: [
            "Write clean, efficient, and well-documented code.",
            "Collaborate with cross-functional teams to define and design new features.",
            "Identify, debug, and resolve software defects and performance issues.",
            "Participate in code reviews to maintain code quality and share knowledge."
        ],
        phases: [
            {
                name: "Phase 1: Computer Science Foundations",
                skills: [
                    { id: "se-lang", name: "Programming Fundamentals", desc: "Master core programming concepts in a language like Python, Java, or C++ (loops, conditionals, functions, OOP).", resources: [{ name: "Python for Beginners", url: "https://docs.python.org/3/tutorial/" }, { name: "Java Programming Basics", url: "https://docs.oracle.com/javase/tutorial/" }] },
                    { id: "se-git", name: "Git & Version Control", desc: "Learn to track code changes, collaborate on GitHub, create branches, and handle pull requests.", resources: [{ name: "Git Handbook", url: "https://guides.github.com/introduction/git-handbook/" }] },
                    { id: "se-dsa", name: "Data Structures & Basic Algorithms", desc: "Understand arrays, linked lists, stacks, queues, trees, search algorithms, and basic sorting.", resources: [{ name: "Data Structures Reference", url: "https://www.geeksforgeeks.org/data-structures/" }] }
                ]
            },
            {
                name: "Phase 2: Core Engineering & Systems",
                skills: [
                    { id: "se-oop", name: "Object-Oriented Design", desc: "Apply design patterns, inheritance, polymorphism, and encapsulation to build reusable modules.", resources: [{ name: "Refactoring & Design Patterns", url: "https://refactoring.guru/" }] },
                    { id: "se-db", name: "Relational Databases & SQL", desc: "Learn relational design, write complex SQL queries, indexes, and understand transaction ACID properties.", resources: [{ name: "SQL Tutorial", url: "https://www.w3schools.com/sql/" }] },
                    { id: "se-api", name: "Web Protocols & REST APIs", desc: "Understand HTTP/HTTPS, JSON, client-server models, and how to build and consume RESTful endpoints.", resources: [{ name: "MDN HTTP Guide", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP" }] }
                ]
            },
            {
                name: "Phase 3: Production Scale & DevOps",
                skills: [
                    { id: "se-sys", name: "System Design & Architecture", desc: "Learn scalability, load balancers, caching (Redis), CDNs, and microservices design.", resources: [{ name: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer" }] },
                    { id: "se-cloud", name: "Cloud Computing (AWS/GCP)", desc: "Deploy apps using virtual servers, managed databases, serverless compute, and object storage services.", resources: [{ name: "AWS Getting Started", url: "https://aws.amazon.com/getting-started/" }] },
                    { id: "se-devops", name: "CI/CD & Containerization", desc: "Package applications with Docker, and automate builds and tests with GitHub Actions or Jenkins.", resources: [{ name: "Docker Curriculum", url: "https://docker-curriculum.com/" }] }
                ]
            }
        ],
        projects: [
            { difficulty: "beginner", title: "CLI Task Manager", desc: "Build a command-line application that allows users to add, list, edit, and delete tasks, storing them in a JSON file.", tech: ["Python", "JSON", "Git"] },
            { difficulty: "intermediate", title: "E-Commerce REST API", desc: "Create a backend server supporting product listings, shopping carts, user authentication, and order processing.", tech: ["Node.js", "Express", "PostgreSQL", "JWT"] },
            { difficulty: "advanced", title: "Distributed Chat Server", desc: "Develop a real-time chat application with multiple channels, support for active user status, and horizontal scaling.", tech: ["Go/Node.js", "WebSockets", "Redis PubSub", "Docker"] }
        ],
        certs: [
            { title: "AWS Certified Developer - Associate", issuer: "Amazon Web Services", icon: "fa-brands fa-aws" },
            { title: "Google Associate Cloud Engineer", issuer: "Google Cloud", icon: "fa-brands fa-google" }
        ],
        interviewPrep: {
            technical: [
                { q: "Explain the difference between a process and a thread.", a: "A process is an executing instance of an application with its own isolated memory space. A thread is a path of execution within a process, sharing memory and resources with other threads in the same process." },
                { q: "What is an index in a database, and how does it speed up queries?", a: "An index is a data structure (typically a B-Tree) that stores pointer values to database table records. It speeds up search queries by avoiding full-table scans, but adds overhead for write operations (INSERT/UPDATE/DELETE)." }
            ],
            hr: [
                { q: "Describe a time you had a technical disagreement with a team member. How did you resolve it?", a: "Focus on presenting your point of view objectively using data or code prototypes, active listening to their proposal, and finding a compromised solution or seeking feedback from a senior developer." }
            ]
        },
        resumeTips: {
            keywords: ["System Design", "OOP", "RESTful APIs", "SQL", "Git", "Docker", "CI/CD", "AWS"],
            actionVerbs: ["Developed", "Engineered", "Refactored", "Optimized", "Designed", "Scaled"],
            atsGuidance: "Highlight project impact with metrics: e.g., 'Optimized query latency by 40% by implementing database indexing'."
        }
    },
    "fullstack-developer": {
        title: "Full Stack Developer",
        overview: "Build and maintain both the frontend user interfaces and the backend database systems of web applications.",
        growth: "+24% (Extremely high demand)",
        beginnerSalary: 80000,
        midSalary: 122000,
        seniorSalary: 170000,
        responsibilities: [
            "Develop interactive user interfaces using modern JavaScript frameworks.",
            "Design and deploy robust databases, server-side APIs, and logic processes.",
            "Ensure cross-platform compatibility, security, and responsive layouts.",
            "Optimize server performance and browser rendering metrics."
        ],
        phases: [
            {
                name: "Phase 1: Front-End Core Foundations",
                skills: [
                    { id: "fs-html", name: "Semantic HTML5 & CSS3 Layouts", desc: "Build responsive web structures using grid, flexbox, and semantic elements for SEO and accessibility.", resources: [{ name: "CSS Layouts", url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/" }] },
                    { id: "fs-js", name: "Modern JavaScript (ES6+)", desc: "Master asynchronous code (Promises, async/await), DOM manipulation, closures, and modules.", resources: [{ name: "JavaScript Info", url: "https://javascript.info/" }] },
                    { id: "fs-git", name: "Git Collaboration", desc: "Learn local repository setup, commits, resolving conflicts, and working on remote projects.", resources: [{ name: "GitHub Skills", url: "https://skills.github.com/" }] }
                ]
            },
            {
                name: "Phase 2: Back-End Logic & Databases",
                skills: [
                    { id: "fs-node", name: "Node.js & Express Framework", desc: "Create server environments, handle middleware, custom request/response parsing, and routing.", resources: [{ name: "Express Documentation", url: "https://expressjs.com/" }] },
                    { id: "fs-sql", name: "Relational Databases & ORMs", desc: "Learn SQL schema design, relationships (1:M, M:N), and use ORMs like Sequelize or Prisma.", resources: [{ name: "Prisma Quickstart", url: "https://www.prisma.io/docs/getting-started" }] },
                    { id: "fs-auth", name: "Authentication & Security", desc: "Implement JWT, session store, cookie validation, passwords hashing with bcrypt, and CORS headers.", resources: [{ name: "OWASP Cheat Sheet", url: "https://cheatsheetseries.owasp.org/" }] }
                ]
            },
            {
                name: "Phase 3: Advanced Frontend & Cloud Services",
                skills: [
                    { id: "fs-react", name: "React.js Framework", desc: "Build single-page apps using hooks, context API, state managers, and routing libraries.", resources: [{ name: "React Docs", url: "https://react.dev/" }] },
                    { id: "fs-deploy", name: "Cloud Deployment & Docker", desc: "Containerize apps with Docker, deploy to servers like Render, Heroku or Vercel, and configure custom domains.", resources: [{ name: "Dockerizing React & Node", url: "https://www.docker.com/blog/how-to-dockerize-a-react-app/" }] },
                    { id: "fs-testing", name: "Integration Testing", desc: "Write frontend component tests with Testing Library, API tests with Supertest, and End-to-End checks.", resources: [{ name: "Vitest Tutorial", url: "https://vitest.dev/guide/" }] }
                ]
            }
        ],
        projects: [
            { difficulty: "beginner", title: "Personal Portfolio & Contact Form", desc: "Create a responsive portfolio website detailing skills, featuring a contact form integrated with Formspree.", tech: ["HTML5", "CSS3", "JavaScript", "Git"] },
            { difficulty: "intermediate", title: "Full-Stack Blog Engine", desc: "Build a blogging website allowing users to create accounts, write posts, upload images, and comment on other posts.", tech: ["React", "Node.js", "MongoDB", "Express"] },
            { difficulty: "advanced", title: "Real-Time Kanban Board", desc: "Develop a collaborative workspace dashboard where teams can move cards, chat, and customize boards synchronously.", tech: ["Next.js", "PostgreSQL", "Socket.io", "TailwindCSS"] }
        ],
        certs: [
            { title: "Meta Full-Stack Developer Professional Certificate", issuer: "Meta (Coursera)", icon: "fa-solid fa-graduation-cap" },
            { title: "AWS Certified Developer - Associate", issuer: "Amazon Web Services", icon: "fa-brands fa-aws" }
        ],
        interviewPrep: {
            technical: [
                { q: "What is CORS, and why is it important?", a: "Cross-Origin Resource Sharing (CORS) is a browser security mechanism that restricts web pages from requesting resources from a different domain than the one that served the page. Servers must respond with access control headers (e.g., Access-Control-Allow-Origin) to permit cross-origin requests." },
                { q: "Compare SQL vs NoSQL databases.", a: "SQL databases are relational, table-based, have a predefined schema, and scale vertically (ideal for structured transactions). NoSQL databases are non-relational, document-based, have a dynamic schema, and scale horizontally (ideal for unstructured, high-volume data)." }
            ],
            hr: [
                { q: "Tell me about a project you built from scratch. What challenges did you face?", a: "Explain the architecture, describe a specific bottleneck (e.g., state sync issues, slow queries), how you diagnosed it, and what technologies you selected to resolve it." }
            ]
        },
        resumeTips: {
            keywords: ["React.js", "Node.js", "Express", "SQL", "MongoDB", "JWT", "Docker", "Git", "REST APIs"],
            actionVerbs: ["Created", "Deployed", "Integrated", "Programmed", "Optimized", "Architected"],
            atsGuidance: "Always include projects featuring both backend APIs and interactive frontend frameworks. Mention deployment to show production knowledge."
        }
    },
    "frontend-developer": {
        title: "Frontend Developer",
        overview: "Design and implement user-facing visual and interactive interfaces of web applications.",
        growth: "+18% (Strong sustained demand)",
        beginnerSalary: 72000,
        midSalary: 105000,
        seniorSalary: 148000,
        responsibilities: [
            "Build reusable, highly responsive user interface components.",
            "Translate UI/UX design mockups into functional semantic HTML/CSS.",
            "Optimize rendering speeds, animation frame-rates, and script payloads.",
            "Ensure browser accessibility standards (WCAG) and cross-browser consistency."
        ],
        phases: [
            {
                name: "Phase 1: Layout & Core Interaction",
                skills: [
                    { id: "fe-html", name: "Semantic HTML & Accessibility", desc: "Apply proper tag layouts, ARIA attributes, and keyboard navigation configurations.", resources: [{ name: "WAI-ARIA Overview", url: "https://www.w3.org/WAI/standards-guidelines/aria/" }] },
                    { id: "fe-css", name: "Modern CSS layout styles", desc: "Master CSS variables, responsive design, media queries, flexbox, grid, and transitions.", resources: [{ name: "CSS Grid Guide", url: "https://css-tricks.com/snippets/css/complete-guide-grid/" }] },
                    { id: "fe-js", name: "JavaScript DOM APIs", desc: "Learn event bubbling, fetching APIs, dynamic layout generation, and asynchronous logic.", resources: [{ name: "Learn Javascript", url: "https://javascript.info/" }] }
                ]
            },
            {
                name: "Phase 2: Modern Frameworks & Style Systems",
                skills: [
                    { id: "fe-react", name: "React.js Ecosystem", desc: "Master hooks (useState, useEffect, useMemo), state routing, and context APIs.", resources: [{ name: "React Documentation", url: "https://react.dev" }] },
                    { id: "fe-styles", name: "TailwindCSS & Style Modules", desc: "Use utility-first classes, design tokens, responsive breakpoints, and CSS-in-JS components.", resources: [{ name: "Tailwind CSS Docs", url: "https://tailwindcss.com/docs" }] },
                    { id: "fe-tools", name: "Build tools & Bundlers", desc: "Understand compilation, bundling with Vite, package management with NPM/PNPM.", resources: [{ name: "Vite Guide", url: "https://vitejs.dev/guide/" }] }
                ]
            },
            {
                name: "Phase 3: Optimization, Testing & State",
                skills: [
                    { id: "fe-state", name: "Global State Managers", desc: "Configure global stores using Redux Toolkit, Zustand, or Recoil.", resources: [{ name: "Zustand Getting Started", url: "https://zustand-demo.pmnd.rs/" }] },
                    { id: "fe-perf", name: "Web Performance Tuning", desc: "Optimize images, lazy load bundles, analyze Web Vitals (LCP, FID, CLS), and use CDN hosting.", resources: [{ name: "web.dev Performance Guide", url: "https://web.dev/fast/" }] },
                    { id: "fe-test", name: "Component Unit Testing", desc: "Write test blocks for UI components using Jest, Vitest, and user-event simulation.", resources: [{ name: "Testing Library Tutorial", url: "https://testing-library.com/" }] }
                ]
            }
        ],
        projects: [
            { difficulty: "beginner", title: "Weather Forecast Dashboard", desc: "Create a clean dashboard displaying current weather and a 5-day forecast by consuming a public Weather API.", tech: ["HTML5", "CSS3", "JavaScript (Fetch)"] },
            { difficulty: "intermediate", title: "Dynamic Task Manager (Kanban)", desc: "Build a drag-and-drop task board enabling categorizing tasks, filtering, search, and local storage storage.", tech: ["React.js", "Zustand", "TailwindCSS"] },
            { difficulty: "advanced", title: "Collaborative Design Canvas", desc: "Develop an interactive image editor canvas allowing users to draw shapes, add text, and export compositions.", tech: ["Next.js", "TypeScript", "HTML5 Canvas", "Redux"] }
        ],
        certs: [
            { title: "Meta Frontend Developer Professional Certificate", issuer: "Meta", icon: "fa-solid fa-graduation-cap" },
            { title: "UX Design Certificate", issuer: "Google Career Certificates", icon: "fa-solid fa-graduation-cap" }
        ],
        interviewPrep: {
            technical: [
                { q: "What are Core Web Vitals, and how do you improve them?", a: "Core Web Vitals are three user-centered performance metrics: LCP (Largest Contentful Paint for loading), FID/INP (First Input Delay/Interaction to Next Paint for interactivity), and CLS (Cumulative Layout Shift for visual stability). They are improved by compressing images, lazy loading non-critical scripts, preloading assets, and keeping layout widths static." },
                { q: "Explain Event Delegation.", a: "Event delegation is a design pattern where a single event listener is attached to a parent element to manage events for all current and future child elements. It leverages event bubbling, avoiding the need to bind listeners to individual node items." }
            ],
            hr: [
                { q: "How do you keep up with the fast-evolving frontend ecosystem?", a: "Mention reading developer feeds like Dev.to, CSS-Tricks, MDN updates, newsletters (JavaScript Weekly), building side projects with new tools (like Next.js 14, Vite, Turbopack), and following core team announcements." }
            ]
        },
        resumeTips: {
            keywords: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "TailwindCSS", "Vite", "Web Vitals", "Jest"],
            actionVerbs: ["Designed", "Programmed", "Optimized", "Refactored", "Styled", "Implemented"],
            atsGuidance: "Feature numbers reflecting performance speedups, e.g., 'Reduced initial load time by 35% by implementing lazy loading and tree-shaking'."
        }
    },
    "backend-developer": {
        title: "Backend Developer",
        overview: "Architect, build, and support the server-side logic, databases, API networks, and security of applications.",
        growth: "+21% (High demand, critical architecture)",
        beginnerSalary: 76000,
        midSalary: 115000,
        seniorSalary: 160000,
        responsibilities: [
            "Design secure, fast RESTful and GraphQL API protocols.",
            "Write database schemas, stored procedures, and query indexes.",
            "Implement secure authentication, cryptography, and server session systems.",
            "Monitor server loads, error logs, and optimize script resources."
        ],
        phases: [
            {
                name: "Phase 1: Programming & Query Foundations",
                skills: [
                    { id: "be-lang", name: "Server Languages Mastery", desc: "Build backend logic using Python (Django/FastAPI), Node.js (Express), or Go.", resources: [{ name: "Node.js Learning Path", url: "https://nodejs.dev/en/learn/" }] },
                    { id: "be-sql", name: "Relational Query Syntax (SQL)", desc: "Learn to design database schemas, write complex queries, and join tables in PostgreSQL.", resources: [{ name: "PostgreSQL Tutorial", url: "https://www.postgresqltutorial.com/" }] },
                    { id: "be-git", name: "Version Control Systems", desc: "Master branches, merge conflicts, staging, and remote repository hosting.", resources: [{ name: "Git Documentation", url: "https://git-scm.com/doc" }] }
                ]
            },
            {
                name: "Phase 2: API Architectures & Security",
                skills: [
                    { id: "be-api", name: "RESTful API Best Practices", desc: "Design structured route parameters, response codes, error responses, and Swagger specs.", resources: [{ name: "REST API Design Guide", url: "https://swagger.io/resources/open-api/" }] },
                    { id: "be-auth", name: "Secure Authentication Systems", desc: "Implement JWT tokens, refresh tokens, cookie validation, password encryption, and OAuth2.", resources: [{ name: "Auth0 Security Cheat Sheet", url: "https://auth0.com/blog/critical-web-security-best-practices/" }] },
                    { id: "be-nosql", name: "NoSQL Databases & Caching", desc: "Understand document models (MongoDB) and in-memory caches (Redis) for key-value structures.", resources: [{ name: "Redis Core Concepts", url: "https://redis.io/docs/about/" }] }
                ]
            },
            {
                name: "Phase 3: Microservices & Scale Dev",
                skills: [
                    { id: "be-docker", name: "Docker Containerization", desc: "Build Docker images, handle networking ports, volumes, and multi-container setups using Docker Compose.", resources: [{ name: "Docker Compose Tutorial", url: "https://docs.docker.com/compose/" }] },
                    { id: "be-scale", name: "Microservices & Message Queues", desc: "Architect decoupling with Docker services, and manage message transfers with RabbitMQ or Kafka.", resources: [{ name: "Kafka Introduction", url: "https://kafka.apache.org/documentation/" }] },
                    { id: "be-cloud", name: "Cloud Architecture (AWS)", desc: "Manage server clusters (EC2), managed DBs (RDS), CDN caching, and automated cloud logs.", resources: [{ name: "AWS Architecture Center", url: "https://aws.amazon.com/architecture/" }] }
                ]
            }
        ],
        projects: [
            { difficulty: "beginner", title: "API Directory List (Books/Movies)", desc: "Create a simple CRUD REST API allowing client queries to add, read, edit, and delete elements from a database.", tech: ["Node.js", "Express", "SQLite"] },
            { difficulty: "intermediate", title: "Secure Chat Backend (WebSockets)", desc: "Build a socket communication backend enabling real-time secure messaging with channel groupings.", tech: ["Python", "FastAPI", "WebSockets", "PostgreSQL"] },
            { difficulty: "advanced", title: "High-Throughput Logging Engine", desc: "Create an asynchronous backend parser designed to intake, format, queue, and log millions of events daily.", tech: ["Go", "Kafka", "Elasticsearch", "Docker"] }
        ],
        certs: [
            { title: "AWS Certified Developer - Associate", issuer: "AWS", icon: "fa-brands fa-aws" },
            { title: "MongoDB Certified Developer", issuer: "MongoDB Association", icon: "fa-solid fa-database" }
        ],
        interviewPrep: {
            technical: [
                { q: "What is database normalization, and when should you denormalize?", a: "Normalization is the process of organizing database tables to reduce redundancy and improve data integrity (usually up to 3NF). You denormalize (introduce redundant data) when read performance is critical, reducing complex joins on frequently read dashboards." },
                { q: "Explain JWT structure.", a: "A JSON Web Token consists of three parts separated by dots: Header (specifying token type and signing algorithm), Payload (containing the user claims, e.g. userId, role, and expiration timestamp), and Signature (generated by hashing header+payload with a private key to verify integrity)." }
            ],
            hr: [
                { q: "How do you guarantee server stability during high-traffic spikes?", a: "Explain implementing caching layers (Redis), setting up horizontal scaling with load balancers, rate limiting endpoints (e.g., using express-rate-limit), optimizing slow database queries, and utilizing server monitoring tools." }
            ]
        },
        resumeTips: {
            keywords: ["SQL", "Node.js", "Express", "Django", "FastAPI", "PostgreSQL", "MongoDB", "Redis", "Docker", "AWS", "Kafka"],
            actionVerbs: ["Optimized", "Architected", "Engineered", "Designed", "Implemented", "Migrated"],
            atsGuidance: "Emphasize security, database schema design, and server optimization metrics on your descriptions."
        }
    },
    "aiml-engineer": {
        title: "AI/ML Engineer",
        overview: "Design, build, and deploy machine learning models and artificial intelligence architectures to solve real-world analytical problems.",
        growth: "+40% (Extreme growth and high salaries)",
        beginnerSalary: 85000,
        midSalary: 135000,
        seniorSalary: 195000,
        responsibilities: [
            "Develop, test, and tune machine learning and deep learning models.",
            "Build robust data extraction and transformation (ETL) processing pipelines.",
            "Deploy models to production servers and set up API gateways.",
            "Conduct feature engineering, hyperparameter tuning, and data validation."
        ],
        phases: [
            {
                name: "Phase 1: Mathematical Foundations & Python Stack",
                skills: [
                    { id: "ai-math", name: "Linear Algebra & Statistics", desc: "Master probability, vectors, matrices, calculus, derivatives, hypothesis testing, and regression analysis.", resources: [{ name: "Khan Academy Linear Algebra", url: "https://www.khanacademy.org/math/linear-algebra" }] },
                    { id: "ai-py", name: "Python Data Science Stack", desc: "Master NumPy for numerical arrays, Pandas for dataframes, and Matplotlib/Seaborn for data visualizations.", resources: [{ name: "Pandas User Guide", url: "https://pandas.pydata.org/docs/user_guide/index.html" }] },
                    { id: "ai-sql", name: "SQL for Data Extraction", desc: "Write relational queries to extract, filter, join, and aggregate datasets.", resources: [{ name: "Kaggle SQL Courses", url: "https://www.kaggle.com/learn/intro-to-sql" }] }
                ]
            },
            {
                name: "Phase 2: Machine Learning Models & Frameworks",
                skills: [
                    { id: "ai-ml", name: "Supervised & Unsupervised Learning", desc: "Implement decision trees, SVM, random forests, clustering algorithms, and gradient boosting using Scikit-Learn.", resources: [{ name: "Scikit-Learn Tutorial", url: "https://scikit-learn.org/stable/tutorial/" }] },
                    { id: "ai-prep", name: "Data Preprocessing & Feature Prep", desc: "Handle missing values, encode categoricals, scale features, perform PCA dimension reduction, and balance datasets.", resources: [{ name: "Feature Engineering Guide", url: "https://www.featureengineering.com/" }] },
                    { id: "ai-deep", name: "Deep Learning Fundamentals", desc: "Learn neural networks (CNNs, RNNs, Transformers) using TensorFlow/Keras or PyTorch.", resources: [{ name: "PyTorch Basics", url: "https://pytorch.org/tutorials/beginner/basics/intro.html" }] }
                ]
            },
            {
                name: "Phase 3: NLP/CV & Production MLOps",
                skills: [
                    { id: "ai-specialty", name: "NLP or Computer Vision", desc: "Master specialized models: image classification, object detection (YOLO), text embeddings, or LLM fine-tuning.", resources: [{ name: "Hugging Face Course", url: "https://huggingface.co/learn" }] },
                    { id: "ai-deploy", name: "Model Deployment & APIs", desc: "Build REST APIs for model inference using FastAPI/Flask, containerize with Docker, and deploy to AWS/GCP.", resources: [{ name: "FastAPI ML Deployment", url: "https://fastapi.tiangolo.com/deployment/" }] },
                    { id: "ai-mlops", name: "MLOps Lifecycle Management", desc: "Configure model tracking, parameter validation, drift monitoring, and pipeline automation with MLflow or DVC.", resources: [{ name: "MLOps Zoomcamp", url: "https://github.com/DataTalksClub/mlops-zoomcamp" }] }
                ]
            }
        ],
        projects: [
            { difficulty: "beginner", title: "Housing Price Predictor", desc: "Build a regression model to estimate housing costs based on tabular data features like rooms, age, and location.", tech: ["Python", "Scikit-Learn", "Pandas"] },
            { difficulty: "intermediate", title: "Image Classifier (Cats vs Dogs)", desc: "Develop a convolutional neural network (CNN) classifier to categorise images with validation testing.", tech: ["PyTorch", "TensorFlow", "OpenCV"] },
            { difficulty: "advanced", title: "Semantic Search Engine (RAG)", desc: "Build a retrieval-augmented generation search system querying text datasets using vector database embeddings.", tech: ["Hugging Face", "ChromaDB", "FastAPI", "Docker"] }
        ],
        certs: [
            { title: "AWS Certified Machine Learning - Specialty", issuer: "Amazon Web Services", icon: "fa-brands fa-aws" },
            { title: "Google Cloud Professional ML Engineer", issuer: "Google Cloud", icon: "fa-brands fa-google" }
        ],
        interviewPrep: {
            technical: [
                { q: "What is the difference between Overfitting and Underfitting? How do you prevent overfitting?", a: "Overfitting is when a model learns the training data too well, including its noise, failing to generalize to new data (high variance, low bias). Underfitting is when the model is too simple to learn the patterns (low variance, high bias). Overfitting is prevented by gathering more data, simplifying model parameters, regularization (L1/L2), dropout, or early stopping." },
                { q: "Explain the bias-variance tradeoff.", a: "Bias is the error from simplistic assumptions in the model. Variance is the error from sensitivity to training data fluctuations. Minimizing one often increases the other; the goal is to find a sweet spot that minimizes total prediction error." }
            ],
            hr: [
                { q: "How do you explain a complex ML model's predictions to a non-technical business stakeholder?", a: "Focus on business KPIs and outcomes rather than mathematical formulas. Use explainability frameworks (SHAP/LIME) to show which factors had the highest impact on the decision, using simple visual charts." }
            ]
        },
        resumeTips: {
            keywords: ["Machine Learning", "Deep Learning", "Python", "PyTorch", "TensorFlow", "Pandas", "Scikit-Learn", "FastAPI", "SQL", "MLOps", "NLP"],
            actionVerbs: ["Trained", "Deployed", "Developed", "Optimized", "Engineered", "Analyzed"],
            atsGuidance: "List specific libraries used (e.g. PyTorch, Pandas) and highlight model performance improvements (accuracy, latency, cost savings)."
        }
    },
    "data-analyst": {
        title: "Data Analyst",
        overview: "Gather, clean, and study data to help businesses make data-driven decisions and identify market opportunities.",
        growth: "+20% (Consistent high demand across all industries)",
        beginnerSalary: 62000,
        midSalary: 88000,
        seniorSalary: 125000,
        responsibilities: [
            "Write structured SQL queries to compile data from databases.",
            "Clean datasets using Excel or Python, removing duplicate or anomalous data.",
            "Create interactive business dashboards to display key performance indicators.",
            "Deliver presentation reviews explaining insights to executive leaders."
        ],
        phases: [
            {
                name: "Phase 1: Basic Spreadsheet & Database Skills",
                skills: [
                    { id: "da-excel", name: "Advanced MS Excel", desc: "Master pivot tables, lookup formulas (VLOOKUP, XLOOKUP), and financial/statistical data equations.", resources: [{ name: "Excel for Data Analysis", url: "https://www.chandoo.org/" }] },
                    { id: "da-sql", name: "Relational Query Basics", desc: "Write database queries using SELECT, WHERE, GROUP BY, JOINs, and subqueries.", resources: [{ name: "SQLBolt Interactive Course", url: "https://sqlbolt.com/" }] },
                    { id: "da-stats", name: "Business Math & Stats", desc: "Understand mean, median, mode, standard deviation, variances, and basic probability concepts.", resources: [{ name: "OpenIntro Statistics", url: "https://www.openintro.org/book/os/" }] }
                ]
            },
            {
                name: "Phase 2: Data Visualisation & BI Tools",
                skills: [
                    { id: "da-tableau", name: "BI Tools (Tableau / PowerBI)", desc: "Build interactive dashboards, establish data connections, and configure custom dashboard layout filters.", resources: [{ name: "Tableau Training Videos", url: "https://www.tableau.com/learn/training" }] },
                    { id: "da-pypandas", name: "Python Pandas Stack", desc: "Write Python scripts using Pandas to clean data, replace missing keys, and combine CSV files.", resources: [{ name: "Kaggle Python Course", url: "https://www.kaggle.com/learn/python" }] },
                    { id: "da-visuals", name: "Data Design Principles", desc: "Select best-suited charts (bar, scatter, line) and typography patterns to convey information clearly.", resources: [{ name: "Data Visualization Catalogue", url: "https://datavizcatalogue.com/" }] }
                ]
            },
            {
                name: "Phase 3: Business Analytics & Reporting",
                skills: [
                    { id: "da-kpis", name: "Business KPI Measurement", desc: "Understand standard business metrics like CAC, LTV, ROI, conversion rates, and retention models.", resources: [{ name: "KPI Library", url: "https://www.kpilibrary.com/" }] },
                    { id: "da-abtest", name: "A/B Testing & Analysis", desc: "Design product testing splits, measure significance values, and build reporting recommendations.", resources: [{ name: "A/B Testing Guide", url: "https://www.optimizely.com/optimization-glossary/ab-testing/" }] },
                    { id: "da-present", name: "Stakeholder Presentation", desc: "Translate raw metrics into actionable business stories, preparing pitch decks and summaries.", resources: [{ name: "Data Storytelling Tips", url: "https://www.storytellingwithdata.com/" }] }
                ]
            }
        ],
        projects: [
            { difficulty: "beginner", title: "Sales Analysis Worksheet", desc: "Organize raw retail transaction logs in Excel using VLOOKUP, pivot charts, and conditional formatting rules.", tech: ["MS Excel", "CSV"] },
            { difficulty: "intermediate", title: "HR Attrition Dashboard", desc: "Design a Tableau dashboard detailing employee turnover rates, department performance levels, and average tenure values.", tech: ["Tableau", "SQL", "CSV"] },
            { difficulty: "advanced", title: "Customer Segment Cohort Analysis", desc: "Use Python to calculate user acquisition cohorts, calculating LTV trends, and predicting monthly retention shifts.", tech: ["Python", "Pandas", "SQL", "Matplotlib"] }
        ],
        certs: [
            { title: "Google Data Analytics Professional Certificate", issuer: "Google (Coursera)", icon: "fa-solid fa-graduation-cap" },
            { title: "Microsoft Certified: Power BI Data Analyst Associate", issuer: "Microsoft", icon: "fa-solid fa-graduation-cap" }
        ],
        interviewPrep: {
            technical: [
                { q: "What is the difference between WHERE and HAVING in SQL?", a: "WHERE filters rows before any groupings are made (GROUP BY). HAVING filters aggregated values after groupings have been calculated." },
                { q: "Explain left join vs right join.", a: "A LEFT JOIN returns all records from the left table and matching records from the right table. A RIGHT JOIN returns all records from the right table and matching records from the left table. If no match is found, NULL is returned." }
            ],
            hr: [
                { q: "How do you handle a situation where a stakeholder disagrees with your data insights?", a: "Walk them through the methodology step-by-step, showing variables, data source queries, and statistical margin of errors. Avoid being defensive; instead, offer to re-audit if they provide extra user data points." }
            ]
        },
        resumeTips: {
            keywords: ["SQL", "Excel", "Tableau", "PowerBI", "Python", "Pandas", "Data Cleaning", "KPIs", "A/B Testing", "Visualizations"],
            actionVerbs: ["Analyzed", "Visualized", "Cleaned", "Discovered", "Reported", "Optimized"],
            atsGuidance: "Always mention specific business outcomes, e.g., 'Designed Tableau dashboard identifying $50k in shipping cost redundancies'."
        }
    }
};

// Generate procedural content for the remaining 11 careers to keep the dataset complete and lightweight.
const EXTENDED_ROLES_META = [
    { id: "data-scientist", title: "Data Scientist", category: "Data Science", bgSkills: ["Stats Models", "Pandas Dataframes", "SQL Aggregate Queries", "Supervised ML Models", "A/B Test Diagnostics", "TensorFlow Foundations", "Big Data (Spark)", "Model Monitoring Lifecycle", "Advanced Feature Engineering"] },
    { id: "cloud-engineer", title: "Cloud Engineer", category: "Infrastructure", bgSkills: ["Linux Admin Basics", "Networking (VPC, Subnets)", "Bash Scripting Basics", "AWS Cloud Deployments", "Terraform IaC Structures", "Docker Containers", "Kubernetes Management", "Prometheus & Logs Setup", "DevOps Pipeline Pipelines"] },
    { id: "cybersecurity-engineer", title: "Cybersecurity Engineer", category: "Security", bgSkills: ["Network Security Fundamentals", "Linux Shell Commands", "Cryptography Key Management", "Vulnerability Scanning tools", "Incident Response Protocols", "Firewalls & VPN Setup", "Security Auditing Rules", "Cloud Security Configuration", "SIEM Tools & Log Analysis"] },
    { id: "qa-engineer", title: "QA Engineer", category: "Testing", bgSkills: ["Agile QA Methodologies", "Bug Reporting workflows", "Manual Test Specifications", "Selenium WebDrivers Setup", "Python/Java for QA", "Postman API Automation", "Jenkins CI Integration", "JMeter Performance Metrics", "Appium Mobile testing"] },
    { id: "uiux-designer", title: "UI/UX Designer", category: "Design", bgSkills: ["Visual Design Basics", "Figma Prototyping Tools", "User Persona Research", "Wireframing workflows", "Information Architecture", "Usability Testing protocols", "Design System tokens", "UI Micro-interactions", "Developer Handoff exports"] },
    { id: "mechanical-design", title: "Mechanical Design Engineer", category: "Mechanical Engineering", bgSkills: ["Engineering Drafting rules", "Materials Selection science", "GD&T Dimension standards", "SolidWorks 3D Modeling", "Creo CAD modeling tools", "FEA Stress analysis", "Mechanism Design planning", "Thermal Simulation setups", "DFM (Design for Mfg) rules"] },
    { id: "cad-design", title: "CAD Design Engineer", category: "Drafting", bgSkills: ["AutoCAD 2D Coordinates", "Isometric view drafting", "Scale Annotation setup", "3D Solid modeling features", "Parametric design constraints", "Assembly & Explosion views", "BIM Revit modeling", "Render engine settings", "CAD workflow macros"] },
    { id: "electrical-engineer", title: "Electrical Engineer", category: "Electrical Engineering", bgSkills: ["AC/DC circuit math", "Electrical components layout", "Lab Oscilloscope setup", "Analog/Digital circuits", "PCB Design (Altium/KiCad)", "Microcontroller firmware", "Power Electronics grids", "Control Loop configurations", "Electrical safety standards"] },
    { id: "civil-engineer", title: "Civil Engineer", category: "Civil Engineering", bgSkills: ["Land Surveying equipment", "Strength of Materials calc", "Fluid Mechanics rules", "Reinforced Concrete design", "Steel frame engineering", "Civil 3D topography tools", "Construction Estimations", "Environmental hydrology", "Contract specs coordination"] },
    { id: "product-manager", title: "Product Manager", category: "Management", bgSkills: ["Market Research audits", "Customer Interviewing", "Feature prioritisation rules", "PRD document composition", "Agile scrum user stories", "Product analytics tracking", "Roadmap planning layouts", "GTM strategy structures", "PLG (Growth Loop) metrics"] },
    { id: "digital-marketing", title: "Digital Marketing Specialist", category: "Marketing", bgSkills: ["SEO Keyword indexing", "On-page layout settings", "Social Media campaigns", "Google Search Ads setup", "Meta Ads pixel tracking", "Email campaign setups", "GA4 analytics reporting", "CRO conversion testing", "Marketing automation tools"] }
];

// Procedurally load remaining 11 roles into ROADMAPS_DATA
EXTENDED_ROLES_META.forEach(meta => {
    ROADMAPS_DATA[meta.id] = {
        title: meta.title,
        overview: `Professional roadmap to guide you in launching a successful career as a ${meta.title}, focusing on modern skills, projects, and certifications.`,
        growth: "+15% (Healthy growth)",
        beginnerSalary: 55000 + Math.floor(Math.random() * 15000),
        midSalary: 85000 + Math.floor(Math.random() * 20000),
        seniorSalary: 125000 + Math.floor(Math.random() * 30000),
        responsibilities: [
            `Maintain code, designs, or frameworks relevant to the ${meta.title} role.`,
            "Collaborate with teammates, developers, and project leads to fulfill sprints.",
            "Document work logs, schematics, test cases, or analysis guidelines.",
            "Engage in continuous skill building and learning updates."
        ],
        phases: [
            {
                name: "Phase 1: Junior Fundamentals",
                skills: [
                    { id: `${meta.id}-sk1`, name: meta.bgSkills[0], desc: `Master the foundational aspects of ${meta.bgSkills[0]} required for junior engineers.`, resources: [{ name: `${meta.bgSkills[0]} Course`, url: "#" }] },
                    { id: `${meta.id}-sk2`, name: meta.bgSkills[1], desc: `Develop hands-on experience in configuring ${meta.bgSkills[1]}.`, resources: [{ name: `${meta.bgSkills[1]} Tutorial`, url: "#" }] },
                    { id: `${meta.id}-sk3`, name: meta.bgSkills[2], desc: `Practice version management, backups, and documentation patterns for ${meta.bgSkills[2]}.`, resources: [{ name: `${meta.bgSkills[2]} Reference`, url: "#" }] }
                ]
            },
            {
                name: "Phase 2: Mid-Level Mastery",
                skills: [
                    { id: `${meta.id}-sk4`, name: meta.bgSkills[3], desc: `Build proficiency in structuring ${meta.bgSkills[3]} configurations.`, resources: [{ name: `${meta.bgSkills[3]} Deep Dive`, url: "#" }] },
                    { id: `${meta.id}-sk5`, name: meta.bgSkills[4], desc: `Write integration protocols, scripts, or designs using ${meta.bgSkills[4]}.`, resources: [{ name: `${meta.bgSkills[4]} Handbook`, url: "#" }] },
                    { id: `${meta.id}-sk6`, name: meta.bgSkills[5], desc: `Coordinate testing, security guidelines, or validations for ${meta.bgSkills[5]}.`, resources: [{ name: `${meta.bgSkills[5]} Guide`, url: "#" }] }
                ]
            },
            {
                name: "Phase 3: Senior & Advanced Practice",
                skills: [
                    { id: `${meta.id}-sk7`, name: meta.bgSkills[6], desc: `Manage complex architecture pipelines and system optimizations utilizing ${meta.bgSkills[6]}.`, resources: [{ name: `${meta.bgSkills[6]} Architecture`, url: "#" }] },
                    { id: `${meta.id}-sk8`, name: meta.bgSkills[7], desc: `Implement advanced deployments, container logic, or custom standards using ${meta.bgSkills[7]}.`, resources: [{ name: `${meta.bgSkills[7]} Masterclass`, url: "#" }] },
                    { id: `${meta.id}-sk9`, name: meta.bgSkills[8], desc: `Lead teams in configuring audits, compliance, and custom routines with ${meta.bgSkills[8]}.`, resources: [{ name: `${meta.bgSkills[8]} Standards`, url: "#" }] }
                ]
            }
        ],
        projects: [
            { difficulty: "beginner", title: `Basic ${meta.title} Portfolio Item`, desc: `A introductory project demonstrating practical usage of foundational skills in ${meta.bgSkills[0]}.`, tech: [meta.bgSkills[0], "Documentation"] },
            { difficulty: "intermediate", title: `Custom Integrated ${meta.title} Solution`, desc: `Mid-level system integration incorporating databases, design principles, or automation processes.`, tech: [meta.bgSkills[3], meta.bgSkills[4]] },
            { difficulty: "advanced", title: `Enterprise-Scale ${meta.title} System`, desc: `Production-grade architecture featuring advanced optimization, security, and scalability metrics.`, tech: [meta.bgSkills[6], meta.bgSkills[7], meta.bgSkills[8]] }
        ],
        certs: [
            { title: `Certified ${meta.title} Professional`, issuer: "Industry standards consortium", icon: "fa-solid fa-shield-halved" },
            { title: `Advanced Professional Certificate`, issuer: "Global Skill Registry", icon: "fa-solid fa-graduation-cap" }
        ],
        interviewPrep: {
            technical: [
                { q: `What are the primary technical considerations when implementing ${meta.bgSkills[3]}?`, a: `Engineers must evaluate security parameters, processing constraints, integration overheads, and maintain scalability protocols.` },
                { q: `How do you troubleshoot failures in ${meta.bgSkills[6]} execution?`, a: `Audit the logs sequentially, isolate variables, run unit scripts, and verify version compatibilities.` }
            ],
            hr: [
                { q: "Describe a complex engineering challenge you solved and how you documented it.", a: "Outline the issue concisely, show the specific metrics tracked, explain your structured fix, and details about the wiki log/README you wrote." }
            ]
        },
        resumeTips: {
            keywords: [meta.bgSkills[0], meta.bgSkills[3], meta.bgSkills[6], "Collaboration", "Git", "Scalability"],
            actionVerbs: ["Created", "Implemented", "Managed", "Designed", "Audited", "Led"],
            atsGuidance: `Incorporate key terms like ${meta.bgSkills[0]} and ${meta.bgSkills[3]} in your description headers. Formulate accomplishments with metrics.`
        }
    };
});

// UI Management State
let activeRoadmapTab = "path"; // 'path' | 'projects' | 'ai'
let selectedRoadmapRole = "software-engineer";
let expandedSkills = new Set();
let checkedSkillsState = JSON.parse(localStorage.getItem('roadmap_checked_skills') || '{}');
let completedProjectsState = JSON.parse(localStorage.getItem('roadmap_completed_projects') || '{}');
let unlockedBadgesState = JSON.parse(localStorage.getItem('roadmap_unlocked_badges') || '[]');

// Setup DOM listener
document.addEventListener('DOMContentLoaded', () => {
    initRoadmapModule();
});

function initRoadmapModule() {
    const roleSelect = document.getElementById('roadmap-role-select');
    if (!roleSelect) return; // Prevent run if roadmap panel is missing in context

    // Populate dropdown with all 17 roles
    roleSelect.innerHTML = '';
    Object.keys(ROADMAPS_DATA).forEach(roleId => {
        const option = document.createElement('option');
        option.value = roleId;
        option.textContent = ROADMAPS_DATA[roleId].title;
        roleSelect.appendChild(option);
    });

    // Populate active selection
    roleSelect.value = selectedRoadmapRole;

    // Setup listener
    roleSelect.addEventListener('change', (e) => {
        selectRoadmapRole(e.target.value);
    });

    // Bind event to quick roles buttons
    document.querySelectorAll('.quick-role-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const role = btn.getAttribute('data-role');
            selectRoadmapRole(role);
        });
    });

    // Bind search input to chatbot
    const chatInput = document.getElementById('roadmap-chat-input');
    if (chatInput) {
        chatInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') sendRoadmapChatMessage();
        });
    }

    // Render active role
    renderActiveRoadmap();
}

function selectRoadmapRole(roleId) {
    if (!ROADMAPS_DATA[roleId]) return;
    selectedRoadmapRole = roleId;

    // Sync dropdown
    const roleSelect = document.getElementById('roadmap-role-select');
    if (roleSelect) roleSelect.value = roleId;

    // Sync quick buttons
    document.querySelectorAll('.quick-role-btn').forEach(btn => {
        const role = btn.getAttribute('data-role');
        btn.classList.toggle('active', role === roleId);
    });

    // Reset expanded sub-skills
    expandedSkills.clear();

    // Render roadmap content
    renderActiveRoadmap();

    // Reset chatbot with a fresh welcome message for the selected career
    resetChatbotWelcome();
}

function renderActiveRoadmap() {
    const data = ROADMAPS_DATA[selectedRoadmapRole];
    if (!data) return;

    // Calculate Completion Percent
    const totalSkills = getSkillsListForRole(selectedRoadmapRole);
    const checkedSkillsList = checkedSkillsState[selectedRoadmapRole] || {};
    const checkedCount = Object.keys(checkedSkillsList).filter(id => checkedSkillsList[id]).length;
    const completionPct = totalSkills.length > 0 ? Math.round((checkedCount / totalSkills.length) * 100) : 0;

    // Save and Sync achievements
    updateRoadmapBadges(completionPct);

    // Render Top Overview Info
    const ovTitle = document.getElementById('roadmap-ov-title');
    const ovDesc = document.getElementById('roadmap-ov-desc');
    const growthTag = document.getElementById('roadmap-ov-growth');
    const salaryEntryVal = document.getElementById('salary-entry-val');
    const salaryMidVal = document.getElementById('salary-mid-val');
    const salarySeniorVal = document.getElementById('salary-senior-val');
    
    // Progress UI
    const progressFill = document.getElementById('roadmap-progress-fill');
    const progressText = document.getElementById('roadmap-progress-text');
    const progressStatusLabel = document.getElementById('roadmap-progress-status-label');

    if (ovTitle) ovTitle.textContent = data.title;
    if (ovDesc) ovDesc.textContent = data.overview;
    if (growthTag) growthTag.innerHTML = `<i class="fa-solid fa-arrow-trend-up"></i> Growth: ${data.growth}`;
    
    if (salaryEntryVal) salaryEntryVal.textContent = `$${data.beginnerSalary.toLocaleString()}/yr`;
    if (salaryMidVal) salaryMidVal.textContent = `$${data.midSalary.toLocaleString()}/yr`;
    if (salarySeniorVal) salarySeniorVal.textContent = `$${data.seniorSalary.toLocaleString()}/yr`;

    // Render Salary Bar Widths relative to maximum possible salary ($250k)
    const maxScale = 250000;
    const entryFill = document.getElementById('salary-bar-entry-fill');
    const midFill = document.getElementById('salary-bar-mid-fill');
    const seniorFill = document.getElementById('salary-bar-senior-fill');

    if (entryFill) entryFill.style.width = `${Math.round((data.beginnerSalary / maxScale) * 100)}%`;
    if (midFill) midFill.style.width = `${Math.round((data.midSalary / maxScale) * 100)}%`;
    if (seniorFill) seniorFill.style.width = `${Math.round((data.seniorSalary / maxScale) * 100)}%`;

    // Update Progress
    if (progressFill) progressFill.style.width = `${completionPct}%`;
    if (progressText) progressText.textContent = `${completionPct}% Complete`;
    if (progressStatusLabel) {
        if (completionPct === 0) progressStatusLabel.textContent = "Not Started";
        else if (completionPct < 50) progressStatusLabel.textContent = "Learning Foundations";
        else if (completionPct < 90) progressStatusLabel.textContent = "Skillset Building";
        else progressStatusLabel.textContent = "Interview & Job Ready!";
    }

    // Render Badges Unlocked Showcase
    renderBadgesShowcase();

    // Render Responsibilities List
    const respContainer = document.getElementById('roadmap-responsibilities-list');
    if (respContainer) {
        respContainer.innerHTML = '';
        data.responsibilities.forEach(resp => {
            const li = document.createElement('li');
            li.style.fontSize = '0.8rem';
            li.style.color = 'var(--text-secondary)';
            li.style.marginBottom = '0.35rem';
            li.innerHTML = `<i class="fa-solid fa-circle-check" style="color:var(--accent-primary); margin-right:0.4rem; font-size:0.75rem;"></i> ${resp}`;
            respContainer.appendChild(li);
        });
    }

    // Render Resume Tip boxes
    const keywordContainer = document.getElementById('roadmap-resume-keywords');
    const verbContainer = document.getElementById('roadmap-resume-verbs');
    const atsText = document.getElementById('roadmap-resume-ats');

    if (keywordContainer) {
        keywordContainer.innerHTML = '';
        data.resumeTips.keywords.forEach(keyword => {
            const span = document.createElement('span');
            span.className = 'tag tag-strength';
            span.style.fontSize = '0.7rem';
            span.style.padding = '0.15rem 0.45rem';
            span.textContent = keyword;
            keywordContainer.appendChild(span);
        });
    }

    if (verbContainer) {
        verbContainer.innerHTML = '';
        data.resumeTips.actionVerbs.forEach(verb => {
            const span = document.createElement('span');
            span.className = 'tag';
            span.style.fontSize = '0.7rem';
            span.style.background = 'var(--bg-tertiary)';
            span.style.color = 'var(--text-secondary)';
            span.style.padding = '0.15rem 0.45rem';
            span.textContent = verb;
            verbContainer.appendChild(span);
        });
    }

    if (atsText) atsText.textContent = data.resumeTips.atsGuidance;

    // Render Learning Path Panels
    renderRoadmapPhases(data.phases);

    // Render Projects & Certifications Panel
    renderProjectsAndCertifications(data.projects, data.certs);
}

function getSkillsListForRole(roleId) {
    const data = ROADMAPS_DATA[roleId];
    if (!data) return [];
    let list = [];
    data.phases.forEach(phase => {
        phase.skills.forEach(skill => {
            list.push(skill);
        });
    });
    return list;
}

function renderRoadmapPhases(phases) {
    const container = document.getElementById('roadmap-phases-timeline');
    if (!container) return;

    container.innerHTML = '';
    phases.forEach((phase, phaseIdx) => {
        // Calculate phase metrics
        const totalPhaseSkills = phase.skills.length;
        const checkedSkills = checkedSkillsState[selectedRoadmapRole] || {};
        const completedCount = phase.skills.filter(sk => checkedSkills[sk.id]).length;
        const phasePct = totalPhaseSkills > 0 ? Math.round((completedCount / totalPhaseSkills) * 100) : 0;

        const phaseDiv = document.createElement('div');
        phaseDiv.className = `phase-container ${phasePct === 100 ? 'completed' : phasePct > 0 ? 'active' : ''}`;

        let skillsHtml = '';
        phase.skills.forEach(skill => {
            const isChecked = checkedSkills[skill.id] || false;
            const isExpanded = expandedSkills.has(skill.id);

            let resourcesHtml = '';
            if (isExpanded) {
                let resourcesList = '';
                skill.resources.forEach(res => {
                    resourcesList += `
                        <a href="${res.url}" target="_blank" class="resource-link-item">
                            <i class="fa-solid fa-circle-play"></i> ${res.name} <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.6rem;"></i>
                        </a>
                    `;
                });
                resourcesHtml = `
                    <div class="skill-resources-dropdown">
                        <span style="font-size: 0.7rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Learning Resources:</span>
                        <div style="display: flex; flex-direction: column; gap: 0.35rem; margin-top: 0.25rem;">
                            ${resourcesList}
                        </div>
                    </div>
                `;
            }

            skillsHtml += `
                <div class="skill-row-card ${isChecked ? 'checked' : ''}" id="skill-card-${skill.id}">
                    <div class="skill-flex">
                        <label class="skill-checkbox-wrapper">
                            <input type="checkbox" class="skill-checkbox" ${isChecked ? 'checked' : ''} onchange="toggleSkillCheckbox('${skill.id}', this)">
                            <div class="skill-info-meta">
                                <span class="skill-name-label">${skill.name}</span>
                                <span class="skill-description">${skill.desc}</span>
                            </div>
                        </label>
                        <button class="skill-expand-btn" onclick="toggleSkillExpand('${skill.id}')" title="View Resources">
                            <i class="fa-solid ${isExpanded ? 'fa-chevron-up' : 'fa-chevron-down'}"></i>
                        </button>
                    </div>
                    ${resourcesHtml}
                </div>
            `;
        });

        phaseDiv.innerHTML = `
            <div class="phase-marker"></div>
            <div class="phase-header-block">
                <span class="phase-title-tag">${phase.name}</span>
                <span class="phase-percent-badge">${phasePct}% Done</span>
            </div>
            <div class="skills-list-group">
                ${skillsHtml}
            </div>
        `;

        container.appendChild(phaseDiv);
    });
}

function toggleSkillCheckbox(skillId, checkbox) {
    if (!checkedSkillsState[selectedRoadmapRole]) {
        checkedSkillsState[selectedRoadmapRole] = {};
    }
    checkedSkillsState[selectedRoadmapRole][skillId] = checkbox.checked;
    localStorage.setItem('roadmap_checked_skills', JSON.stringify(checkedSkillsState));

    // Re-render overview to update percentage bars & achievements
    renderActiveRoadmap();
}

function toggleSkillExpand(skillId) {
    if (expandedSkills.has(skillId)) {
        expandedSkills.delete(skillId);
    } else {
        expandedSkills.add(skillId);
    }
    
    // Re-render phases with layout preservation
    const data = ROADMAPS_DATA[selectedRoadmapRole];
    if (data) {
        renderRoadmapPhases(data.phases);
    }
}

function renderProjectsAndCertifications(projects, certs) {
    const projectsContainer = document.getElementById('roadmap-projects-list');
    const certsContainer = document.getElementById('roadmap-certs-list');

    if (projectsContainer) {
        projectsContainer.innerHTML = '';
        projects.forEach((proj, idx) => {
            const projectKey = `${selectedRoadmapRole}-proj-${idx}`;
            const isCompleted = completedProjectsState[projectKey] || false;

            const div = document.createElement('div');
            div.className = 'project-card-item';
            
            let techBadges = '';
            proj.tech.forEach(t => {
                techBadges += `<span class="project-tech-tag">${t}</span>`;
            });

            div.innerHTML = `
                <div style="display: flex; align-items: flex-start; justify-content: space-between;">
                    <span class="project-badge-difficulty ${proj.difficulty}">${proj.difficulty}</span>
                    <label style="display: flex; align-items: center; gap: 0.35rem; font-size: 0.75rem; font-weight: 600; cursor: pointer; color: var(--text-secondary);">
                        <input type="checkbox" style="accent-color: var(--success);" ${isCompleted ? 'checked' : ''} onchange="toggleProjectCompleted('${projectKey}', this)"> Done
                    </label>
                </div>
                <h4 class="project-title">${proj.title}</h4>
                <p class="project-desc">${proj.desc}</p>
                <div class="project-tech-tags">
                    ${techBadges}
                </div>
            `;
            projectsContainer.appendChild(div);
        });
    }

    if (certsContainer) {
        certsContainer.innerHTML = '';
        certs.forEach(cert => {
            const div = document.createElement('div');
            div.className = 'cert-card-item';
            div.innerHTML = `
                <div class="cert-card-icon"><i class="${cert.icon}"></i></div>
                <div class="cert-card-meta">
                    <span class="cert-card-title">${cert.title}</span>
                    <span class="cert-card-issuer">${cert.issuer}</span>
                </div>
            `;
            certsContainer.appendChild(div);
        });
    }
}

function toggleProjectCompleted(projectKey, checkbox) {
    completedProjectsState[projectKey] = checkbox.checked;
    localStorage.setItem('roadmap_completed_projects', JSON.stringify(completedProjectsState));

    // Recalculate metrics
    renderActiveRoadmap();
}

// Switching Roadmap Sub-Tabs (Path, Projects, AI Chat)
function switchRoadmapTab(tabName) {
    activeRoadmapTab = tabName;
    document.querySelectorAll('.roadmap-tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelectorAll('.roadmap-panel-view').forEach(panel => {
        panel.classList.remove('active');
    });

    const activeBtn = document.getElementById(`roadmap-tab-btn-${tabName}`);
    if (activeBtn) activeBtn.classList.add('active');

    const activePanel = document.getElementById(`roadmap-panel-${tabName}`);
    if (activePanel) activePanel.classList.add('active');
    
    if (tabName === 'ai') {
        const historyContainer = document.getElementById('roadmap-chat-history');
        if (historyContainer && historyContainer.children.length === 0) {
            resetChatbotWelcome();
        }
        scrollChatToBottom();
    }
}

// Achievements and Badge System
function updateRoadmapBadges(completionPct) {
    let unlocked = new Set(unlockedBadgesState);

    // 1. First Step Badge: checked at least 1 skill in any roadmap
    let hasAnyChecked = false;
    Object.keys(checkedSkillsState).forEach(r => {
        Object.keys(checkedSkillsState[r]).forEach(s => {
            if (checkedSkillsState[r][s]) hasAnyChecked = true;
        });
    });
    if (hasAnyChecked) unlocked.add("badge-first-step");

    // 2. Halway There Badge: total completion >= 50%
    if (completionPct >= 50) unlocked.add("badge-halfway");

    // 3. Phase 1 Master: Completed all skills in Phase 1 of current active roadmap
    const activeRoleData = ROADMAPS_DATA[selectedRoadmapRole];
    if (activeRoleData && activeRoleData.phases[0]) {
        const phase1Skills = activeRoleData.phases[0].skills;
        const activeRoleChecked = checkedSkillsState[selectedRoadmapRole] || {};
        const p1Completed = phase1Skills.every(sk => activeRoleChecked[sk.id]);
        if (p1Completed) unlocked.add("badge-p1-master");
    }

    // 4. Job Ready Badge: completion >= 90%
    if (completionPct >= 90) unlocked.add("badge-job-ready");

    // 5. Polymath Badge: Started roadmaps in 3 or more roles
    let startedCount = 0;
    Object.keys(checkedSkillsState).forEach(r => {
        const checkedCount = Object.keys(checkedSkillsState[r]).filter(s => checkedSkillsState[r][s]).length;
        if (checkedCount > 0) startedCount++;
    });
    if (startedCount >= 3) unlocked.add("badge-polymath");

    unlockedBadgesState = Array.from(unlocked);
    localStorage.setItem('roadmap_unlocked_badges', JSON.stringify(unlockedBadgesState));
}

function renderBadgesShowcase() {
    const list = [
        { id: "badge-first-step", name: "First Step", desc: "Started your career learning journey.", icon: "fa-solid fa-shoe-prints" },
        { id: "badge-p1-master", name: "Phase 1 Master", desc: "Completed junior fundamentals phase.", icon: "fa-solid fa-graduation-cap" },
        { id: "badge-halfway", name: "Halfway There", desc: "Achieved 50% completion on a roadmap.", icon: "fa-solid fa-star-half-stroke" },
        { id: "badge-job-ready", name: "Job Ready", desc: "Achieved 90% complete! Ready to interview.", icon: "fa-solid fa-circle-check" },
        { id: "badge-polymath", name: "Polymath", desc: "Started roadmaps in 3 or more different career paths.", icon: "fa-solid fa-cubes" }
    ];

    const container = document.getElementById('roadmap-badges-container');
    if (!container) return;

    container.innerHTML = '';
    list.forEach(badge => {
        const isUnlocked = unlockedBadgesState.includes(badge.id);
        const item = document.createElement('div');
        item.className = `badge-item ${isUnlocked ? 'unlocked' : 'locked'}`;
        item.setAttribute('data-tooltip', `${badge.name}: ${badge.desc}`);
        item.innerHTML = `<i class="${badge.icon}"></i>`;
        container.appendChild(item);
    });
}

// Chatbot Logic
function resetChatbotWelcome() {
    const historyContainer = document.getElementById('roadmap-chat-history');
    if (!historyContainer) return;

    const data = ROADMAPS_DATA[selectedRoadmapRole];
    historyContainer.innerHTML = `
        <div class="ai-chat-bubble bot">
            <p>Hello! I am your <strong>AI Career Advisor</strong>. I can help guide you toward securing your dream job as a <strong>${data.title}</strong>.</p>
            <p>Select a quick audit option below, or write your career questions to get personalized recommendations based on your progress.</p>
        </div>
    `;
    scrollChatToBottom();
}

function sendRoadmapChatMessage() {
    const input = document.getElementById('roadmap-chat-input');
    if (!input || !input.value.trim()) return;

    const userText = input.value.trim();
    input.value = '';

    // Append User message
    appendChatBubble('user', userText);

    // Show Typing Indicator
    showChatTypingIndicator();

    setTimeout(() => {
        hideChatTypingIndicator();
        processBotResponse(userText);
    }, 800);
}

function appendChatBubble(sender, textHtml) {
    const historyContainer = document.getElementById('roadmap-chat-history');
    if (!historyContainer) return;

    const bubble = document.createElement('div');
    bubble.className = `ai-chat-bubble ${sender}`;
    bubble.innerHTML = textHtml;
    historyContainer.appendChild(bubble);
    scrollChatToBottom();
}

function showChatTypingIndicator() {
    const historyContainer = document.getElementById('roadmap-chat-history');
    if (!historyContainer || document.getElementById('chat-typing-indicator')) return;

    const div = document.createElement('div');
    div.id = 'chat-typing-indicator';
    div.className = 'ai-chat-typing-indicator';
    div.innerHTML = `
        <span>AI Advisor is typing</span>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
    `;
    historyContainer.appendChild(div);
    scrollChatToBottom();
}

function hideChatTypingIndicator() {
    const indicator = document.getElementById('chat-typing-indicator');
    if (indicator) indicator.remove();
}

function scrollChatToBottom() {
    const historyContainer = document.getElementById('roadmap-chat-history');
    if (historyContainer) {
        historyContainer.scrollTop = historyContainer.scrollHeight;
    }
}

// Quick Chat Commands
function runAIAction(actionName) {
    // Show Typing Indicator
    showChatTypingIndicator();

    setTimeout(() => {
        hideChatTypingIndicator();

        const data = ROADMAPS_DATA[selectedRoadmapRole];
        const checkedSkills = checkedSkillsState[selectedRoadmapRole] || {};
        const totalSkills = getSkillsListForRole(selectedRoadmapRole);
        const completedSkills = totalSkills.filter(sk => checkedSkills[sk.id]);
        const remainingSkills = totalSkills.filter(sk => !checkedSkills[sk.id]);

        let responseHtml = "";

        if (actionName === 'skill-gap') {
            responseHtml = `
                <p><strong>📊 Skill Gap Analysis for ${data.title}</strong></p>
                <p>Comparing your checked milestones against targeted skills, here is your breakdown:</p>
                <ul>
                    <li>Completed Skills: <strong>${completedSkills.length}/${totalSkills.length}</strong></li>
                    <li>Missing/In-Progress Skills: <strong>${remainingSkills.length}/${totalSkills.length}</strong></li>
                </ul>
            `;
            if (remainingSkills.length === 0) {
                responseHtml += `<p style="color:var(--success); font-weight:700;"><i class="fa-solid fa-circle-check"></i> Congratulations! You have checked all skills in this roadmap! You have zero gaps.</p>`;
            } else {
                responseHtml += `<p>Here are the next 3 focus areas recommended for you to learn:</p><ol>`;
                remainingSkills.slice(0, 3).forEach(sk => {
                    responseHtml += `<li><strong>${sk.name}</strong>: ${sk.desc}</li>`;
                });
                responseHtml += `</ol><p>Use the resources dropdown in the <strong>Learning Path</strong> tab to start learning these skills.</p>`;
            }
        } 
        else if (actionName === 'readiness') {
            const skillWeight = totalSkills.length > 0 ? (completedSkills.length / totalSkills.length) * 60 : 0;
            
            // Check completed projects
            let totalProjects = data.projects.length;
            let completedProjsCount = 0;
            for (let i=0; i<totalProjects; i++) {
                if (completedProjectsState[`${selectedRoadmapRole}-proj-${i}`]) completedProjsCount++;
            }
            const projectWeight = totalProjects > 0 ? (completedProjsCount / totalProjects) * 30 : 0;
            const badgeWeight = unlockedBadgesState.length * 2; // Up to 10 points
            
            const readinessScore = Math.min(Math.round(skillWeight + projectWeight + badgeWeight), 100);

            let feedback = "";
            if (readinessScore < 30) {
                feedback = "Begin by checking off skills in <strong>Phase 1: Foundations</strong> and coding your first <strong>Beginner Project</strong>.";
            } else if (readinessScore < 70) {
                feedback = "Great progress! Strengthen your job readiness by completing the <strong>Intermediate Project</strong> and finishing all Phase 2 systems engineering checks.";
            } else {
                feedback = "Outstanding! You are highly prepared for technical assessments. Tailor your resume, review interview prep questions, and apply to jobs using the Tracker.";
            }

            responseHtml = `
                <p><strong>🎯 Interview Readiness Assessment</strong></p>
                <div style="background:var(--bg-primary); border:1px solid var(--border-color); padding:0.75rem; border-radius:var(--radius-sm); text-align:center; margin-bottom:0.5rem;">
                    <span style="font-size:1.5rem; font-weight:800; color:var(--accent-primary);">${readinessScore}% Readiness Score</span>
                </div>
                <ul>
                    <li>Skill completion score: <strong>${completedSkills.length}/${totalSkills.length} skills</strong></li>
                    <li>Hands-on projects completed: <strong>${completedProjsCount}/${totalProjects} projects</strong></li>
                    <li>Career achievements earned: <strong>${unlockedBadgesState.length} badges</strong></li>
                </ul>
                <p><strong>Next Steps:</strong> ${feedback}</p>
            `;
        } 
        else if (actionName === 'plan') {
            responseHtml = `
                <p><strong>📅 Customized Learning Plan (${data.title})</strong></p>
                <p>Based on your unchecked roadmap details, here is a week-by-week sprint calendar:</p>
            `;

            if (remainingSkills.length === 0) {
                responseHtml += `<p style="color:var(--success); font-weight:700;"><i class="fa-solid fa-circle-check"></i> Plan complete! All checklist boxes are verified. Focus now on mock interviews.</p>`;
            } else {
                responseHtml += `<div style="display:flex; flex-direction:column; gap:0.5rem; margin-top:0.25rem;">`;
                remainingSkills.slice(0, 4).forEach((sk, index) => {
                    responseHtml += `
                        <div style="border-left:3px solid var(--accent-primary); padding-left:0.5rem; font-size:0.8rem;">
                            <strong>Week ${index + 1}: Focus on "${sk.name}"</strong>
                            <br><span style="color:var(--text-secondary);">${sk.desc}</span>
                        </div>
                    `;
                });
                responseHtml += `</div>`;
            }
        } 
        else if (actionName === 'resume') {
            let kwList = "";
            data.resumeTips.keywords.forEach(kw => {
                kwList += `<span class="tag tag-strength" style="font-size:0.65rem; padding:0.1rem 0.35rem; margin:0.1rem;">${kw}</span>`;
            });
            responseHtml = `
                <p><strong>📝 ATS Resume Optimization Tips for ${data.title}</strong></p>
                <p>To pass automated candidate screens, optimize your template using this custom guidance:</p>
                <div style="margin-bottom:0.5rem; margin-top:0.25rem;">
                    <strong>Target Keywords:</strong>
                    <div style="display:flex; flex-wrap:wrap; gap:0.2rem; margin-top:0.2rem;">${kwList}</div>
                </div>
                <p><strong>Resume Bullet Tip:</strong> Use these verbs: <em>${data.resumeTips.actionVerbs.join(', ')}</em>.</p>
                <p><strong>ATS Formatting Rule:</strong> ${data.resumeTips.atsGuidance}</p>
            `;
        }

        appendChatBubble('bot', responseHtml);
    }, 800);
}

// Conversation Natural Language Parser
function processBotResponse(query) {
    const text = query.toLowerCase();
    const data = ROADMAPS_DATA[selectedRoadmapRole];
    let reply = "";

    // Keyword matching rules
    if (text.includes("salary") || text.includes("pay") || text.includes("earn") || text.includes("money")) {
        reply = `
            <p>Median salary expectations for a <strong>${data.title}</strong> are:</p>
            <ul>
                <li>Entry-Level: <strong>$${data.beginnerSalary.toLocaleString()}/yr</strong></li>
                <li>Mid-Level: <strong>$${data.midSalary.toLocaleString()}/yr</strong></li>
                <li>Senior-Level: <strong>$${data.seniorSalary.toLocaleString()}/yr</strong></li>
            </ul>
            <p>Annual growth forecast for this role is currently at <strong>${data.growth}</strong>.</p>
        `;
    } 
    else if (text.includes("project") || text.includes("portfolio")) {
        let projList = "";
        data.projects.forEach(p => {
            projList += `<li><strong>${p.title} (${p.difficulty})</strong>: ${p.desc} (Tech: <em>${p.tech.join(', ')}</em>)</li>`;
        });
        reply = `
            <p>Here are recommended portfolios and project ideas to build for a <strong>${data.title}</strong>:</p>
            <ul>${projList}</ul>
            <p>You can track completed projects inside the <strong>Projects & Certifications</strong> tab.</p>
        `;
    } 
    else if (text.includes("certif") || text.includes("certify") || text.includes("credential")) {
        let certList = "";
        data.certs.forEach(c => {
            certList += `<li><strong>${c.title}</strong> issued by <em>${c.issuer}</em></li>`;
        });
        reply = `
            <p>Top industry-recognized certifications for a <strong>${data.title}</strong> path include:</p>
            <ul>${certList}</ul>
        `;
    } 
    else if (text.includes("interview") || text.includes("question") || text.includes("prep")) {
        let prepItems = "";
        data.interviewPrep.technical.forEach((t, i) => {
            prepItems += `
                <div style="margin-bottom:0.5rem; border-bottom:1px solid var(--border-color); padding-bottom:0.5rem;">
                    <strong>Q${i+1}: ${t.q}</strong>
                    <br><span style="color:var(--text-secondary); font-size:0.8rem;">Ans: ${t.a}</span>
                </div>
            `;
        });
        reply = `
            <p>Here are representative technical interview questions for a <strong>${data.title}</strong>:</p>
            <div>${prepItems}</div>
            <p>To practice real-time interviews, go to the <strong>AI Mock Interviews</strong> tab in the sidebar!</p>
        `;
    } 
    else if (text.includes("skill") || text.includes("learn") || text.includes("study") || text.includes("path")) {
        const total = getSkillsListForRole(selectedRoadmapRole);
        reply = `
            <p>Your target roadmap for <strong>${data.title}</strong> consists of <strong>3 main learning phases</strong> containing <strong>${total.length} core competencies</strong>.</p>
            <p>I recommend opening the <strong>Learning Path</strong> tab to check off your milestones and see direct tutorials for each topic.</p>
        `;
    } 
    else if (text.includes("gap") || text.includes("missing")) {
        // Trigger skill-gap action
        runAIAction('skill-gap');
        return;
    } 
    else if (text.includes("ready") || text.includes("prepare")) {
        // Trigger interview readiness
        runAIAction('readiness');
        return;
    }
    else if (text.includes("resume") || text.includes("ats")) {
        // Trigger resume tips
        runAIAction('resume');
        return;
    } 
    else if (text.includes("plan") || text.includes("schedule") || text.includes("week")) {
        // Trigger plan generator
        runAIAction('plan');
        return;
    }
    else {
        reply = `
            <p>Interesting question! As an AI Advisor focusing on <strong>${data.title}</strong>, my advice is to ensure you balance theoretical CS principles with hands-on coding. Build complete projects, check off your skill list weekly, and run the <strong>Skill-Gap Analysis</strong> routinely to refine your path.</p>
            <p>Is there a specific skill, salary detail, project, or interview topic you want to ask about?</p>
        `;
    }

    appendChatBubble('bot', reply);
}
