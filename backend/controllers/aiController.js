import dotenv from "dotenv";

dotenv.config();

import OpenAI from "openai";
import Course from "../models/Course.js";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY?.trim();
const hasValidOpenAIKey = Boolean(OPENAI_API_KEY) && !OPENAI_API_KEY.includes("YOUR_") && !OPENAI_API_KEY.includes("your_");
const openai = hasValidOpenAIKey ? new OpenAI({ apiKey: OPENAI_API_KEY }) : null;

const normalizeText = (value) => (value || "").trim();

export const buildGeneralTutorAnswer = ({ question }) => {
    const cleanQuestion = normalizeText(question).toLowerCase();
    const isHindi = /\b(kya|kya|kaisa|samjha|hindi|hai|ho|kaise|aur|batao|explain|nhi|koi|mujhe)\b/.test(cleanQuestion) || /[\u0900-\u097F]/.test(question);

    if (cleanQuestion.includes("javascript") || cleanQuestion.includes("js")) {
        return isHindi
            ? "JavaScript ek programming language hai jo websites ko interactive banane ke liye use hoti hai. Isse button click, form validation, animation, aur dynamic content manage kiya jaata hai. Example: const greet = () => alert('Hello');. Yani JavaScript se webpage alive aur smart ban jaati hai."
            : "JavaScript is a programming language used to add interactivity to websites. It helps with buttons, forms, animations, and logic. Example: const greet = () => alert('Hello');. In short, JavaScript makes web pages dynamic and interactive.";
    }

    if (cleanQuestion.includes("react")) {
        return isHindi
            ? "React ek JavaScript library hai jo user interface banane ke liye use hoti hai. Isse UI ko components me divide kiya jaata hai, jaise navbar, card, button, etc. Iska main benefit hai reusable code aur fast updates. Example: ek page ke alag-alag parts ko alag components bana kar manage kiya jaata hai."
            : "React is a JavaScript library used to build user interfaces. It helps create reusable UI components, manage state, and build modern web apps efficiently. A simple idea is to break your page into small components like navbar, card, and button.";
    }

    if (cleanQuestion.includes("python")) {
        return isHindi
            ? "Python ek beginner-friendly programming language hai. Iska use automation, web apps, data analysis, AI, aur scripting me hota hai. Syntax simple hota hai, isliye naye learners ke liye easy hai. Example: print('Hello, world!') output me message dikhata hai."
            : "Python is a beginner-friendly programming language used for automation, web apps, data analysis, and AI. It is easy to read because its syntax is simple and clean. Example: print('Hello, world!') prints a message to the screen.";
    }

    if (cleanQuestion.includes("node") || cleanQuestion.includes("backend") || cleanQuestion.includes("api")) {
        return isHindi
            ? "Node.js server-side JavaScript run karne ke liye use hota hai. Isse backend logic, APIs, database requests, aur login/auth systems banane me help milti hai. Frontend screen dikhata hai, backend data aur logic ko handle karta hai."
            : "Node.js lets you run JavaScript on the server side. It is commonly used to build APIs, handle database requests, and create backend logic for websites and apps. In a full stack app, frontend handles the screen and backend handles data and logic.";
    }

    if (cleanQuestion.includes("dsa") || cleanQuestion.includes("data structure") || cleanQuestion.includes("algorithm") || cleanQuestion.includes("array") || cleanQuestion.includes("loop")) {
        return isHindi
            ? "DSA ka matlab Data Structures aur Algorithms hota hai. Isse data ko efficiently store aur access karna seekha jaata hai, aur problems ko smart way me solve karna. Example: array fast access ke liye use hota hai, queue aur stack ordered processing ke liye."
            : "DSA means Data Structures and Algorithms. It teaches how to store data efficiently and solve problems in a smart way. For example, arrays help with fast access, while stacks and queues help with ordered processing.";
    }

    if (cleanQuestion.includes("mern")) {
        return isHindi
            ? "MERN ek full stack web development stack hai jisme MongoDB, Express, React, aur Node.js hote hain. Frontend React se banata hai, backend Node.js/Express se, aur database MongoDB me store hota hai. Isse modern web apps build kiye jaate hain."
            : "MERN is a full stack web development stack made of MongoDB, Express, React, and Node.js. It is used to build modern web apps where the frontend is React, the backend is Node.js/Express, and MongoDB stores the data.";
    }

    if (cleanQuestion.includes("html") || cleanQuestion.includes("css") || cleanQuestion.includes("frontend")) {
        return isHindi
            ? "HTML webpage ka structure banata hai aur CSS usko style aur design deta hai. HTML headings, paragraphs, buttons, aur layout create karta hai. CSS colors, spacing, fonts, aur responsive design add karta hai, taaki website different screens par achhi dikhai de."
            : "HTML structures the content of a webpage, while CSS styles it. HTML creates headings, paragraphs, buttons, and layouts. CSS adds colors, spacing, fonts, and responsiveness so the website looks good on all devices.";
    }

    if (cleanQuestion.includes("database") || cleanQuestion.includes("mongodb") || cleanQuestion.includes("sql")) {
        return isHindi
            ? "Database ka kaam data ko store aur manage karna hota hai. MongoDB ek NoSQL database hai jo JSON-like documents store karta hai. Isse app data ko persistent tarike se save karna easy ho jata hai."
            : "A database stores and manages data for applications. MongoDB is a NoSQL database that stores data in document-like structures, which is easy for modern web apps and APIs to use.";
    }

    if (cleanQuestion.includes("hook") || cleanQuestion.includes("useeffect") || cleanQuestion.includes("usestate")) {
        return isHindi
            ? "Hooks React ke powerful features hain jo functional components me state aur lifecycle behavior add karte hain. useState state manage karta hai, aur useEffect side effects jaise API call ya timer ke liye use hota hai. Simple language me: hooks component ko smart aur dynamic banate hain."
            : "Hooks are powerful React features that let functional components manage state and lifecycle behavior. useState handles state, while useEffect is used for side effects like API calls or timers. In simple terms, hooks make components smarter and more dynamic.";
    }

    if (cleanQuestion.includes("what is") || cleanQuestion.includes("define") || cleanQuestion.includes("explain") || cleanQuestion.includes("kya hai") || cleanQuestion.includes("samjhao") || cleanQuestion.includes("batao")) {
        return isHindi
            ? "Simple tareeke se samjho: pehle is concept ka basic idea samjho, uske baad ek real-life example dekho, aur phir usko apni zubani explain karne ki koshish karo. Jab aap ek idea ko example ke sath samjhte ho, tab yaad rakhna aur apply karna easy ho jata hai."
            : "A simple way to understand this topic is to focus on three things: what it is, why it is used, and one example. Start by learning the basic idea, then connect it with a real-world example so the concept becomes easy to remember.";
    }

    if (isHindi) {
        return "Aapke sawal ka simple answer yeh hai ki concept ko step by step samjho: first basic idea, then use-case, then example. Agar coding topic hai, code ko ek small example ke sath samjho aur phir apni language me explain karo. Isse concept clear aur yaad rahne wala banta hai.";
    }

    return "Here is a simple learning approach: first understand the main idea, then look at one practical example, and finally try to explain it in your own words. This makes concepts easier to remember and helps you apply them in real projects and problems.";
};

export const buildTutorAnswerFromContext = ({
    courseTitle,
    courseDescription,
    moduleTitle,
    lessonTitle,
    lessonNotes,
    question
}) => {
    const cleanQuestion = normalizeText(question).toLowerCase();
    const safeCourseTitle = normalizeText(courseTitle) || "this course";
    const safeModuleTitle = normalizeText(moduleTitle) || "the lesson";
    const safeLessonTitle = normalizeText(lessonTitle) || "this lesson";
    const safeNotes = normalizeText(lessonNotes) || "Use the course materials to review the key idea carefully.";

    const baseAnswer = `From ${safeCourseTitle}, in ${safeModuleTitle}, the main idea of ${safeLessonTitle} is that ${safeNotes}.`;

    if (cleanQuestion.includes("difference") || cleanQuestion.includes("vs") || cleanQuestion.includes("between")) {
        return `${baseAnswer}\n\nA simple way to think about it: compare the concept, then focus on the key difference in behavior, purpose, and when to use it. In practice, choose the option that matches your goal and the data you are working with.`;
    }

    if (cleanQuestion.includes("how") || cleanQuestion.includes("explain") || cleanQuestion.includes("what")) {
        return `${baseAnswer}\n\nThink of it this way: start with the basic idea, then connect it to a small real example. If you are still unsure, read the lesson again and try to explain it in your own words using one example.`;
    }

    if (cleanQuestion.includes("why")) {
        return `${baseAnswer}\n\nThe reason is simple: this concept exists to solve a real problem in learning and coding. Focus on the problem it solves, the benefit it gives, and the situation where it is useful.`;
    }

    if (cleanQuestion.includes("example") || cleanQuestion.includes("code") || cleanQuestion.includes("program")) {
        return `${baseAnswer}\n\nExample: try a small practical exercise using the lesson concept, then test it step by step. If it works, explain each step in plain language so the logic is easy to remember.`;
    }

    return `${baseAnswer}\n\nTo understand it better, review the lesson notes, identify the main rule, and then explain it in your own words using one short example.`;
};

export const askAI = async (req, res) => {
    try {
        const {
            courseId,
            moduleId,
            lessonId,
            question
        } = req.body;

        if (!question || !question.trim()) {
            return res.status(400).json({
                message: "Question is required"
            });
        }

        let course = null;
        let currentModule = null;
        let currentLesson = null;

        if (courseId) {
            course = await Course.findById(courseId);

            if (!course) {
                return res.status(404).json({
                    message: "Course not found"
                });
            }

            if (moduleId && course.modules) {
                currentModule = course.modules.id(moduleId);
            }

            if (currentModule && lessonId) {
                currentLesson = currentModule.lessons.id(lessonId);
            }
        }

        const courseContext = course ? {
            courseTitle: course.title,
            courseDescription: course.description,
            moduleTitle: currentModule?.title || "General Topics",
            lessonTitle: currentLesson?.title || "Current Lesson",
            lessonNotes: currentLesson?.notes || course.description || "Review the lesson notes and examples.",
            question
        } : null;

        const fallbackAnswer = courseContext
            ? buildTutorAnswerFromContext(courseContext)
            : buildGeneralTutorAnswer({ question });

        if (!hasValidOpenAIKey || !openai) {
            return res.status(200).json({
                message: course ? "AI response generated using local course tutor" : "AI response generated using general tutor",
                answer: fallbackAnswer
            });
        }

        const input = course ? `
Course:
${course.title}

Description:
${course.description}

Category:
${course.category}

Module:
${currentModule ? currentModule.title : "Not specified"}

Lesson:
${currentLesson ? currentLesson.title : "Not specified"}

Lesson Notes:
${currentLesson?.notes || "No lesson notes available"}

Student Question:
${question}
` : `
Student Question:
${question}
`;

        const instructions = `
You are AI Learn Tutor.

You help students understand their course and clear their doubts.

Explain everything in simple language.

If the student asks in Hindi or Hinglish,
answer in Hindi/Hinglish.

If the student asks in English,
answer in English.

Give examples when useful.

For programming questions,
give simple practical examples.

Use the provided course and lesson
information as context when available.
`;

        try {
            const response = await openai.responses.create({
                model: process.env.OPENAI_MODEL || "gpt-4o-mini",
                instructions: instructions,
                input: input
            });

            const answer = response?.output_text || response?.output?.[0]?.content?.[0]?.text || fallbackAnswer;

            return res.status(200).json({
                message: course ? "AI response generated" : "AI response generated for general question",
                answer
            });
        } catch (openAiError) {
            console.log("OpenAI ERROR, using fallback:", openAiError?.message || openAiError);

            return res.status(200).json({
                message: course ? "AI response generated using local course tutor" : "AI response generated using general tutor",
                answer: fallbackAnswer
            });
        }

    } catch (error) {
        console.log("AI ERROR:", error);

        return res.status(500).json({
            message: "AI response failed",
            error: error.message
        });
    }
};