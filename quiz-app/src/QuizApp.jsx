 import React, { useState, useEffect, useCallback } from 'react';

// Comprehensive MERN Stack Questions (60 Total)
const questionsData = [
  { id: 1, question: "In React, what is the primary purpose of the 'useEffect' hook?", options: ["To manage local state", "To handle side effects", "To optimize performance", "To style components"], answer: "To handle side effects" },
  { id: 2, question: "Which command is used to create a new Express application?", options: ["npm init express", "express-generator", "npx express-app", "node new express"], answer: "express-generator" },
  { id: 3, question: "In MongoDB, what represents a 'row' in a relational database?", options: ["Collection", "Field", "Document", "Schema"], answer: "Document" },
  { id: 4, question: "What does 'MERN' stand for?", options: ["MySQL, Express, React, Node", "MongoDB, Express, React, Node", "MongoDB, Ember, React, Node", "MongoDB, Express, Ruby, Node"], answer: "MongoDB, Express, React, Node" },
  { id: 5, question: "Which HTTP method is typically used to update data in a REST API?", options: ["GET", "POST", "PUT/PATCH", "DELETE"], answer: "PUT/PATCH" },
  { id: 6, question: "What is the default port for a Node.js server?", options: ["8080", "3000", "5000", "No default port"], answer: "No default port" },
  { id: 7, question: "In React, how do you pass data from a parent to a child component?", options: ["Via State", "Via Props", "Via Context", "Via Redux"], answer: "Via Props" },
  { id: 8, question: "Which MongoDB operator is used for 'greater than' queries?", options: ["$gt", "$gte", "$more", "$above"], answer: "$gt" },
  { id: 9, question: "What middleware is commonly used to parse JSON bodies in Express?", options: ["cors", "express.json()", "cookie-parser", "helmet"], answer: "express.json()" },
  { id: 10, question: "In Node.js, what does 'NPM' stand for?", options: ["Node Project Manager", "Node Package Modifier", "Node Package Manager", "New Project Manager"], answer: "Node Package Manager" },
  // Adding more questions to fill the 60 count...
  { id: 11, question: "What is the Virtual DOM in React?", options: ["A direct copy of the HTML", "A lightweight representation of the real DOM", "A server-side rendering tool", "A database for React state"], answer: "A lightweight representation of the real DOM" },
  { id: 12, question: "Which function is used to connect MongoDB using Mongoose?", options: ["mongoose.open()", "mongoose.start()", "mongoose.connect()", "mongoose.init()"], answer: "mongoose.connect()" },
  { id: 13, question: "What is the purpose of 'res.send()' in Express?", options: ["To send a request", "To end the request-response cycle", "To save to database", "To redirect to a new URL"], answer: "To end the request-response cycle" },
  { id: 14, question: "What hook would you use to store a reference to a DOM element?", options: ["useState", "useMemo", "useRef", "useCallback"], answer: "useRef" },
  { id: 15, question: "In Node.js, which module is used to handle file paths?", options: ["fs", "path", "os", "http"], answer: "path" },
  { id: 16, question: "What is a 'JWT' used for in MERN apps?", options: ["Database indexing", "Authentication & Authorization", "UI styling", "State management"], answer: "Authentication & Authorization" },
  { id: 17, question: "Which property is used to define the unique ID in MongoDB documents?", options: ["_id", "id", "uuid", "key"], answer: "_id" },
  { id: 18, question: "What is 'CORS'?", options: ["A styling framework", "Cross-Origin Resource Sharing", "A database query language", "A React state management tool"], answer: "Cross-Origin Resource Sharing" },
  { id: 19, question: "In React, what is 'Lifting State Up'?", options: ["Moving state to a child", "Moving state to a parent", "Deleting state", "Syncing state with LocalStorage"], answer: "Moving state to a parent" },
  { id: 20, question: "Which Node.js keyword is used to import a module?", options: ["import", "require", "get", "fetch"], answer: "require" },
  { id: 21, question: "What does 'JSX' stand for?", options: ["JavaScript XML", "Java Syntax Extension", "JSON XML", "JavaScript Xerox"], answer: "JavaScript XML" },
  { id: 22, question: "What is the purpose of Mongoose schemas?", options: ["To speed up queries", "To define the structure of documents", "To connect to Express", "To render UI"], answer: "To define the structure of documents" },
  { id: 23, question: "Which Express method handles all HTTP verbs for a route?", options: ["app.all()", "app.use()", "app.get()", "app.post()"], answer: "app.all()" },
  { id: 24, question: "What is 'Prop Drilling'?", options: ["Passing props through many levels", "Using Redux", "Fetching data", "State optimization"], answer: "Passing props through many levels" },
  { id: 25, question: "Which command installs all dependencies in a package.json?", options: ["npm start", "npm get", "npm install", "node install"], answer: "npm install" },
  { id: 26, question: "What is the 'package.json' file?", options: ["A CSS file", "The entry point of React", "Metadata about the project", "A database configuration"], answer: "Metadata about the project" },
  { id: 27, question: "Which hook is best for performance optimization by memoizing values?", options: ["useState", "useMemo", "useLayoutEffect", "useReducer"], answer: "useMemo" },
  { id: 28, question: "How do you create a secret environment variable in Node?", options: ["Using a .env file", "Hardcoding it", "In package.json", "In CSS"], answer: "Using a .env file" },
  { id: 29, question: "What is 'Babel' in the context of React?", options: ["A compiler", "A database", "A testing tool", "A CSS framework"], answer: "A compiler" },
  { id: 30, question: "In MongoDB, what is an 'Index'?", options: ["A UI element", "A data structure for faster searching", "A primary key", "A backup"], answer: "A data structure for faster searching" },
  { id: 31, question: "What does 'require('express')()' return?", options: ["A string", "A database connection", "An Express application object", "An array"], answer: "An Express application object" },
  { id: 32, question: "Which React hook is an alternative to 'useState' for complex logic?", options: ["useReducer", "useContext", "useEffect", "useCallback"], answer: "useReducer" },
  { id: 33, question: "What is 'Event Bubbling'?", options: ["Event firing from child to parent", "Event firing from parent to child", "Deleting an event", "Refreshing the page"], answer: "Event firing from child to parent" },
  { id: 34, question: "What is the purpose of 'Nodemon'?", options: ["To secure Node", "To auto-restart server on changes", "To manage databases", "To bundle React"], answer: "To auto-restart server on changes" },
  { id: 35, question: "How do you define a route parameter in Express?", options: ["/user/:id", "/user/id", "/user?id", "/user#id"], answer: "/user/:id" },
  { id: 36, question: "What is 'Redux' primarily used for?", options: ["Routing", "Styling", "Global State Management", "Database connection"], answer: "Global State Management" },
  { id: 37, question: "What is the 'callback' function in Node.js?", options: ["A function passed as an argument", "A timer", "An error message", "A styling rule"], answer: "A function passed as an argument" },
  { id: 38, question: "Which HTTP status code means 'Not Found'?", options: ["200", "404", "500", "403"], answer: "404" },
  { id: 39, question: "Which React Hook would you use for a global theme?", options: ["useState", "useContext", "useEffect", "useRef"], answer: "useContext" },
  { id: 40, question: "What is 'Mongoose'?", options: ["A React library", "An ODM for MongoDB", "An IDE", "A deployment tool"], answer: "An ODM for MongoDB" },
  { id: 41, question: "How do you export a module in ES6?", options: ["module.exports", "export default", "send export", "return"], answer: "export default" },
  { id: 42, question: "What is 'Hydration' in Next.js/React?", options: ["Adding interactivity to static HTML", "Downloading images", "Connecting to DB", "Deleting cache"], answer: "Adding interactivity to static HTML" },
  { id: 43, question: "What is 'Non-blocking I/O' in Node.js?", options: ["Blocking execution", "Executing multiple tasks without waiting", "A type of UI", "A database engine"], answer: "Executing multiple tasks without waiting" },
  { id: 44, question: "Which React lifecycle method is similar to useEffect?", options: ["componentDidMount", "render", "constructor", "getDerivedStateFromProps"], answer: "componentDidMount" },
  { id: 45, question: "What is a 'Promise' in JavaScript?", options: ["An object representing future completion", "A strict rule", "A UI component", "A variable type"], answer: "An object representing future completion" },
  { id: 46, question: "What does 'API' stand for?", options: ["Application Programming Interface", "App Project Interface", "Automated Program Index", "Advanced Power Interface"], answer: "Application Programming Interface" },
  { id: 47, question: "What is 'Async/Await'?", options: ["A way to write synchronous code", "Syntactic sugar for Promises", "A React hook", "A CSS property"], answer: "Syntactic sugar for Promises" },
  { id: 48, question: "Which MongoDB method finds multiple documents?", options: ["find()", "findOne()", "get()", "search()"], answer: "find()" },
  { id: 49, question: "What is 'Strict Mode' in React?", options: ["A performance tool", "A wrapper for finding potential problems", "A database mode", "A CSS reset"], answer: "A wrapper for finding potential problems" },
  { id: 50, question: "In Express, what is 'next()' used for?", options: ["To finish the response", "To call the next middleware", "To restart the server", "To log errors"], answer: "To call the next middleware" },
  { id: 51, question: "What is 'Server-Side Rendering' (SSR)?", options: ["Rendering HTML on the server", "Rendering HTML in the browser", "Using MongoDB", "A CSS trick"], answer: "Rendering HTML on the server" },
  { id: 52, question: "What is the 'Spread Operator'?", options: ["...", "===", "&&", "||"], answer: "..." },
  { id: 53, question: "What is 'Semantic HTML'?", options: ["Meaningful tags (e.g. <header>)", "Fast HTML", "Hidden HTML", "Old HTML"], answer: "Meaningful tags (e.g. <header>)" },
  { id: 54, question: "What does 'npm audit' do?", options: ["Checks for vulnerabilities", "Starts the server", "Deletes node_modules", "Updates React"], answer: "Checks for vulnerabilities" },
  { id: 55, question: "What is 'Grid' in CSS?", options: ["A 2D layout system", "A 1D layout system", "A database", "A React hook"], answer: "A 2D layout system" },
  { id: 56, question: "Which hook is used to handle input focus in React?", options: ["useRef", "useState", "useEffect", "useFocus"], answer: "useRef" },
  { id: 57, question: "In Node, what is 'process.env'?", options: ["Environment variables", "A function", "A database link", "A styling file"], answer: "Environment variables" },
  { id: 58, question: "What is 'Middleware'?", options: ["Code between request and response", "The database", "The frontend", "The user"], answer: "Code between request and response" },
  { id: 59, question: "What is 'Single Page Application' (SPA)?", options: ["App that doesn't reload page", "App with only one file", "A static website", "A mobile app"], answer: "App that doesn't reload page" },
  { id: 60, question: "Which command creates a production build of a React app?", options: ["npm build", "npm run build", "node build", "npm start"], answer: "npm run build" },
];

const QuizApp = () => {
  const [currentStep, setCurrentStep] = useState('start');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);

  const handleSubmit = useCallback(() => {
    setEndTime(new Date());
    setCurrentStep('result');
  }, []);

  useEffect(() => {
    let timer;
    if (currentStep === 'quiz' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && currentStep === 'quiz') {
      handleSubmit();
    }
    return () => clearInterval(timer);
  }, [currentStep, timeLeft, handleSubmit]);

  const startQuiz = () => {
    setStartTime(new Date());
    setCurrentStep('quiz');
  };

  const handleOptionSelect = (option) => {
    setSelectedAnswers({ ...selectedAnswers, [currentIndex]: option });
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const calculateScore = () => {
    let score = 0;
    questionsData.forEach((q, index) => {
      if (selectedAnswers[index] === q.answer) score++;
    });
    return score;
  };

  if (currentStep === 'start') {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-lg w-full border border-indigo-100">
          <div className="mb-6">
            <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Certification Exam
            </span>
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">MERN Stack Mastery</h1>
          <p className="text-gray-500 mb-8">Full-stack development proficiency test</p>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-indigo-50 p-4 rounded-xl">
              <p className="text-sm text-indigo-600 font-semibold">Total Questions</p>
              <p className="text-2xl font-bold text-indigo-900">60</p>
            </div>
            <div className="bg-indigo-50 p-4 rounded-xl">
              <p className="text-sm text-indigo-600 font-semibold">Time Limit</p>
              <p className="text-2xl font-bold text-indigo-900">30 Min</p>
            </div>
          </div>

          <div className="text-left mb-8 space-y-3">
             <div className="flex items-start">
               <span className="text-green-500 mr-2">✓</span>
               <p className="text-sm text-gray-600">Covers MongoDB, Express, React, and Node.js.</p>
             </div>
             <div className="flex items-start">
               <span className="text-green-500 mr-2">✓</span>
               <p className="text-sm text-gray-600">Automatic submission when timer expires.</p>
             </div>
             <div className="flex items-start">
               <span className="text-green-500 mr-2">✓</span>
               <p className="text-sm text-gray-600">Review your final accuracy and time spent.</p>
             </div>
          </div>

          <button 
            onClick={startQuiz}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg transform transition active:scale-95"
          >
            Begin Assessment
          </button>
        </div>
      </div>
    );
  }

  if (currentStep === 'result') {
    const score = calculateScore();
    const duration = Math.floor((endTime - startTime) / 1000);
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
        <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md w-full">
          <h2 className="text-2xl font-bold mb-2">Quiz Completed!</h2>
          <div className="text-5xl font-extrabold text-indigo-600 my-6">{score} / 60</div>
          <div className="text-left bg-gray-50 p-4 rounded-lg space-y-2">
            <p><strong>Time Taken:</strong> {formatTime(duration)}</p>
            <p><strong>Accuracy:</strong> {((score / 60) * 100).toFixed(1)}%</p>
            <p><strong>Status:</strong> {score >= 40 ? '✅ Passed' : '❌ Needs Improvement'}</p>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="mt-6 w-full border-2 border-indigo-600 text-indigo-600 font-bold py-2 rounded-lg hover:bg-indigo-50 transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
  
        <div className="flex justify-between items-center bg-white p-4 rounded-t-xl shadow-sm border-b">
          <span className="font-medium text-gray-500">Question {currentIndex + 1} of 60</span>
          <span className={`font-mono font-bold ${timeLeft < 300 ? 'text-red-500 animate-pulse' : 'text-indigo-600'}`}>
            Time Remaining: {formatTime(timeLeft)}
          </span>
        </div>

      
        <div className="bg-white p-6 md:p-10 shadow-md min-h-400px">
          <h2 className="text-xl font-semibold mb-6 text-gray-800">
            {questionsData[currentIndex].question}
          </h2>

          <div className="grid grid-cols-1 gap-4">
            {questionsData[currentIndex].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleOptionSelect(option)}
                className={`p-4 text-left rounded-lg border-2 transition-all ${
                  selectedAnswers[currentIndex] === option
                    ? 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-200'
                    : 'border-gray-100 hover:border-indigo-300'
                }`}
              >
                <span className="font-bold mr-3 text-indigo-400">{String.fromCharCode(65 + idx)}.</span>
                {option}
              </button>
            ))}
          </div>
        </div>

      
        <div className="flex justify-between items-center bg-white p-4 rounded-b-xl shadow-sm border-t">
          <button
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex(currentIndex - 1)}
            className="px-6 py-2 text-gray-600 font-medium disabled:opacity-30 hover:bg-gray-50 rounded-lg"
          >
            Previous
          </button>
          
          <div className="flex gap-3">
            {currentIndex < 59 ? (
              <>
                <button
                  onClick={() => setCurrentIndex(currentIndex + 1)}
                  className="px-6 py-2 bg-gray-100 text-gray-600 font-medium rounded-lg hover:bg-gray-200"
                >
                  Skip
                </button>
                <button
                  onClick={() => setCurrentIndex(currentIndex + 1)}
                  className="px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 shadow-md"
                >
                  Next Question
                </button>
              </>
            ) : (
              <button
                onClick={handleSubmit}
                className="px-8 py-2 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 shadow-lg"
              >
                Submit Final Exam
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizApp;