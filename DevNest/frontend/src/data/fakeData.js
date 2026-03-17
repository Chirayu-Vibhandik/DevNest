// ==================== FAKE DATA FOR STANDALONE FRONTEND ====================

// ─── Fake User (auto-logged-in) ───
export const fakeUser = {
  _id: "u1001",
  username: "HarshDev",
  email: "harsh@example.com",
  role: "admin",
  points: 1250,
  bio: "Full-stack developer passionate about web technologies and open source.",
  location: "Mumbai, India",
  profileImage: "https://i.pravatar.cc/150?img=11",
  field: "Computer Science",
  badges: ["b1", "b2", "b3"],
  createdAt: "2025-06-15T10:30:00.000Z",
  updatedAt: "2026-03-10T08:00:00.000Z",
  warnings: [
    {
      _id: "w1",
      message: "Please follow community guidelines.",
      createdAt: "2026-02-20T12:00:00.000Z",
    },
  ],
};

export const fakeToken = "fake-jwt-token-for-standalone-frontend-demo";

// ─── Other Users ───
export const fakeUsers = [
  fakeUser,
  {
    _id: "u1002",
    username: "CodeMaster",
    email: "codemaster@example.com",
    role: "user",
    points: 980,
    bio: "Backend developer who loves Node.js.",
    location: "Delhi, India",
    profileImage: "https://i.pravatar.cc/150?img=12",
    badges: ["b1", "b2"],
    createdAt: "2025-07-20T09:00:00.000Z",
    updatedAt: "2026-03-01T08:00:00.000Z",
  },
  {
    _id: "u1003",
    username: "ReactNinja",
    email: "reactninja@example.com",
    role: "user",
    points: 870,
    bio: "React enthusiast and UI/UX designer.",
    location: "Bangalore, India",
    profileImage: "https://i.pravatar.cc/150?img=13",
    badges: ["b1"],
    createdAt: "2025-08-05T11:00:00.000Z",
    updatedAt: "2026-02-28T08:00:00.000Z",
  },
  {
    _id: "u1004",
    username: "PythonGuru",
    email: "pythonguru@example.com",
    role: "user",
    points: 760,
    bio: "AI/ML researcher and Python developer.",
    location: "Hyderabad, India",
    profileImage: "https://i.pravatar.cc/150?img=14",
    badges: ["b1"],
    createdAt: "2025-09-10T14:00:00.000Z",
    updatedAt: "2026-02-25T08:00:00.000Z",
  },
  {
    _id: "u1005",
    username: "DevOpsKing",
    email: "devopsking@example.com",
    role: "user",
    points: 650,
    bio: "Cloud architect and DevOps enthusiast.",
    location: "Pune, India",
    profileImage: "https://i.pravatar.cc/150?img=15",
    badges: [],
    createdAt: "2025-10-01T08:00:00.000Z",
    updatedAt: "2026-02-20T08:00:00.000Z",
  },
  {
    _id: "u1006",
    username: "CSSWizard",
    email: "csswizard@example.com",
    role: "user",
    points: 540,
    bio: "Frontend specialist and CSS artisan.",
    location: "Chennai, India",
    profileImage: "https://i.pravatar.cc/150?img=16",
    badges: [],
    createdAt: "2025-11-15T07:00:00.000Z",
    updatedAt: "2026-02-15T08:00:00.000Z",
  },
  {
    _id: "u1007",
    username: "DataDriven",
    email: "datadriven@example.com",
    role: "user",
    points: 430,
    bio: "Data scientist and SQL expert.",
    location: "Kolkata, India",
    profileImage: "https://i.pravatar.cc/150?img=17",
    badges: [],
    createdAt: "2025-12-01T10:00:00.000Z",
    updatedAt: "2026-02-10T08:00:00.000Z",
  },
  {
    _id: "u1008",
    username: "MobileFirst",
    email: "mobilefirst@example.com",
    role: "user",
    points: 320,
    bio: "React Native and Flutter developer.",
    location: "Jaipur, India",
    profileImage: "https://i.pravatar.cc/150?img=18",
    badges: [],
    createdAt: "2026-01-10T09:00:00.000Z",
    updatedAt: "2026-02-05T08:00:00.000Z",
  },
  {
    _id: "u1009",
    username: "SecurityPro",
    email: "securitypro@example.com",
    role: "user",
    points: 210,
    bio: "Cybersecurity analyst and ethical hacker.",
    location: "Ahmedabad, India",
    profileImage: "https://i.pravatar.cc/150?img=19",
    badges: [],
    createdAt: "2026-02-01T12:00:00.000Z",
    updatedAt: "2026-03-01T08:00:00.000Z",
  },
  {
    _id: "u1010",
    username: "CloudNative",
    email: "cloudnative@example.com",
    role: "user",
    points: 150,
    bio: "AWS certified and cloud-native developer.",
    location: "Lucknow, India",
    profileImage: "https://i.pravatar.cc/150?img=20",
    badges: [],
    createdAt: "2026-02-15T11:00:00.000Z",
    updatedAt: "2026-03-05T08:00:00.000Z",
  },
];

// ─── Fake Answers ───
const makeAnswer = (id, text, userId, upvotes, isAccepted = false) => {
  const user = fakeUsers.find((u) => u._id === userId);
  return {
    _id: id,
    text,
    user: { _id: user._id, username: user.username, profileImage: user.profileImage },
    upvotes,
    downvotes: Math.floor(Math.random() * 3),
    isAccepted,
    createdAt: new Date(Date.now() - Math.random() * 30 * 86400000).toISOString(),
  };
};

// ─── Fake Questions ───
let _questions = [
  {
    _id: "q1",
    title: "How to use useEffect cleanup function in React?",
    description:
      "I'm having trouble understanding when and how to use the cleanup function in useEffect. Can someone explain with examples?",
    content:
      "I'm having trouble understanding when and how to use the cleanup function in useEffect. Can someone explain with examples?",
    tags: ["react", "hooks", "useEffect"],
    category: "React",
    upvotes: 24,
    downvotes: 2,
    views: 342,
    user: { _id: "u1002", username: "CodeMaster", profileImage: "https://i.pravatar.cc/150?img=12" },
    bookmarkedBy: ["u1001"],
    answers: [
      makeAnswer("a1", "The cleanup function runs before the component unmounts and before every re-render. It's used to clean up subscriptions, timers, etc.\n\n```jsx\nuseEffect(() => {\n  const timer = setInterval(() => console.log('tick'), 1000);\n  return () => clearInterval(timer); // cleanup\n}, []);\n```", "u1003", 15, true),
      makeAnswer("a2", "Think of it like componentWillUnmount in class components. It prevents memory leaks!", "u1004", 8),
    ],
    createdAt: "2026-02-20T10:00:00.000Z",
  },
  {
    _id: "q2",
    title: "What is the difference between var, let, and const in JavaScript?",
    description:
      "I'm confused about variable declarations in JavaScript. When should I use var, let, or const?",
    content:
      "I'm confused about variable declarations in JavaScript. When should I use var, let, or const?",
    tags: ["javascript", "es6", "variables"],
    category: "JavaScript",
    upvotes: 45,
    downvotes: 1,
    views: 1230,
    user: { _id: "u1003", username: "ReactNinja", profileImage: "https://i.pravatar.cc/150?img=13" },
    bookmarkedBy: [],
    answers: [
      makeAnswer("a3", "`var` is function-scoped, `let` and `const` are block-scoped. Use `const` by default, `let` when you need to reassign, and avoid `var`.", "u1001", 32, true),
      makeAnswer("a4", "Also `var` gets hoisted to the top of its scope, while `let` and `const` stay in the temporal dead zone until declared.", "u1005", 12),
    ],
    createdAt: "2026-01-15T14:30:00.000Z",
  },
  {
    _id: "q3",
    title: "How to implement JWT authentication in Node.js?",
    description:
      "I want to add JWT-based authentication to my Express.js API. What's the best approach?",
    content:
      "I want to add JWT-based authentication to my Express.js API. What's the best approach?",
    tags: ["nodejs", "express", "jwt", "authentication"],
    category: "Backend",
    upvotes: 38,
    downvotes: 3,
    views: 890,
    user: { _id: "u1004", username: "PythonGuru", profileImage: "https://i.pravatar.cc/150?img=14" },
    bookmarkedBy: ["u1001"],
    answers: [
      makeAnswer("a5", "Use the `jsonwebtoken` package. Sign tokens on login, verify them in middleware:\n\n```js\nconst token = jwt.sign({ userId: user._id }, SECRET, { expiresIn: '24h' });\n```", "u1002", 22, true),
    ],
    createdAt: "2026-02-10T09:00:00.000Z",
  },
  {
    _id: "q4",
    title: "CSS Grid vs Flexbox: When to use which?",
    description:
      "I always get confused about whether to use CSS Grid or Flexbox for layouts. Can someone clarify?",
    content:
      "I always get confused about whether to use CSS Grid or Flexbox for layouts. Can someone clarify?",
    tags: ["css", "flexbox", "grid", "layout"],
    category: "CSS",
    upvotes: 56,
    downvotes: 0,
    views: 2100,
    user: { _id: "u1006", username: "CSSWizard", profileImage: "https://i.pravatar.cc/150?img=16" },
    bookmarkedBy: [],
    answers: [
      makeAnswer("a6", "Use Flexbox for one-dimensional layouts (row OR column). Use Grid for two-dimensional layouts (rows AND columns). They complement each other!", "u1001", 40, true),
      makeAnswer("a7", "Grid is great for page layouts, Flexbox for aligning items within a container. You can even nest them!", "u1003", 18),
    ],
    createdAt: "2026-01-05T16:00:00.000Z",
  },
  {
    _id: "q5",
    title: "How to deploy a React app to Vercel?",
    description:
      "I built a React app with Vite and want to deploy it to Vercel. What are the steps?",
    content:
      "I built a React app with Vite and want to deploy it to Vercel. What are the steps?",
    tags: ["react", "vite", "vercel", "deployment"],
    category: "DevOps",
    upvotes: 19,
    downvotes: 1,
    views: 450,
    user: { _id: "u1005", username: "DevOpsKing", profileImage: "https://i.pravatar.cc/150?img=15" },
    bookmarkedBy: ["u1001"],
    answers: [
      makeAnswer("a8", "1. Push your code to GitHub\n2. Go to vercel.com and import the repository\n3. Set framework preset to Vite\n4. Click Deploy!\n\nVercel auto-detects Vite projects.", "u1001", 10, true),
    ],
    createdAt: "2026-03-01T11:00:00.000Z",
  },
  {
    _id: "q6",
    title: "What are React Server Components?",
    description:
      "I keep hearing about React Server Components (RSC). What are they and how do they differ from regular components?",
    content:
      "I keep hearing about React Server Components (RSC). What are they and how do they differ from regular components?",
    tags: ["react", "next.js", "server-components"],
    category: "React",
    upvotes: 33,
    downvotes: 2,
    views: 780,
    user: { _id: "u1001", username: "HarshDev", profileImage: "https://i.pravatar.cc/150?img=11" },
    bookmarkedBy: [],
    answers: [
      makeAnswer("a9", "RSCs render on the server and send only HTML to the client — no JavaScript bundle for them. They can directly access databases and file systems. Use 'use client' directive for interactive components.", "u1003", 25, true),
      makeAnswer("a10", "Think of them as a way to move heavy computation to the server while keeping the UI interactive with client components where needed.", "u1002", 14),
    ],
    createdAt: "2026-02-25T13:00:00.000Z",
  },
  {
    _id: "q7",
    title: "How to handle form validation in React?",
    description:
      "What's the best way to handle form validation in React? Should I use a library or write custom logic?",
    content:
      "What's the best way to handle form validation in React? Should I use a library or write custom logic?",
    tags: ["react", "forms", "validation"],
    category: "React",
    upvotes: 27,
    downvotes: 1,
    views: 620,
    user: { _id: "u1008", username: "MobileFirst", profileImage: "https://i.pravatar.cc/150?img=18" },
    bookmarkedBy: [],
    answers: [
      makeAnswer("a11", "For simple forms, custom validation works fine. For complex forms, use React Hook Form — it's performant and easy to use:\n\n```jsx\nconst { register, handleSubmit, errors } = useForm();\n```", "u1001", 20, true),
    ],
    createdAt: "2026-03-05T08:00:00.000Z",
  },
  {
    _id: "q8",
    title: "Understanding MongoDB aggregation pipeline",
    description:
      "Can someone explain the MongoDB aggregation pipeline with a practical example? I find the documentation confusing.",
    content:
      "Can someone explain the MongoDB aggregation pipeline with a practical example? I find the documentation confusing.",
    tags: ["mongodb", "database", "aggregation"],
    category: "Database",
    upvotes: 20,
    downvotes: 0,
    views: 380,
    user: { _id: "u1007", username: "DataDriven", profileImage: "https://i.pravatar.cc/150?img=17" },
    bookmarkedBy: [],
    answers: [
      makeAnswer("a12", "The aggregation pipeline processes documents through stages like $match, $group, $sort:\n\n```js\ndb.orders.aggregate([\n  { $match: { status: 'completed' } },\n  { $group: { _id: '$customer', total: { $sum: '$amount' } } },\n  { $sort: { total: -1 } }\n]);\n```", "u1004", 16, true),
    ],
    createdAt: "2026-02-18T15:00:00.000Z",
  },
  {
    _id: "q9",
    title: "Best practices for REST API design",
    description:
      "What are the best practices for designing a RESTful API? I want to follow industry standards.",
    content:
      "What are the best practices for designing a RESTful API? I want to follow industry standards.",
    tags: ["api", "rest", "backend", "design-patterns"],
    category: "Backend",
    upvotes: 41,
    downvotes: 1,
    views: 1500,
    user: { _id: "u1009", username: "SecurityPro", profileImage: "https://i.pravatar.cc/150?img=19" },
    bookmarkedBy: [],
    answers: [
      makeAnswer("a13", "Key practices:\n1. Use nouns for endpoints (e.g. /users, /posts)\n2. Use HTTP methods correctly (GET, POST, PUT, DELETE)\n3. Use proper status codes\n4. Version your API (/api/v1/)\n5. Implement pagination\n6. Use consistent error responses", "u1001", 30, true),
      makeAnswer("a14", "Don't forget rate limiting, input validation, and proper authentication. CORS configuration is also crucial for frontend integration.", "u1009", 11),
    ],
    createdAt: "2026-01-28T10:00:00.000Z",
  },
  {
    _id: "q10",
    title: "How to optimize React app performance?",
    description:
      "My React app is getting slow with large datasets. What are the best techniques to optimize performance?",
    content:
      "My React app is getting slow with large datasets. What are the best techniques to optimize performance?",
    tags: ["react", "performance", "optimization"],
    category: "React",
    upvotes: 52,
    downvotes: 2,
    views: 1800,
    user: { _id: "u1010", username: "CloudNative", profileImage: "https://i.pravatar.cc/150?img=20" },
    bookmarkedBy: ["u1001"],
    answers: [
      makeAnswer("a15", "Top techniques:\n1. React.memo for expensive components\n2. useMemo/useCallback for expensive calculations\n3. Virtualized lists (react-window)\n4. Code splitting with React.lazy\n5. Avoid unnecessary re-renders\n6. Use production build", "u1001", 35, true),
      makeAnswer("a16", "Also consider using React Profiler to identify bottlenecks, and implement proper key props in lists.", "u1003", 15),
    ],
    createdAt: "2026-03-08T12:00:00.000Z",
  },
];

// ─── Questions API (mutable) ───
export const getQuestions = () => [..._questions];

export const getQuestionById = (id) => {
  return _questions.find((q) => q._id === id) || null;
};

export const addQuestion = (questionData) => {
  const newQ = {
    _id: "q" + Date.now(),
    title: questionData.title,
    description: questionData.description || questionData.content || "",
    content: questionData.content || questionData.description || "",
    tags: questionData.tags || [],
    category: questionData.category || "General",
    upvotes: 0,
    downvotes: 0,
    views: 0,
    user: { _id: fakeUser._id, username: fakeUser.username, profileImage: fakeUser.profileImage },
    bookmarkedBy: [],
    answers: [],
    createdAt: new Date().toISOString(),
  };
  _questions = [newQ, ..._questions];
  return newQ;
};

export const addAnswerToQuestion = (questionId, text) => {
  const q = _questions.find((q) => q._id === questionId);
  if (!q) return null;
  const newAnswer = {
    _id: "a" + Date.now(),
    text,
    user: { _id: fakeUser._id, username: fakeUser.username, profileImage: fakeUser.profileImage },
    upvotes: 0,
    downvotes: 0,
    isAccepted: false,
    createdAt: new Date().toISOString(),
  };
  q.answers = [...q.answers, newAnswer];
  return newAnswer;
};

// ─── Fake Badges ───
export const fakeBadges = [
  {
    _id: "b1",
    name: "First Question",
    description: "Asked your first question on the platform",
    image: "https://cdn-icons-png.flaticon.com/512/2583/2583344.png",
    pointsRequired: 10,
  },
  {
    _id: "b2",
    name: "Helpful Answer",
    description: "Your answer was accepted by the question author",
    image: "https://cdn-icons-png.flaticon.com/512/2583/2583319.png",
    pointsRequired: 50,
  },
  {
    _id: "b3",
    name: "Rising Star",
    description: "Earned 100 points on the platform",
    image: "https://cdn-icons-png.flaticon.com/512/2583/2583264.png",
    pointsRequired: 100,
  },
  {
    _id: "b4",
    name: "Community Leader",
    description: "Earned 500 points and helped many users",
    image: "https://cdn-icons-png.flaticon.com/512/2583/2583281.png",
    pointsRequired: 500,
  },
  {
    _id: "b5",
    name: "Knowledge Expert",
    description: "Earned 1000 points — a true expert!",
    image: "https://cdn-icons-png.flaticon.com/512/2583/2583237.png",
    pointsRequired: 1000,
  },
  {
    _id: "b6",
    name: "Legend",
    description: "Reached 2000 points — legendary contributor!",
    image: "https://cdn-icons-png.flaticon.com/512/2583/2583434.png",
    pointsRequired: 2000,
  },
];

// ─── Fake Meetups ───
export const fakeMeetups = [
  {
    _id: "m1",
    title: "React Best Practices Discussion",
    description: "Let's discuss React best practices and share tips.",
    date: "2026-03-20T15:00:00.000Z",
    status: "accepted",
    organizer: { _id: "u1001", username: "HarshDev" },
    participant: { _id: "u1003", username: "ReactNinja" },
    createdAt: "2026-03-10T08:00:00.000Z",
  },
  {
    _id: "m2",
    title: "Node.js Code Review Session",
    description: "Review each other's Node.js API code.",
    date: "2026-03-25T14:00:00.000Z",
    status: "pending",
    organizer: { _id: "u1002", username: "CodeMaster" },
    participant: { _id: "u1001", username: "HarshDev" },
    createdAt: "2026-03-11T09:00:00.000Z",
  },
  {
    _id: "m3",
    title: "CSS Workshop",
    description: "Hands-on workshop on advanced CSS techniques.",
    date: "2026-02-15T10:00:00.000Z",
    status: "completed",
    organizer: { _id: "u1001", username: "HarshDev" },
    participant: { _id: "u1006", username: "CSSWizard" },
    createdAt: "2026-02-10T08:00:00.000Z",
  },
];

// ─── Fake Reports (for Admin Panel) ───
export const fakeReports = [
  {
    _id: "r1",
    reason: "spam",
    description: "This question contains promotional links.",
    question: { _id: "q5", title: "How to deploy a React app to Vercel?" },
    answer: null,
    reporter: { _id: "u1004", username: "PythonGuru" },
    createdAt: "2026-03-09T10:00:00.000Z",
  },
  {
    _id: "r2",
    reason: "inappropriate",
    description: "The answer contains offensive language.",
    question: null,
    answer: { _id: "a4", text: "Also var gets hoisted to the top of its scope..." },
    reporter: { _id: "u1006", username: "CSSWizard" },
    createdAt: "2026-03-08T14:00:00.000Z",
  },
];

// ─── Admin Stats ───
export const fakeAdminStats = {
  userCount: fakeUsers.length,
  adminCount: fakeUsers.filter((u) => u.role === "admin").length,
  reportCount: fakeReports.length,
  activeUsers: fakeUsers.length - 2,
};

// ─── Fake User Stats (for Dashboard/Profile) ───
export const fakeUserStats = {
  questionsCount: _questions.filter((q) => q.user._id === fakeUser._id).length,
  answersCount: 8,
  upvotesReceived: 135,
  badgesCount: 3,
  reputation: fakeUser.points,
};

// ─── Leaderboard ───
export const fakeLeaderboard = fakeUsers
  .map((u) => ({
    _id: u._id,
    username: u.username,
    points: u.points,
    profileImage: u.profileImage,
    badges: u.badges || [],
  }))
  .sort((a, b) => b.points - a.points);

// ─── Tag Suggestions ───
export const popularTags = [
  "javascript",
  "react",
  "nodejs",
  "css",
  "html",
  "mongodb",
  "express",
  "python",
  "api",
  "git",
  "typescript",
  "next.js",
  "tailwindcss",
  "docker",
  "aws",
];
