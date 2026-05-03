const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Mock AI logic for structured debugging responses
function analyzeError(errorInput) {
  const error = errorInput.toLowerCase();
  
  // JSON Parse Error
  if (error.includes('json') || error.includes('parse') || error.includes('unexpected token')) {
    return {
      rootCause: "JSON parsing error - Invalid JSON syntax detected. This typically occurs when the JSON string contains syntax errors like missing quotes, trailing commas, or unescaped characters.",
      fix: [
        "Validate your JSON structure using a JSON validator (jsonlint.com)",
        "Check for missing or extra commas, brackets, or quotes",
        "Ensure all string values are properly quoted with double quotes",
        "Remove any trailing commas after the last property",
        "Verify that special characters are properly escaped"
      ],
      correctedCode: `// ❌ INCORRECT
const data = JSON.parse('{"name": "John", "age": 30,}');

// ✅ CORRECT
const data = JSON.parse('{"name": "John", "age": 30}');

// Better: Add error handling
try {
  const data = JSON.parse(jsonString);
  console.log(data);
} catch (error) {
  console.error('Invalid JSON:', error.message);
}`,
      tips: [
        "Always wrap JSON.parse() in try-catch blocks",
        "Use JSON.stringify() to safely convert objects to JSON",
        "Consider using a JSON schema validator for complex data",
        "Enable strict mode in your linter to catch JSON errors early"
      ]
    };
  }
  
  // React Undefined Error
  if (error.includes('react') || error.includes('undefined') || error.includes('cannot read property')) {
    return {
      rootCause: "Attempting to access a property or method on an undefined or null value. This commonly happens when state hasn't been initialized, props aren't passed correctly, or async data hasn't loaded yet.",
      fix: [
        "Initialize state with default values (empty array, object, or null)",
        "Add conditional rendering to check if data exists before accessing it",
        "Use optional chaining (?.) to safely access nested properties",
        "Verify that props are being passed correctly from parent components",
        "Add loading states for async data fetching"
      ],
      correctedCode: `// ❌ INCORRECT
function UserList({ users }) {
  return users.map(user => <div>{user.name}</div>);
}

// ✅ CORRECT - Method 1: Default props
function UserList({ users = [] }) {
  return users.map(user => <div>{user.name}</div>);
}

// ✅ CORRECT - Method 2: Conditional rendering
function UserList({ users }) {
  if (!users) return <div>Loading...</div>;
  return users.map(user => <div>{user.name}</div>);
}

// ✅ CORRECT - Method 3: Optional chaining
function UserProfile({ user }) {
  return <div>{user?.name ?? 'Anonymous'}</div>;
}`,
      tips: [
        "Always provide default values for props and state",
        "Use PropTypes or TypeScript for type checking",
        "Implement proper loading and error states",
        "Use optional chaining (?.) for nested object access",
        "Consider using React Query or SWR for data fetching"
      ]
    };
  }
  
  // API Fetch Error
  if (error.includes('fetch') || error.includes('api') || error.includes('network') || error.includes('cors')) {
    return {
      rootCause: "Network request failed. Common causes include: CORS policy blocking the request, incorrect API endpoint URL, network connectivity issues, or the server being down.",
      fix: [
        "Verify the API endpoint URL is correct and accessible",
        "Check if CORS is properly configured on the backend",
        "Ensure the request method (GET, POST, etc.) is correct",
        "Add proper error handling for network failures",
        "Check browser console for specific error messages"
      ],
      correctedCode: `// ❌ INCORRECT - No error handling
async function fetchData() {
  const response = await fetch('https://api.example.com/data');
  const data = await response.json();
  return data;
}

// ✅ CORRECT - Comprehensive error handling
async function fetchData() {
  try {
    const response = await fetch('https://api.example.com/data', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }
    
    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    console.error('Fetch error:', error);
    return { success: false, error: error.message };
  }
}

// Usage with loading state
const [data, setData] = useState(null);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

useEffect(() => {
  setLoading(true);
  fetchData()
    .then(result => {
      if (result.success) {
        setData(result.data);
      } else {
        setError(result.error);
      }
    })
    .finally(() => setLoading(false));
}, []);`,
      tips: [
        "Always check response.ok before parsing JSON",
        "Implement retry logic for failed requests",
        "Use axios or fetch wrappers for better error handling",
        "Set appropriate timeout values for requests",
        "Consider using React Query for automatic retries and caching"
      ]
    };
  }
  
  // TypeError
  if (error.includes('typeerror') || error.includes('is not a function')) {
    return {
      rootCause: "Attempting to call something that is not a function, or using an incorrect method on a data type. This often happens with incorrect variable types or missing function definitions.",
      fix: [
        "Verify the variable is actually a function before calling it",
        "Check if you're using the correct method for the data type",
        "Ensure the function is properly imported or defined",
        "Look for typos in function names",
        "Check if the object/array method exists in your JavaScript version"
      ],
      correctedCode: `// ❌ INCORRECT
const numbers = "1,2,3,4,5";
const doubled = numbers.map(n => n * 2); // Error: map is not a function

// ✅ CORRECT
const numbers = "1,2,3,4,5";
const doubled = numbers.split(',').map(n => Number(n) * 2);

// ❌ INCORRECT
const myFunc = undefined;
myFunc(); // Error: myFunc is not a function

// ✅ CORRECT
const myFunc = () => console.log('Hello');
if (typeof myFunc === 'function') {
  myFunc();
}`,
      tips: [
        "Use typeof to check if something is a function",
        "Enable TypeScript for compile-time type checking",
        "Use Array.isArray() to verify arrays before using array methods",
        "Check the MDN documentation for correct method usage",
        "Use a linter like ESLint to catch these errors early"
      ]
    };
  }
  
  // Reference Error
  if (error.includes('referenceerror') || error.includes('is not defined')) {
    return {
      rootCause: "Attempting to use a variable or function that hasn't been declared or is out of scope. This can happen with typos, missing imports, or scope issues.",
      fix: [
        "Check for typos in variable or function names",
        "Ensure the variable is declared before use",
        "Verify imports are correct and modules are installed",
        "Check variable scope (block, function, or global)",
        "Make sure the variable is in scope where you're using it"
      ],
      correctedCode: `// ❌ INCORRECT
console.log(userName); // ReferenceError: userName is not defined

// ✅ CORRECT
const userName = "John";
console.log(userName);

// ❌ INCORRECT - Scope issue
if (true) {
  let tempValue = 42;
}
console.log(tempValue); // ReferenceError

// ✅ CORRECT
let tempValue;
if (true) {
  tempValue = 42;
}
console.log(tempValue);

// ❌ INCORRECT - Missing import
const result = lodash.map([1,2,3], n => n * 2);

// ✅ CORRECT
import _ from 'lodash';
const result = _.map([1,2,3], n => n * 2);`,
      tips: [
        "Use 'use strict' mode to catch undeclared variables",
        "Enable ESLint's no-undef rule",
        "Declare all variables before using them",
        "Be mindful of block scope with let and const",
        "Use a module bundler to catch missing imports"
      ]
    };
  }
  
  // Generic/Unknown Error
  return {
    rootCause: "General error detected. The root cause depends on the specific error message. Common issues include: syntax errors, logic errors, missing dependencies, or runtime exceptions.",
    fix: [
      "Read the complete error message and stack trace carefully",
      "Identify the file and line number where the error occurs",
      "Check recent code changes that might have introduced the bug",
      "Use console.log() or debugger to inspect variable values",
      "Search for the error message online (Stack Overflow, GitHub issues)",
      "Verify all dependencies are installed and up to date"
    ],
    correctedCode: `// General debugging approach

// 1. Add console logs to track execution
console.log('Starting function...');
console.log('Variable value:', myVariable);

// 2. Use try-catch for error handling
try {
  // Your code here
  riskyOperation();
} catch (error) {
  console.error('Error occurred:', error);
  console.error('Stack trace:', error.stack);
}

// 3. Use debugger statement
function problematicFunction() {
  debugger; // Execution will pause here in dev tools
  // Your code
}

// 4. Validate inputs
function processData(data) {
  if (!data) {
    throw new Error('Data is required');
  }
  if (typeof data !== 'object') {
    throw new Error('Data must be an object');
  }
  // Process data
}`,
    tips: [
      "Enable source maps for better debugging",
      "Use browser DevTools or Node.js debugger",
      "Write unit tests to catch errors early",
      "Use a linter (ESLint) and formatter (Prettier)",
      "Keep dependencies updated to avoid known bugs",
      "Read documentation thoroughly before using new APIs"
    ]
  };
}

// Main debugging endpoint
app.post('/debug', (req, res) => {
  try {
    // Validate input
    if (!req.body.error || typeof req.body.error !== 'string') {
      return res.status(400).json({
        error: 'Invalid input. Please provide an error message as a string.'
      });
    }

    const errorInput = req.body.error.trim();

    if (errorInput.length === 0) {
      return res.status(400).json({
        error: 'Error message cannot be empty.'
      });
    }

    // Analyze the error and return structured response
    const analysis = analyzeError(errorInput);

    res.json(analysis);

  } catch (error) {
    console.error('Error processing debug request:', error);
    res.status(500).json({
      error: 'Internal server error. Please try again.',
      details: error.message
    });
  }
});

// Alternative endpoint name for frontend compatibility
app.post('/analyze', (req, res) => {
  try {
    // Validate input
    if (!req.body.error || typeof req.body.error !== 'string') {
      return res.status(400).json({
        error: 'Invalid input. Please provide an error message as a string.'
      });
    }

    const errorInput = req.body.error.trim();

    if (errorInput.length === 0) {
      return res.status(400).json({
        error: 'Error message cannot be empty.'
      });
    }

    // Analyze the error and return structured response
    const analysis = analyzeError(errorInput);

    res.json(analysis);

  } catch (error) {
    console.error('Error processing analyze request:', error);
    res.status(500).json({
      error: 'Internal server error. Please try again.',
      details: error.message
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'DevBoost AI - Intelligent Debugging Assistant is running!',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    availableEndpoints: {
      'POST /debug': 'Analyze and debug errors',
      'GET /health': 'Health check'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: err.message
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 DevBoost AI - Intelligent Debugging Assistant`);
  console.log(`📡 Server running on http://localhost:${PORT}`);
  console.log(`🔧 POST /debug - Analyze errors`);
  console.log(`💚 GET /health - Health check`);
});

// Made with Bob
