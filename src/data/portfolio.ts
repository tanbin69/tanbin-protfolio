export type ProjectCategory =
  | "All Projects"
  | "Web Development"
  | "Software Development"
  | "JavaScript"
  | "C++ / DSA";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  technologies: string[];
  categories: Exclude<ProjectCategory, "All Projects">[];
  githubUrl: string;
  liveUrl?: string;
  featuredAward?: string;
  previewImage?: string;
  previewCodeTitle: string;
  previewCodeSnippet: string;
  fileCountLabel: string;
}

export interface SkillItem {
  name: string;
  iconKey: string;
  context: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export const PERSONAL_INFO = {
  fullName: "Tanbin Ahamed Bhuyan",
  initials: "TB",
  professionalTitle:
    "CSE Student | Aspiring Competitive Programmer | Web Application Developer",
  heroHeadline:
    "Aspiring Software Engineer | Competitive Programmer | Web Developer",
  typingRoles: [
    "Aspiring Competitive Programmer",
    "Web Application Developer",
    "CSE Student",
    "Problem Solver",
  ],
  shortBio:
    "Hi, I'm Tanbin Ahamed Bhuyan, a Computer Science and Engineering student passionate about competitive programming, problem-solving, and web application development. I enjoy exploring new technologies, building practical software solutions, and continuously improving my programming skills. My goal is to become a skilled software engineer who can build meaningful and impactful applications.",
  education: {
    institutionFull:
      "Bangladesh Army International University of Science and Technology (BAIUST)",
    institutionShort: "BAIUST",
    degree: "BSc in Computer Science and Engineering",
    department: "Computer Science and Engineering",
    semesterShort: "6th",
    academicPosition: "6th Semester, Level 3, Term 2",
    cgpa: "3.65",
  },
  contact: {
    email: "tanbinahamed226@gmail.com",
    github: "https://github.com/tanbin69",
    linkedin: "https://linkedin.com/in/tanbin-ahamed-bhuyan",
    location: "Cumilla, Bangladesh",
  },
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Core languages used for problem-solving and software builds",
    items: [
      { name: "C", iconKey: "c", context: "Procedural & foundational logic" },
      { name: "C++", iconKey: "cpp", context: "OOP, DSA & competitive coding" },
      { name: "Python", iconKey: "python", context: "Django backend & scripting" },
      {
        name: "JavaScript",
        iconKey: "javascript",
        context: "Interactive DOM & async APIs",
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "Building structured, responsive user interfaces",
    items: [
      { name: "HTML", iconKey: "html", context: "Semantic page markup" },
      { name: "CSS", iconKey: "css", context: "Layouts & responsive styling" },
      {
        name: "Tailwind CSS",
        iconKey: "tailwind",
        context: "Utility-first UI systems",
      },
      { name: "React", iconKey: "react", context: "Component-driven UIs" },
      { name: "Next.js", iconKey: "nextjs", context: "Modern React apps" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    subtitle: "Server-side routing, data models, and application logic",
    items: [
      {
        name: "Django",
        iconKey: "django",
        context: "MVC apps, ORM & templates",
      },
      { name: "Node.js", iconKey: "nodejs", context: "Server runtime" },
      {
        name: "Express.js",
        iconKey: "express",
        context: "REST routing & middleware",
      },
    ],
  },
  {
    id: "database",
    title: "Database",
    subtitle: "Relational schema modeling and structured storage",
    items: [
      { name: "MySQL", iconKey: "mysql", context: "Relational SQL queries" },
      {
        name: "PostgreSQL",
        iconKey: "postgresql",
        context: "Structured data modeling",
      },
    ],
  },
  {
    id: "cs-fundamentals",
    title: "Computer Science Fundamentals",
    subtitle: "Core engineering pillars practiced through code and contests",
    items: [
      {
        name: "Object-Oriented Programming using C++",
        iconKey: "oop",
        context: "Classes, encapsulation & design",
      },
      {
        name: "Data Structures and Algorithms",
        iconKey: "dsa",
        context: "Arrays, dynamic memory & strings",
      },
      {
        name: "Competitive Programming",
        iconKey: "cp",
        context: "Algorithmic accuracy & speed",
      },
      {
        name: "Problem Solving",
        iconKey: "logic",
        context: "Structured analytical thinking",
      },
    ],
  },
  {
    id: "tools",
    title: "Development Tools and IDEs",
    subtitle: "Daily environment for coding, versioning, and UI prototyping",
    items: [
      { name: "Git", iconKey: "git", context: "Version control workflows" },
      { name: "GitHub", iconKey: "github", context: "Repositories & pages" },
      { name: "Visual Studio Code", iconKey: "vscode", context: "Primary editor" },
      {
        name: "Antigravity",
        iconKey: "antigravity",
        context: "Agentic dev environment",
      },
      { name: "PyCharm", iconKey: "pycharm", context: "Python & Django IDE" },
      { name: "Figma", iconKey: "figma", context: "UI wireframes & layouts" },
    ],
  },
];

export const PROJECT_FILTERS: ProjectCategory[] = [
  "All Projects",
  "Web Development",
  "Software Development",
  "JavaScript",
  "C++ / DSA",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "pro-hub",
    title: "Procrastination Hub (Pro Hub)",
    subtitle: "Student Productivity & Wellness Platform • Team NoName",
    description:
      "Award-winning hackathon project built by Team NoName for BAIUST CSE Fest 2025. A multi-page student productivity hub combining an analytics dashboard, weekly study action plan, health & marathon tracker, and an AI assistant interface.",
    highlights: [
      "Dashboard with Chart.js regular engagement graph & completed course tracking",
      "Structured Action Plan module with weekly study routines and exam strategy",
      "Health module integrating a live Marathon API fetch with retry handling and a BMI calculator",
      "Aria AI chat interface alongside dedicated Sign In & Sign Up workflows",
    ],
    technologies: ["HTML", "Tailwind CSS", "JavaScript", "Chart.js"],
    categories: ["Web Development", "JavaScript"],
    githubUrl: "https://github.com/tanbin69/pro_hub",
    featuredAward: "Winner — Junior Category • BAIUST CSE Fest 2025",
    previewImage: "/images/prohub-hero.png",
    previewCodeTitle: "pro_hub/js/fetch.js",
    previewCodeSnippet: `async function fetchMarathons() {
  const response = await fetch(
    'https://csefest.srejon.com/api/v1/marathon?lat=23.8103&lon=90.4125'
  );
  const result = await response.json();
  displayMarathons(result.data);
}`,
    fileCountLabel: "Multi-page Web App",
  },
  {
    id: "oda-food-delivery",
    title: "ODA Food Delivery Application",
    subtitle: "Modular Django Food Ordering Platform",
    description:
      "A full-stack Django web application organized into menu, orders, review, groups, and accounts apps—featuring mood-based food recommendations, budget filtering, session cart management, and dish reviews.",
    highlights: [
      "FoodItem model with mood tags (Happy, Stressed, Healthy, Lazy) and pricing",
      "Menu search, mood selector, and max-budget filtering on the storefront",
      "Session-based Add to Cart, Remove from Cart, and Order checkout flow",
      "Dedicated Review and GroupOrder models linked to authenticated users",
    ],
    technologies: ["Python", "Django", "SQLite", "HTML", "CSS"],
    categories: ["Web Development", "Software Development"],
    githubUrl: "https://github.com/tanbin69/ODA_food_delivery_application",
    previewCodeTitle: "oda_delivery/menu/models.py",
    previewCodeSnippet: `class FoodItem(models.Model):
    MOOD_CHOICES = [
        ('happy', 'Happy / Comfort Food'),
        ('stressed', 'Stressed / Cheat Meal'),
        ('healthy', 'Energetic / Healthy'),
        ('lazy', 'Lazy / Quick Snack'),
    ]
    name = models.CharField(max_length=500)
    price = models.DecimalField(max_digits=8, decimal_places=3)`,
    fileCountLabel: "5 Django Apps",
  },
  {
    id: "student-management-system",
    title: "Student Management System",
    subtitle: "Academic Student & Faculty CRUD Portal",
    description:
      "A structured Django management system (sms_project) separating student and faculty records into dedicated apps with clean HTML table rosters and create/update/delete workflows.",
    highlights: [
      "Student model tracking name, unique email, department, roll number, DOB, and admission date",
      "Full student CRUD views: student_list, add_student, edit_student, and delete_student",
      "Dedicated faculty module with roster listing and faculty creation templates",
      "Ordered listings and clean Django URL routing across both apps",
    ],
    technologies: ["Python", "Django", "SQLite", "HTML", "CSS"],
    categories: ["Web Development", "Software Development"],
    githubUrl: "https://github.com/tanbin69/student_management_system",
    previewCodeTitle: "sms_project/studentapp/models.py",
    previewCodeSnippet: `class Student(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    department = models.CharField(max_length=50)
    roll_number = models.CharField(max_length=20, default="0000")
    admission_date = models.DateField(default=timezone.now)`,
    fileCountLabel: "Student & Faculty Apps",
  },
  {
    id: "javascript-projects",
    title: "JavaScript Projects — Meal Finder",
    subtitle: "REST API Recipe Search & Detail Explorer",
    description:
      "A vanilla JavaScript web application integrating TheMealDB API to search meals dynamically, browse dish cards, and inspect full recipe details including ingredients, instructions, and video links.",
    highlights: [
      "Asynchronous Fetch API integration with TheMealDB search & lookup endpoints",
      "Live search input validation with empty-state and not-found handling",
      "Cross-page meal inspection passing mealID via localStorage to details.html",
      "Dynamic extraction of up to 20 recipe ingredients and preparation steps",
    ],
    technologies: ["JavaScript", "HTML", "CSS", "TheMealDB API"],
    categories: ["Web Development", "JavaScript"],
    githubUrl: "https://github.com/tanbin69/javascript-project",
    liveUrl: "https://tanbin69.github.io/javascript-project/",
    previewCodeTitle: "javascript-project/main.js",
    previewCodeSnippet: `async function searchingfoods() {
  const endpoint = \`https://www.themealdb.com/api/json/v1/1/search.php?s=\${searchinput}\`;
  const res = await fetch(endpoint);
  const data = await res.json();
  data.meals.forEach(meal => renderMealCard(meal));
}`,
    fileCountLabel: "Live on GitHub Pages",
  },
  {
    id: "oop-offline-chat",
    title: "Offline Chat Application",
    subtitle: "Object-Oriented C++ Console Messaging System",
    description:
      "An object-oriented C++ terminal application implementing local multi-user registration, login validation, user selection, and persistent pairwise message logs stored on disk.",
    highlights: [
      "User class encapsulation storing and retrieving registered credentials",
      "Persistent credential storage in users.txt with duplicate username checks",
      "Lexicographically ordered conversation files (chat_user1_user2.txt) via fstream",
      "Interactive session menu supporting chat switching and clean logout flow",
    ],
    technologies: ["C++", "OOP", "File I/O (fstream)", "STL Vector"],
    categories: ["Software Development", "C++ / DSA"],
    githubUrl: "https://github.com/tanbin69/oop_offline_chat",
    previewCodeTitle: "oop_offline_chat/main.cpp",
    previewCodeSnippet: `string getChatFilename(const string& u1, const string& u2) {
    if (u1 < u2)
        return "chat_" + u1 + "_" + u2 + ".txt";
    return "chat_" + u2 + "_" + u1 + ".txt";
}`,
    fileCountLabel: "C++ OOP Console App",
  },
  {
    id: "dsa-with-cpp",
    title: "Data Structures and Algorithms with C++",
    subtitle: "C++ Core Memory, OOP & String Practice",
    description:
      "A structured learning repository covering C++ foundations for Data Structures and Algorithms, including dynamic memory allocation, dynamic arrays, OOP constructors, and string algorithms.",
    highlights: [
      "Dynamic variables, dynamic array creation, resizing, and returning arrays from functions",
      "Class/object architecture, constructors, dynamic objects, and this pointer",
      "String indexing, substring extraction, comparison, and anagram checking",
      "25+ focused C++ source files organized under c++_for_DSA(phitron)",
    ],
    technologies: ["C++", "Dynamic Memory", "OOP", "String Algorithms"],
    categories: ["C++ / DSA"],
    githubUrl: "https://github.com/tanbin69/DSA-with-c-",
    previewCodeTitle: "DSA-with-c-/dynamic_array.cpp",
    previewCodeSnippet: `int* createDynamicArray(int n) {
    int* arr = new int[n];
    for (int i = 0; i < n; i++) cin >> arr[i];
    return arr;
}`,
    fileCountLabel: "25+ C++ Programs",
  },
  {
    id: "competitive-programming",
    title: "Competitive Programming",
    subtitle: "C++ Problem-Solving Practice Collection",
    description:
      "A dedicated C++ problem-solving repository featuring 30 solutions across classic competitive programming challenges involving strings, greedy math, arrays, and constructive logic.",
    highlights: [
      "30 C++ solutions organized under competative_programming/",
      "Includes classic problems like Watermelon, Bit++, Next Round, Petya and Strings, and Beautiful Matrix",
      "Clean standard C++ input/output problem implementations focused on correctness",
    ],
    technologies: ["C++", "Algorithms", "Problem Solving"],
    categories: ["C++ / DSA"],
    githubUrl: "https://github.com/tanbin69/cpp-programming",
    previewCodeTitle: "cpp-programming/A_Petya_and_Strings.cpp",
    previewCodeSnippet: `// Algorithmic string, math & greedy solutions in C++
// Repository: tanbin69/cpp-programming (30 .cpp files)
// Focus: Clean logic, edge cases & fast implementation`,
    fileCountLabel: "30 C++ Solutions",
  },
];

export const ACHIEVEMENT = {
  award: "Winner — Junior Category",
  event: "BAIUST CSE Fest 2025 Hackathon",
  date: "5–6 May 2025",
  team: "Team NoName",
  projectName: "Procrastination Hub (Pro Hub)",
  projectRepo: "https://github.com/tanbin69/pro_hub",
  summary:
    "Awarded 1st place in the Junior Category at the BAIUST CSE Fest 2025 Hackathon as part of Team NoName for designing and building Procrastination Hub (Pro Hub), a student productivity and wellness web dashboard.",
};

export const FUTURE_FOCUS = [
  {
    id: "fullstack",
    title: "Full-Stack Web Application Development",
    description:
      "Aiming to architect end-to-end web applications combining modern React and Next.js interfaces with reliable Django or Node.js/Express backends.",
    tags: ["Next.js", "React", "Django", "Node.js"],
  },
  {
    id: "database",
    title: "Database Design and Management",
    description:
      "Focusing on normalized relational schemas, clean data modeling, and efficient querying across MySQL and PostgreSQL for real-world software systems.",
    tags: ["MySQL", "PostgreSQL", "Schema Modeling"],
  },
  {
    id: "uiux",
    title: "UI/UX Design",
    description:
      "Exploring accessible, thoughtful user experiences—bridging Figma prototypes and clean frontend implementation with responsive Tailwind CSS systems.",
    tags: ["Figma", "Responsive UI", "Accessibility"],
  },
];
