const questionsDb = [
  // =======================================================================
  // SOFTWARE ENGINEER -> STUDENT -> TECHNICAL (50+ CURATED QUESTIONS)
  // =======================================================================

  // --- Fundamentals ---
  {
    id: 101, role: "software-engineer", level: "student", category: "technical",
    question: "Tell me about yourself and the programming languages you are most comfortable with.",
    idealKeywords: ["student", "passion", "languages", "projects", "learning"],
    idealAnswer: "I am a computer science student with a passion for building software. I am most comfortable with languages like Python and Java, which I have used in my academic projects and personal coding challenges."
  },
  {
    id: 102, role: "software-engineer", level: "student", category: "technical",
    question: "What is the difference between a compiler and an interpreter?",
    idealKeywords: ["compiler", "interpreter", "entire", "line by line", "machine code", "execution"],
    idealAnswer: "A compiler translates the entire source code into machine code before execution, making it faster but requiring a compilation step (like C++). An interpreter translates and executes the code line by line, which makes debugging easier but execution slower (like Python)."
  },
  {
    id: 103, role: "software-engineer", level: "student", category: "technical",
    question: "Explain the difference between static and dynamic typing.",
    idealKeywords: ["static", "dynamic", "compile time", "run time", "types"],
    idealAnswer: "In static typing, variable types are known and checked at compile time (e.g., Java, C++). In dynamic typing, variable types are determined and checked at runtime (e.g., Python, JavaScript)."
  },
  {
    id: 104, role: "software-engineer", level: "student", category: "technical",
    question: "What is recursion? Provide a common use case.",
    idealKeywords: ["function calls itself", "base case", "factorial", "fibonacci", "tree traversal"],
    idealAnswer: "Recursion is when a function calls itself to solve a smaller instance of the same problem. It must have a base case to prevent infinite loops. Common use cases include calculating factorials or traversing tree structures."
  },
  {
    id: 105, role: "software-engineer", level: "student", category: "technical",
    question: "What is a memory leak, and how can it be prevented?",
    idealKeywords: ["memory leak", "unreferenced", "garbage collection", "freeing memory", "allocation"],
    idealAnswer: "A memory leak occurs when a program allocates memory but fails to release it when it's no longer needed, leading to reduced performance or crashes. It's prevented by manually freeing memory (in C/C++) or relying on garbage collection (Java/Python) and removing unneeded object references."
  },
  {
    id: 106, role: "software-engineer", level: "student", category: "technical",
    question: "Explain Pass by Value vs. Pass by Reference.",
    idealKeywords: ["pass by value", "pass by reference", "copy", "memory address", "modify"],
    idealAnswer: "Pass by value passes a copy of the variable's value to the function, so modifications don't affect the original. Pass by reference passes the memory address, meaning modifications inside the function will affect the original variable."
  },
  {
    id: 107, role: "software-engineer", level: "student", category: "technical",
    question: "What are the main differences between a process and a thread?",
    idealKeywords: ["process", "thread", "memory space", "lightweight", "execution context"],
    idealAnswer: "A process is an independent program in execution with its own memory space. A thread is a lightweight execution unit within a process that shares the same memory and resources as other threads in that process."
  },
  {
    id: 108, role: "software-engineer", level: "student", category: "technical",
    question: "What is a deadlock in multithreading?",
    idealKeywords: ["deadlock", "threads", "waiting", "resources", "blocked"],
    idealAnswer: "A deadlock is a situation where two or more threads are blocked forever, each waiting for a resource that the other thread holds, resulting in a standstill."
  },
  {
    id: 109, role: "software-engineer", level: "student", category: "technical",
    question: "What is the purpose of Version Control Systems like Git?",
    idealKeywords: ["git", "version control", "history", "collaboration", "branching", "revert"],
    idealAnswer: "Version Control Systems track changes to source code over time. They allow multiple developers to collaborate, branch off for new features, merge changes, and revert to previous states if mistakes happen."
  },
  {
    id: 110, role: "software-engineer", level: "student", category: "technical",
    question: "Explain the concept of time complexity and Big-O notation.",
    idealKeywords: ["time complexity", "big-o", "worst-case", "performance", "scaling", "algorithm"],
    idealAnswer: "Time complexity measures how the runtime of an algorithm grows as the input size grows. Big-O notation describes the worst-case scenario, helping engineers compare algorithms (like O(1), O(N), O(N^2))."
  },

  // --- OOP ---
  {
    id: 111, role: "software-engineer", level: "student", category: "technical",
    question: "What are the four main concepts of Object-Oriented Programming (OOP)?",
    idealKeywords: ["encapsulation", "inheritance", "polymorphism", "abstraction"],
    idealAnswer: "The four main concepts are Encapsulation (hiding data), Abstraction (hiding implementation details), Inheritance (inheriting properties from parent classes), and Polymorphism (methods behaving differently based on the object calling them)."
  },
  {
    id: 112, role: "software-engineer", level: "student", category: "technical",
    question: "Explain Encapsulation in OOP.",
    idealKeywords: ["encapsulation", "bundling", "data hiding", "private", "getters", "setters"],
    idealAnswer: "Encapsulation is bundling data (variables) and methods that operate on the data into a single unit, like a class. It restricts direct access to some components using access modifiers (private/protected) and exposes public getters and setters."
  },
  {
    id: 113, role: "software-engineer", level: "student", category: "technical",
    question: "Explain Abstraction in OOP.",
    idealKeywords: ["abstraction", "hiding details", "interfaces", "abstract classes", "essential features"],
    idealAnswer: "Abstraction means showing only the essential features of an object to the outside world and hiding the complex implementation details. It is usually achieved using abstract classes or interfaces."
  },
  {
    id: 114, role: "software-engineer", level: "student", category: "technical",
    question: "How does Inheritance work in OOP?",
    idealKeywords: ["inheritance", "parent", "child", "reuse", "extends"],
    idealAnswer: "Inheritance allows a child class to acquire the properties and behaviors (methods and fields) of a parent class. It promotes code reusability and establishes an 'is-a' relationship."
  },
  {
    id: 115, role: "software-engineer", level: "student", category: "technical",
    question: "Explain Polymorphism with an example.",
    idealKeywords: ["polymorphism", "many forms", "overriding", "overloading", "same interface"],
    idealAnswer: "Polymorphism means 'many forms'. For example, an Animal class might have a makeSound() method. A Dog class overrides it to bark, while a Cat class overrides it to meow. Both share the same interface but behave differently."
  },
  {
    id: 116, role: "software-engineer", level: "student", category: "technical",
    question: "What is the difference between an abstract class and an interface?",
    idealKeywords: ["abstract class", "interface", "multiple inheritance", "implementation", "state"],
    idealAnswer: "An abstract class can have both implemented and abstract methods, and can hold state. An interface only defines method signatures (in many languages) and cannot hold state. A class can implement multiple interfaces but can only inherit from one abstract class."
  },
  {
    id: 117, role: "software-engineer", level: "student", category: "technical",
    question: "What is method overriding vs. method overloading?",
    idealKeywords: ["overriding", "overloading", "compile time", "run time", "parameters", "subclass"],
    idealAnswer: "Method overloading occurs when multiple methods in the same class have the same name but different parameters (compile-time polymorphism). Method overriding is when a subclass provides a specific implementation for a method already defined in its parent class (runtime polymorphism)."
  },
  {
    id: 118, role: "software-engineer", level: "student", category: "technical",
    question: "What is a constructor in a class?",
    idealKeywords: ["constructor", "initialize", "object creation", "instantiation"],
    idealAnswer: "A constructor is a special method used to initialize objects. It is called automatically when an instance of a class is created, setting up the initial state or values."
  },
  {
    id: 119, role: "software-engineer", level: "student", category: "technical",
    question: "Explain the difference between a class and an object.",
    idealKeywords: ["class", "object", "blueprint", "instance", "memory"],
    idealAnswer: "A class is a blueprint or template that defines the properties and behaviors. An object is a specific instance of a class that occupies memory and has actual values."
  },
  {
    id: 120, role: "software-engineer", level: "student", category: "technical",
    question: "What does 'Composition over Inheritance' mean?",
    idealKeywords: ["composition", "inheritance", "has-a", "is-a", "flexibility", "tight coupling"],
    idealAnswer: "It's a design principle suggesting that it's often better to compose objects from smaller, reusable parts ('has-a' relationship) rather than building deep inheritance hierarchies ('is-a' relationship), because inheritance creates tight coupling."
  },

  // --- Data Structures ---
  {
    id: 121, role: "software-engineer", level: "student", category: "technical",
    question: "What is an array, and what is its primary advantage?",
    idealKeywords: ["array", "contiguous memory", "index", "O(1)", "random access"],
    idealAnswer: "An array is a collection of elements stored in contiguous memory locations. Its primary advantage is O(1) random access time, meaning you can retrieve any element instantly using its index."
  },
  {
    id: 122, role: "software-engineer", level: "student", category: "technical",
    question: "Explain the difference between an Array and a Linked List.",
    idealKeywords: ["array", "linked list", "contiguous", "nodes", "pointers", "insertion", "dynamic"],
    idealAnswer: "Arrays use contiguous memory and allow O(1) access but have costly insertions/deletions. Linked Lists consist of nodes with pointers to the next node; they have dynamic sizes and fast insertions/deletions, but require O(N) traversal to access elements."
  },
  {
    id: 123, role: "software-engineer", level: "student", category: "technical",
    question: "What is a Stack? What are its operations?",
    idealKeywords: ["stack", "LIFO", "push", "pop", "peek"],
    idealAnswer: "A stack is a linear data structure that follows the Last-In-First-Out (LIFO) principle. Main operations are push (add to top), pop (remove from top), and peek (view top)."
  },
  {
    id: 124, role: "software-engineer", level: "student", category: "technical",
    question: "What is a Queue? What are its operations?",
    idealKeywords: ["queue", "FIFO", "enqueue", "dequeue", "front", "rear"],
    idealAnswer: "A queue is a linear data structure that follows the First-In-First-Out (FIFO) principle. Main operations are enqueue (add to rear) and dequeue (remove from front)."
  },
  {
    id: 125, role: "software-engineer", level: "student", category: "technical",
    question: "How does a Hash Map work?",
    idealKeywords: ["hash map", "key-value", "hash function", "collision", "O(1)", "buckets"],
    idealAnswer: "A hash map stores key-value pairs. It uses a hash function to compute an index from the key, and places the value in the corresponding bucket. This allows for near O(1) average time complexity for lookups, inserts, and deletes."
  },
  {
    id: 126, role: "software-engineer", level: "student", category: "technical",
    question: "What is a hash collision, and how can it be resolved?",
    idealKeywords: ["collision", "hash function", "chaining", "linked list", "open addressing", "probing"],
    idealAnswer: "A collision occurs when a hash function maps two different keys to the same index. It can be resolved using chaining (storing a linked list at the index) or open addressing (finding the next empty slot using probing)."
  },
  {
    id: 127, role: "software-engineer", level: "student", category: "technical",
    question: "What is a Binary Search Tree (BST)?",
    idealKeywords: ["binary search tree", "nodes", "left child", "right child", "greater", "less"],
    idealAnswer: "A BST is a tree where each node has at most two children. The left child's value is always less than the parent's value, and the right child's value is always greater. This allows for fast search, insertion, and deletion."
  },
  {
    id: 128, role: "software-engineer", level: "student", category: "technical",
    question: "Explain the difference between a Tree and a Graph.",
    idealKeywords: ["tree", "graph", "cycles", "hierarchy", "nodes", "edges", "root"],
    idealAnswer: "A tree is a hierarchical data structure with a single root node and no cycles (a connected, acyclic graph). A graph is a collection of nodes connected by edges, which can have cycles, multiple disconnected components, and no specific root."
  },
  {
    id: 129, role: "software-engineer", level: "student", category: "technical",
    question: "What is the time complexity of searching in a Hash Map versus an unsorted Array?",
    idealKeywords: ["hash map", "O(1)", "array", "O(N)", "linear search", "constant time"],
    idealAnswer: "Searching in a hash map has an average time complexity of O(1) due to direct key hashing. Searching in an unsorted array requires linear search, resulting in a time complexity of O(N)."
  },
  {
    id: 130, role: "software-engineer", level: "student", category: "technical",
    question: "When would you choose to use a Set instead of a List/Array?",
    idealKeywords: ["set", "unique", "duplicates", "membership testing", "O(1)"],
    idealAnswer: "I would use a Set when I need to ensure all elements are unique (no duplicates) and when I need fast membership testing (checking if an item exists), which is O(1) in a HashSet, compared to O(N) in a List."
  },

  // --- Databases ---
  {
    id: 131, role: "software-engineer", level: "student", category: "technical",
    question: "What is the difference between SQL and NoSQL databases?",
    idealKeywords: ["SQL", "NoSQL", "relational", "tables", "schema", "documents", "scaling"],
    idealAnswer: "SQL databases are relational, use tables with rigid schemas, and scale vertically. NoSQL databases are non-relational, store data as documents or key-value pairs, have flexible schemas, and are designed to scale horizontally."
  },
  {
    id: 132, role: "software-engineer", level: "student", category: "technical",
    question: "What is a Primary Key?",
    idealKeywords: ["primary key", "unique", "identifier", "null", "table", "record"],
    idealAnswer: "A Primary Key is a column or set of columns in a database table that uniquely identifies each record. It cannot contain NULL values, and there must be only one primary key per table."
  },
  {
    id: 133, role: "software-engineer", level: "student", category: "technical",
    question: "What is a Foreign Key?",
    idealKeywords: ["foreign key", "link", "tables", "referential integrity", "primary key"],
    idealAnswer: "A Foreign Key is a field in one table that uniquely identifies a row of another table. It is used to establish and enforce a link (relationship) between the data in two tables, ensuring referential integrity."
  },
  {
    id: 134, role: "software-engineer", level: "student", category: "technical",
    question: "Explain the different types of SQL JOINs.",
    idealKeywords: ["inner join", "left join", "right join", "full outer join", "match", "intersection"],
    idealAnswer: "INNER JOIN returns records that have matching values in both tables. LEFT JOIN returns all records from the left table and matched records from the right. RIGHT JOIN does the opposite. FULL OUTER JOIN returns all records when there is a match in either table."
  },
  {
    id: 135, role: "software-engineer", level: "student", category: "technical",
    question: "What is database normalization?",
    idealKeywords: ["normalization", "redundancy", "anomalies", "tables", "relationships", "organizing"],
    idealAnswer: "Normalization is the process of organizing data in a database to reduce redundancy and improve data integrity. It involves dividing larger tables into smaller ones and linking them using relationships."
  },
  {
    id: 136, role: "software-engineer", level: "student", category: "technical",
    question: "What does ACID stand for in databases?",
    idealKeywords: ["Atomicity", "Consistency", "Isolation", "Durability", "transactions"],
    idealAnswer: "ACID stands for Atomicity (all-or-nothing transactions), Consistency (data remains valid according to rules), Isolation (concurrent transactions don't interfere), and Durability (committed data is saved permanently)."
  },
  {
    id: 137, role: "software-engineer", level: "student", category: "technical",
    question: "What is an index in a database?",
    idealKeywords: ["index", "speed", "retrieval", "search", "read performance", "writes"],
    idealAnswer: "An index is a data structure created on database columns to speed up data retrieval operations (SELECT queries). However, it slows down write operations (INSERT/UPDATE) because the index must also be updated."
  },
  {
    id: 138, role: "software-engineer", level: "student", category: "technical",
    question: "What does CRUD stand for?",
    idealKeywords: ["Create", "Read", "Update", "Delete", "operations", "database"],
    idealAnswer: "CRUD represents the four basic operations of persistent storage: Create (inserting data), Read (querying data), Update (modifying data), and Delete (removing data)."
  },
  {
    id: 139, role: "software-engineer", level: "student", category: "technical",
    question: "What is an ORM (Object-Relational Mapping)?",
    idealKeywords: ["ORM", "objects", "database", "SQL", "mapping", "tables"],
    idealAnswer: "An ORM is a technique that lets you query and manipulate data from a database using an object-oriented paradigm. It abstracts away raw SQL queries by mapping database tables to classes and rows to objects."
  },
  {
    id: 140, role: "software-engineer", level: "student", category: "technical",
    question: "What is a database transaction?",
    idealKeywords: ["transaction", "unit of work", "commit", "rollback", "ACID", "operations"],
    idealAnswer: "A transaction is a single logical unit of work consisting of one or more database operations. It must either complete entirely (commit) or have no effect at all (rollback), maintaining ACID properties."
  },

  // --- Web Dev & Architecture ---
  {
    id: 141, role: "software-engineer", level: "student", category: "technical",
    question: "Explain the client-server model.",
    idealKeywords: ["client", "server", "request", "response", "network", "architecture"],
    idealAnswer: "The client-server model is a distributed architecture where the client (like a web browser) sends a request for resources or services, and the server processes the request and returns a response (like an HTML page or JSON data)."
  },
  {
    id: 142, role: "software-engineer", level: "student", category: "technical",
    question: "What is the difference between HTTP and HTTPS?",
    idealKeywords: ["HTTP", "HTTPS", "secure", "encryption", "SSL", "TLS"],
    idealAnswer: "HTTP transfers data in plain text, which is not secure. HTTPS uses SSL/TLS to encrypt the data transferred between the client and server, protecting it from eavesdropping and tampering."
  },
  {
    id: 143, role: "software-engineer", level: "student", category: "technical",
    question: "What is a REST API?",
    idealKeywords: ["REST", "API", "stateless", "HTTP methods", "GET", "POST", "JSON", "resources"],
    idealAnswer: "REST (Representational State Transfer) API is an architectural style for networked applications. It relies on stateless, client-server communication using standard HTTP methods like GET, POST, PUT, and DELETE to manage resources, usually responding with JSON."
  },
  {
    id: 144, role: "software-engineer", level: "student", category: "technical",
    question: "What is the difference between GET and POST requests?",
    idealKeywords: ["GET", "POST", "retrieve", "submit", "URL", "body", "idempotent"],
    idealAnswer: "GET is used to request data from a specified resource; parameters are appended to the URL. POST is used to submit data to be processed to a specified resource; data is included in the body of the request, making it more secure for sensitive data."
  },
  {
    id: 145, role: "software-engineer", level: "student", category: "technical",
    question: "What is JSON?",
    idealKeywords: ["JSON", "JavaScript Object Notation", "data format", "key-value", "lightweight"],
    idealAnswer: "JSON (JavaScript Object Notation) is a lightweight data-interchange format. It is easy for humans to read and write and easy for machines to parse and generate, using a simple text-based key-value structure."
  },
  {
    id: 146, role: "software-engineer", level: "student", category: "technical",
    question: "Explain the purpose of Cookies, LocalStorage, and SessionStorage.",
    idealKeywords: ["cookies", "localStorage", "sessionStorage", "server", "browser", "persistence"],
    idealAnswer: "Cookies store small data sent to the server with every HTTP request. LocalStorage stores data with no expiration date in the browser. SessionStorage stores data for one session only (data is lost when the browser tab is closed)."
  },
  {
    id: 147, role: "software-engineer", level: "student", category: "technical",
    question: "What is the DOM?",
    idealKeywords: ["DOM", "Document Object Model", "tree", "HTML", "JavaScript", "manipulation"],
    idealAnswer: "The DOM (Document Object Model) is a programming interface for web documents. It represents the page so that programs (like JavaScript) can change the document structure, style, and content. It represents the document as nodes and objects in a tree."
  },
  {
    id: 148, role: "software-engineer", level: "student", category: "technical",
    question: "What is responsive web design?",
    idealKeywords: ["responsive", "devices", "screen sizes", "media queries", "flexible layouts"],
    idealAnswer: "Responsive web design is an approach that ensures web pages render well on a variety of devices and window or screen sizes, typically using flexible grid layouts, fluid images, and CSS media queries."
  },
  {
    id: 149, role: "software-engineer", level: "student", category: "technical",
    question: "What does MVC stand for and what is it?",
    idealKeywords: ["Model", "View", "Controller", "architecture", "separation of concerns"],
    idealAnswer: "MVC stands for Model-View-Controller. It is a design pattern that separates an application into three main logical components: the Model (data logic), the View (user interface), and the Controller (business logic and routing)."
  },

  // --- Projects & General ---
  {
    id: 150, role: "software-engineer", level: "student", category: "technical",
    question: "Describe a software project you recently built. What was the most challenging technical problem you faced?",
    idealKeywords: ["project", "challenge", "problem solving", "debugging", "architecture", "solution"],
    idealAnswer: "I recently built a weather dashboard application. The most challenging part was handling asynchronous API calls and managing the state when the network failed. I solved it by implementing promises with robust try/catch blocks and a user-friendly error UI."
  },
  {
    id: 151, role: "software-engineer", level: "student", category: "technical",
    question: "How do you learn a new programming language or framework?",
    idealKeywords: ["documentation", "building projects", "tutorials", "hands-on", "practice"],
    idealAnswer: "I start by reading the official documentation and understanding the core concepts. Then, I follow a quick tutorial, but most importantly, I learn by doing—building a small project, encountering errors, and solving them using StackOverflow or the docs."
  },
  {
    id: 152, role: "software-engineer", level: "student", category: "technical",
    question: "What is the hardest bug you ever fixed, and what was your debugging process?",
    idealKeywords: ["bug", "debugging", "logs", "reproduce", "isolation", "print statements", "breakpoints"],
    idealAnswer: "I had a bug where data wasn't rendering randomly. My process was to first reliably reproduce the issue. I then used breakpoints and console logs to trace the data flow, isolating the problem to an unhandled race condition during data fetching."
  },

  // =======================================================================
  // EXISTING OTHER QUESTIONS (Kept for compatibility)
  // =======================================================================
  {
    id: 10,
    role: "software-engineer",
    level: "professional",
    category: "technical",
    question: "How would you design a scalable notification system that can send millions of push notifications daily?",
    idealKeywords: ["message queue", "Kafka", "RabbitMQ", "microservices", "horizontal scaling", "idempotent", "rate limiting"],
    idealAnswer: "I would use a microservices architecture. Client requests would go through an API Gateway with rate limiting. I'd use a message queue like Apache Kafka to decouple notification requests from delivery. Workers would consume tasks, check user preferences in a cache (Redis), and call third-party APNs/FCM providers. I'd ensure idempotency to prevent duplicate sends."
  },
  {
    id: 11,
    role: "software-engineer",
    level: "professional",
    category: "technical",
    question: "Explain the CAP theorem and how it guides architectural choices in distributed databases.",
    idealKeywords: ["Consistency", "Availability", "Partition tolerance", "CAP theorem", "distributed system", "network partition"],
    idealAnswer: "The CAP theorem states that a distributed system can guarantee at most two out of three: Consistency, Availability, and Partition Tolerance. Since network partitions (P) are inevitable in distributed systems, architects must choose between Consistency (CP) where write/read fails if nodes can't sync, or Availability (AP) where nodes return the local stale data."
  },
  {
    id: 17,
    role: "frontend-developer",
    level: "fresher",
    category: "technical",
    question: "Explain CSS Flexbox and Grid. When would you use one over the other?",
    idealKeywords: ["flexbox", "grid", "one-dimensional", "two-dimensional", "layout", "rows", "columns"],
    idealAnswer: "Flexbox is one-dimensional (handles layouts along a single axis - row or column), ideal for alignment and distribution of space in a bar or simple list. CSS Grid is two-dimensional (handles rows and columns simultaneously), perfect for complex page structures and layouts."
  },
  {
    id: 18,
    role: "frontend-developer",
    level: "fresher",
    category: "technical",
    question: "What is the Virtual DOM in React, and how does reconciliation work?",
    idealKeywords: ["virtual DOM", "reconciliation", "diffing algorithm", "rendering", "state change", "performance"],
    idealAnswer: "The Virtual DOM is a lightweight copy of the real DOM kept in memory. When a component's state changes, React updates the virtual DOM. It then performs 'reconciliation' using a diffing algorithm to compare the new virtual DOM with the previous one, and updates only the changed elements in the real DOM to optimize performance."
  },
  {
    id: 25,
    role: "product-manager",
    level: "student",
    category: "technical",
    question: "What is a Minimum Viable Product (MVP), and why is it important in product management?",
    idealKeywords: ["MVP", "validation", "feedback", "user research", "core features", "iterations"],
    idealAnswer: "An MVP is the simplest version of a product with just enough features to satisfy early adopters and gather feedback. It is crucial because it allows the team to validate assumptions and product-market fit quickly without wasting development costs."
  },
  {
    id: 35,
    role: "data-analyst",
    level: "fresher",
    category: "technical",
    question: "What is data cleaning, and why is it the most important step in data analysis?",
    idealKeywords: ["data cleaning", "missing values", "duplicates", "outliers", "data quality", "garbage in garbage out"],
    idealAnswer: "Data cleaning is the process of identifying and correcting corrupt, inaccurate, duplicate, or missing records from a dataset. It is vital because using low-quality, dirty data leads to incorrect conclusions (garbage in, garbage out)."
  }
];

// Export to window object for browser access
if (typeof window !== 'undefined') {
  window.questionsDb = questionsDb;
}
