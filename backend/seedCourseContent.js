import mongoose from "mongoose";
import dotenv from "dotenv";
import Course from "./models/Course.js";

dotenv.config();

const getCourseThumbnail = (title = "") => {
    const normalizedTitle = title.toLowerCase();

    if (normalizedTitle.includes("react")) {
        return "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80";
    }

    if (normalizedTitle.includes("node") || normalizedTitle.includes("express") || normalizedTitle.includes("mern")) {
        return "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80";
    }

    if (normalizedTitle.includes("ai") || normalizedTitle.includes("generative")) {
        return "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80";
    }

    if (normalizedTitle.includes("cloud") || normalizedTitle.includes("devops")) {
        return "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80";
    }

    if (normalizedTitle.includes("security") || normalizedTitle.includes("cyber")) {
        return "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=900&q=80";
    }

    if (normalizedTitle.includes("data analytics") || normalizedTitle.includes("sql") || normalizedTitle.includes("excel") || normalizedTitle.includes("data science")) {
        return "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80";
    }

    if (normalizedTitle.includes("ux") || normalizedTitle.includes("design")) {
        return "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=900&q=80";
    }

    if (normalizedTitle.includes("python")) {
        return "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=900&q=80";
    }

    if (normalizedTitle.includes("javascript") || normalizedTitle.includes("dsa") || normalizedTitle.includes("c++") || normalizedTitle.includes("java")) {
        return "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80";
    }

    return "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80";
};

const buildAdvancedNote = (moduleTitle, topic, index) => ({
    title: `${index + 1}. ${topic}`,
    type: "Notes",
    notes: `In ${moduleTitle}, ${topic.toLowerCase()} is a critical concept because it connects theory to practical implementation. Students should understand the core idea, how it behaves in real applications, and where it commonly fails. Advanced learning goes beyond memorizing syntax; it requires understanding system flow, trade-offs, and the reasoning behind choosing one approach over another. This lesson focuses on building deeper conceptual clarity, debugging confidence, and production-ready thinking so learners can apply the topic in projects, interviews, and real-world software work.`
});

const expandModule = (module) => {
    const existingLessons = Array.isArray(module.lessons) ? module.lessons : [];
    const advancedTopics = [
        "Core Foundations",
        "Real World Use Cases",
        "Architectural Thinking",
        "Debugging and Troubleshooting",
        "Performance Optimization",
        "Design Patterns and Best Practices",
        "Scalability and Maintainability",
        "Security and Reliability",
        "Testing and Validation",
        "Project Based Review"
    ];

    return {
        ...module,
        lessons: Array.from({ length: Math.max(10, existingLessons.length) }, (_, index) => {
            const existing = existingLessons[index];

            if (existing && existing.notes) {
                return {
                    ...existing,
                    title: existing.title || `${index + 1}. ${advancedTopics[index % advancedTopics.length]}`,
                    type: existing.type || "Notes",
                    notes: existing.notes.length > 250
                        ? existing.notes
                        : `In ${module.title}, this concept is explored in depth with a focus on practical understanding, edge cases, and real application. Students should study the underlying principle, compare different scenarios, and understand how this idea affects architecture, performance, and maintainability. Advanced learners connect theory with implementation, identify hidden failure points, and evaluate decisions using system design reasoning. This lesson helps build stronger confidence for projects, technical interviews, and long-term professional growth.`
                };
            }

            return buildAdvancedNote(module.title, advancedTopics[index % advancedTopics.length], index);
        })
    };
};

const courseSeeds = [
    {
        title: "MERN Stack Development",
        category: "Web Development",
        modules: [
            {
                title: "Module 1 - Frontend Basics",
                lessons: [
                    {
                        title: "HTML and CSS Foundations",
                        type: "Notes",
                        notes: "HTML gives structure to the page, while CSS handles layout, colors, spacing, and design. In a MERN project, students should understand semantic tags, forms, flexbox, grids, and responsive design. Start with simple layouts and learn how to create attractive UI without heavy frameworks."
                    },
                    {
                        title: "JavaScript Essentials",
                        type: "Notes",
                        notes: "JavaScript is the language that powers interactivity in web applications. Learn variables, arrays, objects, loops, functions, DOM manipulation, events, and ES6 features like let, const, arrow functions, and template strings. These are the basics needed before moving into React."
                    },
                    {
                        title: "Modern UI Design",
                        type: "Notes",
                        notes: "Creating a good UI means balancing readability, spacing, and accessibility. Students should learn to build clean forms, cards, buttons, and navigation bars. In real projects, a strong interface makes the app easier to understand and more user friendly."
                    }
                ]
            },
            {
                title: "Module 2 - React Development",
                lessons: [
                    {
                        title: "Components and Props",
                        type: "Notes",
                        notes: "React is based on reusable components. A component can receive data using props and render UI for specific content. Breaking the app into reusable blocks makes the code cleaner and easier to maintain."
                    },
                    {
                        title: "State and Events",
                        type: "Notes",
                        notes: "State is used to manage data that changes in the app, such as user input, loading status, and page selection. Common event handlers include click, change, submit, and focus. Learning state updates is key to building interactive interfaces."
                    },
                    {
                        title: "Hooks and Forms",
                        type: "Notes",
                        notes: "Hooks like useState and useEffect simplify logic in functional components. Forms are a major part of web apps, so students should learn controlled inputs, validation, and event-driven updates. These patterns are used in login screens, searches, and product forms."
                    }
                ]
            },
            {
                title: "Module 3 - Node and Express",
                lessons: [
                    {
                        title: "Node.js Fundamentals",
                        type: "Notes",
                        notes: "Node.js lets JavaScript run on the server side. Students should understand modules, fs operations, event loop, package management, and how Node handles asynchronous code. It is the base for building API-based applications."
                    },
                    {
                        title: "Express.js APIs",
                        type: "Notes",
                        notes: "Express is a minimal framework used to create APIs. You define routes, accept request data, process business logic, and send responses. This is the backbone of many backend services in a MERN stack application."
                    },
                    {
                        title: "REST API Design",
                        type: "Notes",
                        notes: "A good API follows predictable patterns using GET, POST, PUT, and DELETE requests. Students should learn how to design endpoints for users, products, orders, and courses, and how to return consistent JSON responses with proper status codes."
                    }
                ]
            },
            {
                title: "Module 4 - Database and Deployment",
                lessons: [
                    {
                        title: "MongoDB Basics",
                        type: "Notes",
                        notes: "MongoDB stores data in collections and documents, which is ideal for JSON-like data used in modern web apps. Students learn how to insert, find, update, and delete records and how relationships are handled in no-SQL databases."
                    },
                    {
                        title: "Authentication and Security",
                        type: "Notes",
                        notes: "Authentication ensures users can securely log in and access protected data. Common methods include JWT tokens, password hashing, and protected routes. Security is essential when building any application with user accounts."
                    },
                    {
                        title: "Deployment Workflow",
                        type: "Notes",
                        notes: "After the app works locally, it must be deployed to a cloud environment. Students should understand environment variables, build steps, hosting basics, and how to run Node apps in production. Deployment is the final part of turning a project into a real product."
                    }
                ]
            }
        ]
    },
    {
        title: "Complete DSA Course",
        category: "Data Structures",
        modules: [
            {
                title: "Module 1 - Arrays and Strings",
                lessons: [
                    {
                        title: "Array Basics",
                        type: "Notes",
                        notes: "An array stores data in contiguous memory and supports fast indexing. Students should learn traversal, insertion, deletion, and operations like reversing and rotating arrays. Arrays are often the starting point for understanding algorithm complexity."
                    },
                    {
                        title: "String Problems",
                        type: "Notes",
                        notes: "Strings are sequences of characters that often appear in interview questions. Common tasks include palindrome checks, substring operations, reverse strings, and character count. Strong string handling improves problem-solving accuracy."
                    },
                    {
                        title: "Two Pointer Technique",
                        type: "Notes",
                        notes: "The two-pointer method is useful when working with sorted arrays or strings. It reduces time complexity and avoids nested loops. This approach is frequent in problems like pair sums and palindrome checks."
                    }
                ]
            },
            {
                title: "Module 2 - Linked Lists",
                lessons: [
                    {
                        title: "Singly Linked List",
                        type: "Notes",
                        notes: "A linked list stores nodes where each node points to the next one. Unlike arrays, linked lists are dynamic and do not require continuous memory. Students learn insertion, deletion, reversal, and traversal techniques."
                    },
                    {
                        title: "Doubly Linked List",
                        type: "Notes",
                        notes: "A doubly linked list has pointers in both directions, which makes backward traversal possible. This increases flexibility in certain operations, especially when implementing navigation features or undo systems."
                    },
                    {
                        title: "Cycle Detection",
                        type: "Notes",
                        notes: "Cycle detection is a common interview problem for linked lists. Students use fast and slow pointer techniques to detect whether a linked list loops back on itself. This is a practical and important algorithmic concept."
                    }
                ]
            },
            {
                title: "Module 3 - Trees and Graphs",
                lessons: [
                    {
                        title: "Binary Trees",
                        type: "Notes",
                        notes: "Trees organize data hierarchically and are useful for file systems, expressions, and decision structures. Students should understand traversal methods such as preorder, inorder, and postorder."
                    },
                    {
                        title: "Binary Search Trees",
                        type: "Notes",
                        notes: "A BST stores values in a sorted way so searching, inserting, and deleting become efficient. Students should learn balanced trees and common mistakes like duplicate handling and tree traversal logic."
                    },
                    {
                        title: "Graph Traversal",
                        type: "Notes",
                        notes: "Graphs model complex relationships and are used in maps, social media, and networks. Students should learn BFS and DFS, visited tracking, and how to represent graphs using adjacency lists."
                    }
                ]
            },
            {
                title: "Module 4 - Dynamic Programming",
                lessons: [
                    {
                        title: "DP Fundamentals",
                        type: "Notes",
                        notes: "Dynamic programming solves complex problems by breaking them into smaller overlapping subproblems and storing results. It is useful for optimize on repeated calculations. Learners should understand state definition and transitions clearly."
                    },
                    {
                        title: "Knapsack and Subsequence",
                        type: "Notes",
                        notes: "Classic DP problems include knapsack, longest increasing subsequence, and coin change. These are common in coding interviews because they test optimization and pattern recognition."
                    },
                    {
                        title: "Interview Practice",
                        type: "Notes",
                        notes: "DSA success comes from consistent practice. Students should train on time complexity, problem patterns, writing clean code, and explaining their approach clearly during interviews."
                    }
                ]
            }
        ]
    },
    {
        title: "C++ Programming",
        category: "Programming",
        modules: [
            {
                title: "Module 1 - C++ Basics",
                lessons: [
                    {
                        title: "Syntax and Variables",
                        type: "Notes",
                        notes: "C++ is a powerful and fast language widely used in competitive programming and system development. Students begin with syntax, variables, data types, operators, and input-output handling. Clean code and proper formatting are essential."
                    },
                    {
                        title: "Control Flow",
                        type: "Notes",
                        notes: "Control flow statements help manage program logic. Students learn if-else conditions, loops, switch cases, and break/continue usage. These build the foundation for writing practical logic."
                    },
                    {
                        title: "Functions",
                        type: "Notes",
                        notes: "Functions help divide code into manageable parts and reduce repetition. Topics include function declaration, arguments, return values, recursion, and overloading. Good function design improves readability and maintainability."
                    }
                ]
            },
            {
                title: "Module 2 - OOP in C++",
                lessons: [
                    {
                        title: "Classes and Objects",
                        type: "Notes",
                        notes: "Object-oriented programming organizes code around classes and objects. Students learn how to define properties and methods, create instances, and model real-world systems. OOP improves structure and reusability in larger programs."
                    },
                    {
                        title: "Inheritance and Polymorphism",
                        type: "Notes",
                        notes: "Inheritance lets one class reuse the behavior of another, while polymorphism allows a single interface to behave differently. This is important in large systems and is a core concept in modern software design."
                    },
                    {
                        title: "Encapsulation",
                        type: "Notes",
                        notes: "Encapsulation means keeping data and methods together while controlling access with private and public members. It reduces bugs by limiting direct modification and encourages cleaner class design."
                    }
                ]
            },
            {
                title: "Module 3 - STL and Problem Solving",
                lessons: [
                    {
                        title: "Vectors and Maps",
                        type: "Notes",
                        notes: "The Standard Template Library provides ready-made data structures such as vectors, maps, sets, and queues. These save time and help implement efficient algorithms. Students should understand when to use each one."
                    },
                    {
                        title: "Sorting and Searching",
                        type: "Notes",
                        notes: "Sorting and searching are foundational skills in programming. Learners use built-in functions to sort collections and apply efficient search logic in competitions and real-world solutions."
                    },
                    {
                        title: "Competitive Programming Basics",
                        type: "Notes",
                        notes: "C++ is often used for coding contests because of its speed and STL support. Students learn time complexity, input optimization, and writing compact but correct solutions under constraints."
                    }
                ]
            }
        ]
    },
    {
        title: "JavaScript Complete Course",
        category: "Web Development",
        modules: [
            {
                title: "Module 1 - Core JavaScript",
                lessons: [
                    {
                        title: "Variables and Operators",
                        type: "Notes",
                        notes: "JavaScript variables can store numbers, strings, booleans, arrays, and objects. Operators help perform arithmetic, comparisons, and logical decisions. Learning these basics makes all future work easier."
                    },
                    {
                        title: "Conditionals and Loops",
                        type: "Notes",
                        notes: "Conditional statements assist with decision-making logic, while loops help repeat tasks. Students should practice writing clean logic for conditions, iteration, and validation in real web scenarios."
                    },
                    {
                        title: "Functions and Scope",
                        type: "Notes",
                        notes: "Functions are reusable blocks of logic. Students learn scope rules, parameters, return values, and the difference between function declaration and expression. Good function design is a core skill in JavaScript."
                    }
                ]
            },
            {
                title: "Module 2 - DOM and Events",
                lessons: [
                    {
                        title: "DOM Manipulation",
                        type: "Notes",
                        notes: "The Document Object Model lets JavaScript interact with HTML elements. Students learn to select elements, update text, styles, attributes, and classes to create dynamic pages."
                    },
                    {
                        title: "Events and Forms",
                        type: "Notes",
                        notes: "JavaScript responds to events like click, input, submit, and keyup. Forms require validation and value handling so users get helpful feedback when entering information."
                    },
                    {
                        title: "Working with Arrays",
                        type: "Notes",
                        notes: "Arrays are used heavily in frontend applications for lists, filters, and collections. Students should practice map, filter, reduce, push, pop, and sorting to manipulate data efficiently."
                    }
                ]
            },
            {
                title: "Module 3 - Modern JavaScript",
                lessons: [
                    {
                        title: "ES6 Features",
                        type: "Notes",
                        notes: "Modern JavaScript includes template literals, destructuring, default parameters, spread/rest operators, and arrow functions. These make code shorter and easier to understand while improving developer productivity."
                    },
                    {
                        title: "Async JavaScript",
                        type: "Notes",
                        notes: "Async programming is essential for fetching data and handling delays. Students learn callbacks, promises, and async/await so they can work with APIs and background tasks correctly."
                    },
                    {
                        title: "Fetch and APIs",
                        type: "Notes",
                        notes: "Frontend projects often communicate with backend APIs using fetch. Students learn how to send requests, handle data, and display success or error states in the interface."
                    }
                ]
            }
        ]
    },
    {
        title: "Python Programming",
        category: "Programming",
        modules: [
            {
                title: "Module 1 - Python Basics",
                lessons: [
                    {
                        title: "Python Syntax",
                        type: "Notes",
                        notes: "Python is easy to read and write, which makes it perfect for beginners. Students start with variables, input/output, arithmetic, and indentation-based blocks. Python code is often smaller and cleaner than other languages."
                    },
                    {
                        title: "Decision Making",
                        type: "Notes",
                        notes: "Conditional statements let programs react to user input or data values. Using if, elif, and else statements helps learners write logic that makes decisions based on conditions."
                    },
                    {
                        title: "Loops and Iteration",
                        type: "Notes",
                        notes: "Loops allow repeated actions without writing the same code repeatedly. Students learn for loops, while loops, and how to break or continue loops during execution."
                    }
                ]
            },
            {
                title: "Module 2 - Functions and Data Structures",
                lessons: [
                    {
                        title: "Functions",
                        type: "Notes",
                        notes: "Functions help organize code into reusable blocks. Students learn arguments, return values, default parameters, recursion, and how functions improve code clarity and maintenance."
                    },
                    {
                        title: "Lists and Dictionaries",
                        type: "Notes",
                        notes: "Python uses lists, tuples, sets, and dictionaries to handle groups of data. These structures are extremely useful in automation, data analysis, and web projects."
                    },
                    {
                        title: "String Operations",
                        type: "Notes",
                        notes: "Strings are used everywhere in Python. Students learn slicing, formatting, searching, replacing, and case conversion. These are essential for text processing tasks and file handling."
                    }
                ]
            },
            {
                title: "Module 3 - OOP and Files",
                lessons: [
                    {
                        title: "Classes and Objects",
                        type: "Notes",
                        notes: "Python supports object-oriented programming, which helps model real-world systems with classes and objects. This includes attributes, methods, constructors, and encapsulation."
                    },
                    {
                        title: "File Handling",
                        type: "Notes",
                        notes: "Programs often need to read or write files. Students learn open, read, write, append, and exception handling so applications can safely work with stored data."
                    },
                    {
                        title: "Error Handling",
                        type: "Notes",
                        notes: "Good programs handle errors gracefully. Students learn try/except blocks and debugging patterns so they can fix issues without crashing the application."
                    }
                ]
            }
        ]
    },
    {
        title: "Java Programming",
        category: "Programming",
        modules: [
            {
                title: "Module 1 - Java Fundamentals",
                lessons: [
                    {
                        title: "Java Basics",
                        type: "Notes",
                        notes: "Java is a strongly typed language used widely in backend systems and Android apps. Students learn variables, data types, operators, loops, conditions, and how Java programs are structured."
                    },
                    {
                        title: "Methods and Arrays",
                        type: "Notes",
                        notes: "Methods break the program into reusable components, while arrays allow storing multiple values in one structure. These concepts are used heavily in logic building and data organization."
                    },
                    {
                        title: "Input and Output",
                        type: "Notes",
                        notes: "Java programs often take user input and print output. Students should understand Scanner usage, string handling, and formatting output for easy-to-read console applications."
                    }
                ]
            },
            {
                title: "Module 2 - OOP in Java",
                lessons: [
                    {
                        title: "Classes and Objects",
                        type: "Notes",
                        notes: "Java follows object-oriented principles, so students learn how to create classes, objects, constructors, methods, and relationships between entities. OOP makes large codebases easier to manage."
                    },
                    {
                        title: "Inheritance",
                        type: "Notes",
                        notes: "Inheritance allows one class to inherit methods and fields from another. It reduces duplication and helps model hierarchical relationships like Student, Teacher, and Employee."
                    },
                    {
                        title: "Polymorphism",
                        type: "Notes",
                        notes: "Polymorphism lets one method behave differently depending on the object type. Students learn method overloading and overriding, which are important patterns in Java application design."
                    }
                ]
            },
            {
                title: "Module 3 - Collections and APIs",
                lessons: [
                    {
                        title: "ArrayList and HashMap",
                        type: "Notes",
                        notes: "Java collections are essential for managing data in applications. ArrayList stores ordered lists, while HashMap stores key-value pairs. These are used in many real-world solutions."
                    },
                    {
                        title: "Exception Handling",
                        type: "Notes",
                        notes: "Exception handling prevents a program from crashing due to unexpected errors. Students learn try, catch, finally blocks, and how to create meaningful error messages."
                    },
                    {
                        title: "Java APIs",
                        type: "Notes",
                        notes: "Java provides built-in APIs for strings, dates, files, and collections. Understanding the standard libraries helps students write cleaner and more efficient code in interviews and production projects."
                    }
                ]
            }
        ]
    },
    {
        title: "React.js Complete Course",
        category: "Web Development",
        modules: [
            {
                title: "Module 1 - React Fundamentals",
                lessons: [
                    {
                        title: "React Introduction",
                        type: "Notes",
                        notes: "React is a component-based library used to build modern frontends. It simplifies UI logic by letting developers describe what the interface should look like for a given state."
                    },
                    {
                        title: "JSX and Rendering",
                        type: "Notes",
                        notes: "JSX makes it easy to write HTML-like code inside JavaScript. Students learn how React renders elements and how updates happen when state changes."
                    },
                    {
                        title: "Props and Components",
                        type: "Notes",
                        notes: "Components accept props to display dynamic content. Reusable components are the main idea behind React development and help keep code organized."
                    }
                ]
            },
            {
                title: "Module 2 - State and Hooks",
                lessons: [
                    {
                        title: "useState Hook",
                        type: "Notes",
                        notes: "The useState hook lets components manage changing data. It is used for toggles, counters, form values, and UI states such as loading and errors."
                    },
                    {
                        title: "useEffect Hook",
                        type: "Notes",
                        notes: "useEffect handles side effects like API calls, timers, and subscriptions. Students learn how to trigger code at the correct time in the component lifecycle."
                    },
                    {
                        title: "Conditional Rendering",
                        type: "Notes",
                        notes: "React often shows different UI based on conditions. Learners create UI that reacts to user actions, data loading, or errors."
                    }
                ]
            },
            {
                title: "Module 3 - Routing and Forms",
                lessons: [
                    {
                        title: "React Router",
                        type: "Notes",
                        notes: "React Router allows multiple pages inside a single-page application. Students learn to navigate between routes, pass parameters, and handle protected screens."
                    },
                    {
                        title: "Controlled Forms",
                        type: "Notes",
                        notes: "Controlled components keep form values in state and update them as the user types. This pattern is used in login forms, search fields, and registration screens."
                    },
                    {
                        title: "Form Validation",
                        type: "Notes",
                        notes: "Validating user input prevents broken data and improves the user experience. Students should check required fields, email format, and password strength rules."
                    }
                ]
            }
        ]
    },
    {
        title: "Node.js & Express.js",
        category: "Backend Development",
        modules: [
            {
                title: "Module 1 - Node.js Basics",
                lessons: [
                    {
                        title: "What is Node.js",
                        type: "Notes",
                        notes: "Node.js allows JavaScript to run on the server and makes backend development possible with a single language stack. Students learn how the event loop and asynchronous model work."
                    },
                    {
                        title: "Modules and File System",
                        type: "Notes",
                        notes: "Node allows code reuse through modules and supports file operations using the fs module. Developers often use these features to read configs, logs, and local data files."
                    },
                    {
                        title: "NPM and Packages",
                        type: "Notes",
                        notes: "NPM is the package manager used in Node projects. It helps install libraries, manage versions, and organize dependencies. Understanding package.json is essential for real projects."
                    }
                ]
            },
            {
                title: "Module 2 - Express.js",
                lessons: [
                    {
                        title: "Creating APIs",
                        type: "Notes",
                        notes: "Express makes it easy to create routes and handle HTTP requests. Students learn how to respond to GET, POST, PUT, and DELETE requests in a clean and scalable manner."
                    },
                    {
                        title: "Middleware",
                        type: "Notes",
                        notes: "Middleware is code that runs between the request and response cycle. This is commonly used for logging, validation, authentication, and error handling."
                    },
                    {
                        title: "Request and Response Handling",
                        type: "Notes",
                        notes: "Understanding request params, body data, query strings, and status codes is crucial for building APIs. This teaches clean communication between the frontend and the backend."
                    }
                ]
            },
            {
                title: "Module 3 - Auth and Security",
                lessons: [
                    {
                        title: "JWT Authentication",
                        type: "Notes",
                        notes: "JWT is used to securely pass identity information between client and server. Students learn how tokens are created, stored, and verified to protect routes and restrict access."
                    },
                    {
                        title: "Protected Routes",
                        type: "Notes",
                        notes: "Protected routes allow only authenticated users to access certain pages or APIs. Middleware checks token validity before continuing, which is a standard security pattern in web apps."
                    },
                    {
                        title: "Environment Variables",
                        type: "Notes",
                        notes: "Sensitive values such as database URLs and secret keys should not be hardcoded. Environment variables keep config secure and make deployment easier across environments."
                    }
                ]
            }
        ]
    },
    {
        title: "Complete DSA Course",
        category: "Database",
        modules: [
            {
                title: "Module 1 - Problem Solving Core",
                lessons: [
                    {
                        title: "Time Complexity",
                        type: "Notes",
                        notes: "Time complexity helps evaluate how efficient an algorithm is. Students learn O(1), O(log n), O(n), and O(n log n) and how to choose better solutions for large inputs."
                    },
                    {
                        title: "Space Complexity",
                        type: "Notes",
                        notes: "Space complexity measures how much memory an algorithm uses. Understanding both time and space allows students to build more efficient solutions for real systems."
                    },
                    {
                        title: "Pattern Recognition",
                        type: "Notes",
                        notes: "Many interview problems reuse common patterns like sliding window, two pointers, hash maps, and recursion. Recognizing these patterns reduces confusion and speeds up problem solving."
                    }
                ]
            },
            {
                title: "Module 2 - Stack and Queue",
                lessons: [
                    {
                        title: "Stack Fundamentals",
                        type: "Notes",
                        notes: "A stack follows LIFO order and is used for backtracking, function calls, and expression evaluation. Students learn push, pop, and peek operations through practice problems."
                    },
                    {
                        title: "Queue Fundamentals",
                        type: "Notes",
                        notes: "A queue follows FIFO order and is used in scheduling and breadth-first traversal. Students compare it with stacks and learn how to implement queue operations efficiently."
                    },
                    {
                        title: "Monotonic Structures",
                        type: "Notes",
                        notes: "Monotonic stacks and queues are advanced patterns used to solve optimization problems efficiently. They are useful in next greater element, largest rectangle, and window-based challenges."
                    }
                ]
            },
            {
                title: "Module 3 - Recursion and Backtracking",
                lessons: [
                    {
                        title: "Recursion Basics",
                        type: "Notes",
                        notes: "Recursion allows solving a problem by reducing it into smaller versions of itself. Students should learn how recursion works, base cases, and stack behavior."
                    },
                    {
                        title: "Backtracking",
                        type: "Notes",
                        notes: "Backtracking explores possibilities and rolls back when a choice doesn't work. This technique is used in maze problems, permutations, and combinations."
                    },
                    {
                        title: "Divide and Conquer",
                        type: "Notes",
                        notes: "Divide and conquer splits a problem into smaller independent subproblems, solves each one, and combines the results. It is the idea behind merge sort and quicksort."
                    }
                ]
            }
        ]
    },
    {
        title: "AI & Generative AI for Beginners",
        category: "AI & Machine Learning",
        description: "Learn the fundamentals of AI, prompt engineering, and modern generative AI workflows used in real-world products and tools.",
        instructor: "AI Learning Lab",
        modules: [
            {
                title: "Module 1 - AI Foundations",
                lessons: [
                    {
                        title: "What is Artificial Intelligence",
                        type: "Notes",
                        notes: "Artificial Intelligence is the field of building systems that can reason, learn, and solve problems in ways similar to humans. Students begin with practical examples like recommendation systems, fraud detection, voice assistants, and smart search tools. A strong AI foundation requires understanding data, patterns, and decision-making. The key is not just coding, but learning how a system can improve by recognizing behavior from inputs."
                    },
                    {
                        title: "Machine Learning Basics",
                        type: "Notes",
                        notes: "Machine learning allows systems to improve with data instead of being hardcoded for every condition. Students learn how features, labels, pattern recognition, prediction, and accuracy all connect. In real life, a movie platform predicts what you may like based on past behavior, and spam filters identify unwanted messages by learning from examples. This is the core of intelligent systems."
                    },
                    {
                        title: "Generative AI Overview",
                        type: "Notes",
                        notes: "Generative AI creates text, code, images, and ideas based on large-scale patterns in training data. Unlike traditional software that follows fixed rules, generative AI can produce new outputs based on probability and context. Students should understand the difference between writing a direct logic rule and asking an AI model to generate a polished answer. This concept is central to modern productivity and product innovation."
                    }
                ]
            },
            {
                title: "Module 2 - Prompt Engineering",
                lessons: [
                    {
                        title: "Writing Better Prompts",
                        type: "Notes",
                        notes: "Prompt engineering is the skill of giving AI instructions that are clear, specific, and useful. A good prompt includes the role, objective, context, constraints, and desired format. Example: 'Act as a Python tutor for a beginner, explain lists with simple examples, and keep the answer under 200 words.' This teaches students how to shape AI output for practical outcomes."
                    },
                    {
                        title: "Use Cases in Study and Work",
                        type: "Notes",
                        notes: "AI helps students summarize lessons, explain difficult topics, generate sample code, revise faster, and organize ideas. In work life, people use AI to draft documents, generate designs, interpret data, and improve productivity. Students must learn to use AI as a support tool while still verifying facts, checking logic, and thinking critically. The real value comes from combining AI with human judgment."
                    },
                    {
                        title: "Prompt Patterns",
                        type: "Notes",
                        notes: "Common prompt patterns include role-based prompts, step-by-step instructions, comparison prompts, summarization prompts, and output formatting prompts. Students should learn to ask for structure, examples, and clarity. By practicing different prompt styles, they can improve the quality of AI answers and use the tool more effectively in both study and projects."
                    }
                ]
            },
            {
                title: "Module 3 - AI in Real Projects",
                lessons: [
                    {
                        title: "AI + Productivity Tools",
                        type: "Notes",
                        notes: "AI is used in spreadsheets, documentation tools, design apps, email writing, research, and coding workflows. Students can use AI to generate meeting notes, simplify research, create study questions, and build ideas quickly. The goal is to reduce repetitive work and increase quality. This makes AI a highly practical skill for modern digital careers."
                    },
                    {
                        title: "AI in Web and App Products",
                        type: "Notes",
                        notes: "Modern apps integrate AI into chat support, search, product recommendations, personalization, automation, and customer engagement. Students should understand how product teams connect AI APIs to databases, user interfaces, and real business logic. This teaches them that AI is rarely isolated—it works best when combined with real software systems and strong design thinking."
                    },
                    {
                        title: "Ethics and Responsible Use",
                        type: "Notes",
                        notes: "AI can sometimes give false information, produce biased outputs, or sound very confident even when wrong. Students must learn to validate answers, cross-check facts, and not rely blindly on AI. Responsible AI use is essential for trust, fairness, and good decision-making. This is one of the most important skills in the age of AI-powered tools."
                    }
                ]
            }
        ]
    },
    {
        title: "Cloud Computing & DevOps",
        category: "Cloud & DevOps",
        description: "Understand cloud infrastructure, deployment pipelines, and DevOps practices used by modern software teams and startups.",
        instructor: "Cloud Skills Academy",
        modules: [
            {
                title: "Module 1 - Cloud Basics",
                lessons: [
                    {
                        title: "What is Cloud Computing",
                        type: "Notes",
                        notes: "Cloud computing gives users access to virtualized computing resources such as servers, storage, databases, and networking over the internet. Instead of buying physical hardware, companies rent resources as needed. This reduces cost, increases flexibility, and makes it easier to scale applications when demand grows. Students should learn how cloud systems support real-time business operations and digital products."
                    },
                    {
                        title: "Infrastructure as Code",
                        type: "Notes",
                        notes: "Infrastructure as Code means defining servers, networking, and deployment settings using code files instead of manual steps. This approach makes environments consistent and repeatable. Students learn why automation reduces errors, saves time, and helps teams manage large-scale systems with less risk. It is one of the most important skills in modern DevOps workflows."
                    },
                    {
                        title: "Cloud Services Overview",
                        type: "Notes",
                        notes: "Cloud platforms offer compute, storage, monitoring, AI, database, and networking services. Students should understand common service categories such as virtual machines, managed databases, object storage, identity, and application deployment tools. Real-world applications depend on these services working together to remain fast, secure, and available."
                    }
                ]
            },
            {
                title: "Module 2 - DevOps Workflow",
                lessons: [
                    {
                        title: "CI/CD Basics",
                        type: "Notes",
                        notes: "Continuous Integration and Continuous Delivery automate code validation, testing, and deployment so teams can release updates faster and with fewer mistakes. Developers push code, the system runs checks, and if the changes pass, they are moved toward production. Students learn how this reduces manual errors and makes software delivery more predictable."
                    },
                    {
                        title: "Containers and Deployment",
                        type: "Notes",
                        notes: "Containers package an application and all of its dependencies so it behaves the same in development and production. This helps teams deploy software with consistency and portability. Students should understand the purpose of containerization, common deployment workflows, and how software becomes available to users in real systems."
                    },
                    {
                        title: "Monitoring and Scaling",
                        type: "Notes",
                        notes: "Monitoring tools collect logs, performance data, and health status so teams know when something is wrong. Scaling ensures that websites and apps keep working as traffic increases. Students learn why reliability, observability, and automatic scaling are essential for modern software products and startup environments."
                    }
                ]
            }
        ]
    },
    {
        title: "Cyber Security Essentials",
        category: "Security",
        description: "Learn the core ideas behind cybersecurity, online safety, secure coding, and common digital threats that students and companies face today.",
        instructor: "SecureFuture Academy",
        modules: [
            {
                title: "Module 1 - Threat Basics",
                lessons: [
                    {
                        title: "Cyber Security Fundamentals",
                        type: "Notes",
                        notes: "Cybersecurity is the practice of protecting systems, networks, and data from attacks. Students explore common threats such as phishing, malware, ransomware, social engineering, and weak password misuse. Security is not restricted to large companies—every online user and developer must practice safe digital habits. The goal is to prevent loss, protect trust, and maintain system reliability."
                    },
                    {
                        title: "Common Attack Types",
                        type: "Notes",
                        notes: "Attackers often target weak credentials, unpatched systems, open ports, insecure APIs, and user behavior. Students learn about phishing scams, malware distribution, credential stuffing, injection attacks, and social engineering. Recognizing attack patterns helps in prevention, and it teaches why security awareness matters in both personal and professional settings."
                    },
                    {
                        title: "Confidentiality and Privacy",
                        type: "Notes",
                        notes: "Protecting personal and business information requires understanding confidentiality, integrity, and availability. Confidentiality keeps secrets secure, integrity ensures data is not tampered with, and availability ensures services stay accessible. Students learn how these principles guide secure architecture and help maintain trust in digital systems."
                    }
                ]
            },
            {
                title: "Module 2 - Secure Practices",
                lessons: [
                    {
                        title: "Secure Passwords and MFA",
                        type: "Notes",
                        notes: "Strong passwords and multi-factor authentication create important layers of protection. Students learn why reusing the same password across accounts is dangerous, how password managers help, and why MFA reduces the risk of account takeover even when credentials are stolen. Security begins with habits, and good habits reduce the chance of major damage."
                    },
                    {
                        title: "Safe Coding Practices",
                        type: "Notes",
                        notes: "Secure coding means validating user input, handling errors carefully, avoiding hardcoded secrets, and never trusting external data blindly. Students learn to think like attackers and to protect application logic, payment flows, login systems, and files from misuse. This is especially important for web apps, APIs, and student projects."
                    },
                    {
                        title: "Security Mindset",
                        type: "Notes",
                        notes: "A good security mindset asks: what could go wrong, what data is sensitive, and how can we reduce risk? This perspective helps everyone from developers to students protect themselves online. By learning the basics early, users can avoid common mistakes, improve digital safety, and design systems that remain trustworthy in real-world usage."
                    }
                ]
            }
        ]
    },
    {
        title: "Data Analytics with Excel & SQL",
        category: "Data Science",
        description: "Learn how to use Excel, SQL, and real-world datasets to analyze trends, build insights, and make smarter decisions.",
        instructor: "Insight Analytics Studio",
        modules: [
            {
                title: "Module 1 - Data Thinking",
                lessons: [
                    {
                        title: "Understanding Data",
                        type: "Notes",
                        notes: "Data analytics starts with understanding what information is being measured, why it matters, and what decisions the data can support. Students learn to distinguish between raw numbers and meaningful insights. In real business situations, data can reveal trends, identify losses, and help teams make better decisions. The challenge is not just collecting data but asking the right questions."
                    },
                    {
                        title: "Excel for Analysis",
                        type: "Notes",
                        notes: "Excel is one of the easiest tools for learning analytics because it helps students explore data visually and logically. They use formulas, sorting, filtering, pivot tables, conditional formatting, and charts to summarize information. This is practical for sales reports, attendance tracking, student performance analysis, and daily business dashboards."
                    },
                    {
                        title: "Data Cleaning",
                        type: "Notes",
                        notes: "Clean data is critical because messy data leads to bad decisions. Students learn how to remove duplicates, fix missing values, standardize text, and prepare datasets for reporting. This step often takes more time than the analysis itself, but it makes the final results credible and useful."
                    }
                ]
            },
            {
                title: "Module 2 - SQL Essentials",
                lessons: [
                    {
                        title: "SELECT, WHERE, ORDER BY",
                        type: "Notes",
                        notes: "SQL helps students query databases and extract specific information efficiently. Basic commands like SELECT, WHERE, ORDER BY, and LIMIT are the foundation of data analysis. Students learn how to filter records, sort results, and fetch only the information relevant to a business question or research problem."
                    },
                    {
                        title: "Joins and Relationships",
                        type: "Notes",
                        notes: "Real datasets are often split across multiple tables. Joins combine data from related tables so students can answer deeper questions. For example, they can link customer information with orders, students with attendance records, or products with sales performance. Understanding relationships is essential for using databases in real systems."
                    },
                    {
                        title: "Group By and Reporting",
                        type: "Notes",
                        notes: "Grouping and aggregation allow students to summarize large datasets by category, region, month, or status. SQL functions like COUNT, SUM, AVG, MIN, and MAX make reporting practical and useful. This is where students begin seeing how data transforms into dashboards, KPI summaries, and business insights."
                    }
                ]
            }
        ]
    },
    {
        title: "UI/UX Design Fundamentals",
        category: "Design",
        description: "Build user-centered interfaces with design thinking, wireframes, color systems, and practical UX principles used in modern apps.",
        instructor: "DesignFlow Studio",
        modules: [
            {
                title: "Module 1 - Design Foundations",
                lessons: [
                    {
                        title: "What is UX and UI",
                        type: "Notes",
                        notes: "UI focuses on the visual interface and interactive details, while UX focuses on the full experience a person has while using a product. Students must understand both to build useful and polished digital experiences. A product can look attractive but still fail if it is confusing, slow, or frustrating to use. Good design balances appearance with understanding."
                    },
                    {
                        title: "User Needs and Research",
                        type: "Notes",
                        notes: "Great design begins by understanding the user. Students learn to identify frustrations, goals, tasks, and decision-making patterns before creating screens or features. Research may include interviews, feedback, observation, and testing. This helps product teams build solutions that actually solve real problems instead of guessing."
                    },
                    {
                        title: "Wireframes and Layout",
                        type: "Notes",
                        notes: "Wireframes are low-detail layouts that show structure before visual styling. Students learn how to organize content, create hierarchy, align elements, and decide where users should focus first. A clear layout reduces confusion and makes the product easier to navigate. This is the foundation of strong product design."
                    }
                ]
            },
            {
                title: "Module 2 - Visual Design",
                lessons: [
                    {
                        title: "Colors, Fonts, and Consistency",
                        type: "Notes",
                        notes: "Strong design systems use consistent color, spacing, buttons, and typography to create trust and clarity. Students learn how colors communicate mood, how text hierarchy guides attention, and how consistency makes interfaces more professional. A good UI should feel coherent across all screens and help users understand what matters first."
                    },
                    {
                        title: "Interaction Design",
                        type: "Notes",
                        notes: "Interaction design focuses on how users complete actions within a product. Students learn about buttons, hover states, feedback, navigation, forms, and transitions. Small improvements in interaction design can create a much smoother experience and reduce user frustration."
                    },
                    {
                        title: "Prototype Thinking",
                        type: "Notes",
                        notes: "Prototyping helps designers test ideas before building the final product. Students create simple clickable mockups and gather feedback early. This saves time, reveals gaps in flow, and helps teams improve usability with less rework. It is a practical skill used heavily in real digital product teams."
                    }
                ]
            }
        ]
    }
];

const expandedCourseSeeds = courseSeeds.map((course) => ({
    ...course,
    modules: (course.modules || []).map(expandModule)
}));

async function seedCourseContent() {
    try {
        await mongoose.connect(process.env.DB_URL);

        let created = 0;
        let updated = 0;

        for (const seed of expandedCourseSeeds) {
            const course = await Course.findOne({
                title: seed.title,
                category: seed.category
            });

            if (!course) {
                const newCourse = await Course.create({
                    title: seed.title,
                    description: seed.description || "A practical and popular student learning course.",
                    instructor: seed.instructor || "SkillForge",
                    price: 0,
                    category: seed.category,
                    thumbnail: seed.thumbnail || getCourseThumbnail(seed.title),
                    modules: seed.modules || []
                });

                created += 1;
                console.log(`Created: ${newCourse.title} (${newCourse.category})`);
                continue;
            }

            course.description = seed.description || course.description;
            course.instructor = seed.instructor || course.instructor;
            course.category = seed.category || course.category;
            course.thumbnail = seed.thumbnail || course.thumbnail || getCourseThumbnail(seed.title);
            course.modules = seed.modules || course.modules;
            await course.save();
            updated += 1;

            console.log(`Updated: ${course.title} (${course.category})`);
        }

        console.log(`\nTotal created: ${created}`);
        console.log(`Total updated: ${updated}`);
        process.exit(0);
    } catch (error) {
        console.error("Seed error:", error);
        process.exit(1);
    }
}

seedCourseContent();
