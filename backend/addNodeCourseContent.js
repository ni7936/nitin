import mongoose from "mongoose";
import dotenv from "dotenv";
import Course from "./models/Course.js";

dotenv.config();

const courseId = "6a8ffdbb6b58298fb3e80904";

const modules = [
    {
        title: "Module 1 — Node.js Fundamentals",
        lessons: [
            {
                title: "What is Node.js and how it works",
                type: "Notes",
                duration: "12 min",
                notes: "Node.js is a JavaScript runtime built on Chrome's V8 engine. It allows developers to run JavaScript outside the browser, mainly for servers, APIs, scripting, and automation. Node.js uses an event-driven, non-blocking I/O model, which makes it fast and efficient for real-time applications. In this lesson, you learn the difference between client-side JavaScript and server-side JavaScript, and why Node.js is widely used for backend development."
            },
            {
                title: "Installing Node.js and NPM",
                type: "Notes",
                duration: "15 min",
                notes: "To start with Node.js, you need to install the Node.js runtime and NPM package manager. NPM helps you install dependencies, initialize projects, and manage scripts. You will learn how to check versions using node -v and npm -v, create a package.json file, and install packages like express, mongoose, and dotenv. This is the foundation for every backend project."
            },
            {
                title: "Your first Node.js app",
                type: "Video",
                duration: "18 min",
                notes: "A basic Node.js app starts with a file like app.js and runs using the node command. You can create a simple HTTP server that listens on a port and returns responses. This lesson teaches how to create a server, configure ports, and respond to requests. Understanding this process is the first step toward building APIs and full-stack applications."
            },
            {
                title: "File system and modules",
                type: "Notes",
                duration: "20 min",
                notes: "Node.js gives access to built-in modules like fs, path, http, and os. These modules let you work with files, directories, request handling, and system information. You also learn how to create reusable code using CommonJS or ES modules. This helps you organize your application into clean, maintainable files used in real projects."
            }
        ]
    },
    {
        title: "Module 2 — Building REST APIs",
        lessons: [
            {
                title: "Creating an HTTP server",
                type: "Notes",
                duration: "16 min",
                notes: "A REST API is a set of routes that receive requests and return responses. In Node.js, you can create HTTP servers from scratch using the http module, but in real projects Express.js is commonly used. The server listens for requests, parses data, invokes handlers, and returns JSON responses. This makes your application accessible to frontend clients and mobile apps."
            },
            {
                title: "Routes and controllers",
                type: "Notes",
                duration: "18 min",
                notes: "Routes define the URLs your application exposes, while controllers contain the logic that handles each route. A well-organized project separates route definitions from business logic so the code remains clean and scalable. The lesson explains request methods like GET, POST, PUT, and DELETE, and how each is mapped to operations in your app."
            },
            {
                title: "Middleware and validation",
                type: "Project",
                duration: "22 min",
                notes: "Middleware sits between the request and response cycle and can execute code like logging, authentication, data validation, error handling, and request parsing. In Express, middleware helps ensure the app behaves correctly and consistently. You learn why validation and middleware are important when building real-world APIs and how they help prevent invalid requests and security issues."
            },
            {
                title: "JSON responses and API design",
                type: "Notes",
                duration: "14 min",
                notes: "Good API design includes consistent JSON responses, proper status codes, and clear error messages. The lesson covers meaningful responses such as 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, and 500 Internal Server Error. You also learn how to structure data for frontend use and keep the API predictable for consumers."
            }
        ]
    },
    {
        title: "Module 3 — Databases and Authentication",
        lessons: [
            {
                title: "MongoDB and Mongoose basics",
                type: "Notes",
                duration: "20 min",
                notes: "MongoDB is a NoSQL database commonly used in Node.js applications because it stores data in flexible JSON-like documents. Mongoose provides a schema-based layer that makes it easier to define models, validation, and query logic. This lesson introduces the document model, database connectivity, collections, and how backend data is structured in real projects."
            },
            {
                title: "CRUD operations",
                type: "Video",
                duration: "26 min",
                notes: "CRUD stands for Create, Read, Update, and Delete. In a backend application, these operations map directly to POST, GET, PUT, and DELETE endpoints. You learn how to save records, fetch them, update them, and remove them using MongoDB queries. CRUD is the heart of most database-backed applications such as LMS platforms, e-commerce systems, and dashboards."
            },
            {
                title: "User authentication with JWT",
                type: "Notes",
                duration: "24 min",
                notes: "Authentication confirms who a user is, while authorization checks what they are allowed to do. JWT (JSON Web Token) is a common way to secure APIs. In this lesson, you learn how to create tokens at login, attach them in requests, and verify them in middleware to protect routes. This is essential for student and admin flows in learning applications."
            },
            {
                title: "Environment variables and security",
                type: "Notes",
                duration: "15 min",
                notes: "Sensitive information such as database URLs, API keys, and secret tokens should never be hardcoded in source files. The dotenv package lets you keep configuration values in a .env file and load them into your app safely. This lesson explains secure configuration setup, variable names, and best practices for protecting application secrets in development and production."
            }
        ]
    },
    {
        title: "Module 4 — Deployment and Real Projects",
        lessons: [
            {
                title: "Error handling and debugging",
                type: "Notes",
                duration: "18 min",
                notes: "Production-ready applications must handle errors gracefully. This includes validating input, catching async failures, logging meaningful errors, and returning useful messages to the client. Debugging techniques like console logs, middleware error handlers, and stack traces help locate issues quickly and improve application reliability."
            },
            {
                title: "Project structure for scalable apps",
                type: "Project",
                duration: "25 min",
                notes: "A scalable Node.js application organizes files into folders such as controllers, models, routes, middleware, and services. This structure separates responsibilities and keeps code easier to maintain as the project grows. You learn how to create clean architecture, avoid duplication, and make your codebase easier for teams to work with."
            },
            {
                title: "Deploying to production",
                type: "Video",
                duration: "20 min",
                notes: "Once your app is ready, you deploy it to a hosting platform or server so users can access it. Common deployment steps include setting environment variables, configuring ports, running build commands, and ensuring database connectivity. This lesson introduces deployment concepts such as production mode, server management, and monitoring so the application remains live and stable."
            },
            {
                title: "Capstone project review",
                type: "Notes",
                duration: "16 min",
                notes: "The capstone review connects all concepts together: setting up a server, building APIs, connecting to a database, protecting routes, and deploying the app. You revisit the flow of a complete project and learn how to turn your code into a polished application that solves a business problem. This final lesson prepares you to build your own real-world Node.js projects confidently."
            }
        ]
    }
];

async function addCourseContent() {
    try {
        await mongoose.connect(process.env.DB_URL);

        console.log("MongoDB Connected ✅");

        const course = await Course.findById(courseId);

        if (!course) {
            console.log("Course not found ❌");
            process.exit(1);
        }

        course.modules = modules;
        await course.save();

        console.log("Course content added successfully ✅");
        console.log("Course:", course.title);
        console.log("Modules:", course.modules.length);
        console.log("Lessons:", course.modules.reduce((sum, module) => sum + module.lessons.length, 0));

        process.exit(0);

    } catch (error) {
        console.log("ERROR ❌");
        console.log(error);
        process.exit(1);
    }
}

addCourseContent();