/* =========================================
   JS Mastery — Interactive JavaScript Learning Platform
   ========================================= */

// ========== TOPIC DATA ==========
const topics = [
  {
    id: 1,
    title: "Variables & Data Types",
    icon: "fas fa-box",
    explanation: `
      <h3><i class="fas fa-info-circle"></i> Understanding Variables & Data Types</h3>
      <p>Variables are containers for storing data values. JavaScript has three ways to declare variables:</p>
      <ul>
        <li><code>var</code> — Function-scoped, can be re-declared. Avoid in modern JS.</li>
        <li><code>let</code> — Block-scoped, can be reassigned but not re-declared in the same scope.</li>
        <li><code>const</code> — Block-scoped, cannot be reassigned. Use by default.</li>
      </ul>
      <p>JavaScript has <strong>7 primitive data types</strong>: <code>string</code>, <code>number</code>, <code>boolean</code>, <code>null</code>, <code>undefined</code>, <code>symbol</code>, and <code>bigint</code>. Plus <code>object</code> as a reference type.</p>
    `,
    examples: [
      {
        label: "Declaring Variables",
        code: `// var — function scoped (old way)\nvar name = "Alice";\nconsole.log("var:", name);\n\n// let — block scoped, reassignable\nlet age = 25;\nage = 26; // OK!\nconsole.log("let age:", age);\n\n// const — block scoped, NOT reassignable\nconst PI = 3.14159;\nconsole.log("const PI:", PI);\n// PI = 3; // ❌ TypeError!`
      },
      {
        label: "Data Types",
        code: `// Primitive Data Types\nlet str = "Hello";         // string\nlet num = 42;              // number\nlet bool = true;           // boolean\nlet nothing = null;        // null\nlet notDefined;            // undefined\nlet big = 9007199254740991n; // bigint\n\nconsole.log("string:", typeof str);\nconsole.log("number:", typeof num);\nconsole.log("boolean:", typeof bool);\nconsole.log("null:", typeof nothing);  // "object" (JS quirk!)\nconsole.log("undefined:", typeof notDefined);\nconsole.log("bigint:", typeof big);`
      },
      {
        label: "Type Coercion",
        code: `// JavaScript auto-converts types (coercion)\nconsole.log("5" + 3);      // "53" (string concat)\nconsole.log("5" - 3);      // 2   (number math)\nconsole.log("5" * "2");    // 10  (number math)\nconsole.log(true + 1);     // 2   (true = 1)\nconsole.log(false + "hi"); // "falsehi"\n\n// Explicit conversion\nconsole.log(Number("42")); // 42\nconsole.log(String(100));  // "100"\nconsole.log(Boolean(0));   // false\nconsole.log(Boolean(""));  // false\nconsole.log(Boolean("hi")); // true`
      }
    ],
    keyPoints: [
      "Use <code>const</code> by default, <code>let</code> when you need reassignment",
      "<code>typeof null</code> returns 'object' — a known JavaScript bug",
      "JavaScript performs implicit type coercion with operators like <code>+</code>",
      "<code>var</code> is function-scoped and hoisted — prefer <code>let</code>/<code>const</code>"
    ]
  },
  {
    id: 2,
    title: "Operators",
    icon: "fas fa-calculator",
    explanation: `
      <h3><i class="fas fa-info-circle"></i> JavaScript Operators</h3>
      <p>Operators perform operations on values. JavaScript has several types:</p>
      <ul>
        <li><strong>Arithmetic:</strong> <code>+</code> <code>-</code> <code>*</code> <code>/</code> <code>%</code> <code>**</code></li>
        <li><strong>Comparison:</strong> <code>==</code> <code>===</code> <code>!=</code> <code>!==</code> <code>></code> <code><</code></li>
        <li><strong>Logical:</strong> <code>&&</code> <code>||</code> <code>!</code> <code>??</code></li>
        <li><strong>Ternary:</strong> <code>condition ? valueIfTrue : valueIfFalse</code></li>
      </ul>
      <p>Always prefer <code>===</code> (strict equality) over <code>==</code> (loose equality) to avoid type coercion bugs.</p>
    `,
    examples: [
      {
        label: "Arithmetic",
        code: `let a = 10, b = 3;\n\nconsole.log("Add:", a + b);       // 13\nconsole.log("Subtract:", a - b);  // 7\nconsole.log("Multiply:", a * b);  // 30\nconsole.log("Divide:", a / b);    // 3.333...\nconsole.log("Modulus:", a % b);   // 1 (remainder)\nconsole.log("Power:", a ** b);    // 1000\n\n// Increment & Decrement\nlet count = 5;\nconsole.log("count++:", count++); // 5 (returns then increments)\nconsole.log("now:", count);       // 6\nconsole.log("++count:", ++count); // 7 (increments then returns)`
      },
      {
        label: "Comparison",
        code: `// Loose equality (== / !=) — allows type coercion\nconsole.log(5 == "5");     // true  ⚠️\nconsole.log(0 == false);   // true  ⚠️\nconsole.log(null == undefined); // true\n\n// Strict equality (=== / !==) — no coercion ✅\nconsole.log(5 === "5");    // false ✅\nconsole.log(0 === false);  // false ✅\nconsole.log(null === undefined); // false\n\n// Comparison\nconsole.log(10 > 5);   // true\nconsole.log(10 >= 10); // true\nconsole.log("a" < "b"); // true (lexicographic)`
      },
      {
        label: "Logical & Ternary",
        code: `// Logical operators\nlet x = true, y = false;\nconsole.log("AND:", x && y);  // false\nconsole.log("OR:", x || y);   // true\nconsole.log("NOT:", !x);      // false\n\n// Short-circuit evaluation\nlet user = null;\nlet name = user || "Guest";\nconsole.log("Name:", name); // "Guest"\n\n// Nullish coalescing (??) — only null/undefined\nlet val = 0;\nconsole.log(val || "default");  // "default" (0 is falsy)\nconsole.log(val ?? "default");  // 0 (0 is not null)\n\n// Ternary operator\nlet age = 20;\nlet status = age >= 18 ? "Adult" : "Minor";\nconsole.log("Status:", status); // "Adult"`
      }
    ],
    keyPoints: [
      "Always use <code>===</code> instead of <code>==</code> for comparisons",
      "<code>??</code> (nullish coalescing) only triggers for <code>null</code> and <code>undefined</code>",
      "<code>||</code> short-circuits on any falsy value (0, '', false, null, undefined)",
      "The ternary operator is a concise alternative to simple if/else"
    ]
  },
  {
    id: 3,
    title: "Conditionals",
    icon: "fas fa-code-branch",
    explanation: `
      <h3><i class="fas fa-info-circle"></i> Conditional Statements</h3>
      <p>Conditionals let your code make decisions. JavaScript provides:</p>
      <ul>
        <li><code>if / else if / else</code> — most common form</li>
        <li><code>switch</code> — clean alternative when comparing one value against many cases</li>
      </ul>
      <p><strong>Falsy values</strong> in JavaScript: <code>false</code>, <code>0</code>, <code>""</code>, <code>null</code>, <code>undefined</code>, <code>NaN</code>. Everything else is <strong>truthy</strong>.</p>
    `,
    examples: [
      {
        label: "if / else",
        code: `let score = 85;\n\nif (score >= 90) {\n  console.log("Grade: A 🌟");\n} else if (score >= 80) {\n  console.log("Grade: B 👍");\n} else if (score >= 70) {\n  console.log("Grade: C");\n} else {\n  console.log("Grade: F 😟");\n}\n\n// Truthy / Falsy\nlet username = "";\nif (username) {\n  console.log("Welcome, " + username);\n} else {\n  console.log("Please enter a username");\n}`
      },
      {
        label: "switch",
        code: `let day = "Monday";\n\nswitch (day) {\n  case "Monday":\n  case "Tuesday":\n  case "Wednesday":\n  case "Thursday":\n  case "Friday":\n    console.log(day + " is a weekday 💼");\n    break;\n  case "Saturday":\n  case "Sunday":\n    console.log(day + " is weekend! 🎉");\n    break;\n  default:\n    console.log("Invalid day");\n}\n\n// Don't forget 'break'! Without it,\n// execution "falls through" to next case.`
      }
    ],
    keyPoints: [
      "6 falsy values: <code>false</code>, <code>0</code>, <code>\"\"</code>, <code>null</code>, <code>undefined</code>, <code>NaN</code>",
      "Always use <code>break</code> in <code>switch</code> cases (unless intentional fall-through)",
      "Empty arrays <code>[]</code> and objects <code>{}</code> are truthy!",
      "Use ternary for simple conditions, if/else for complex logic"
    ]
  },
  {
    id: 4,
    title: "Loops",
    icon: "fas fa-arrows-rotate",
    explanation: `
      <h3><i class="fas fa-info-circle"></i> Looping in JavaScript</h3>
      <p>Loops let you repeat code. JavaScript has several loop types:</p>
      <ul>
        <li><code>for</code> — classic loop with counter</li>
        <li><code>while</code> — runs while condition is true</li>
        <li><code>for...of</code> — iterate over arrays, strings, maps</li>
        <li><code>for...in</code> — iterate over object keys</li>
      </ul>
      <p>Use <code>break</code> to exit a loop early and <code>continue</code> to skip to the next iteration.</p>
    `,
    examples: [
      {
        label: "for & while",
        code: `// Classic for loop\nconsole.log("=== for loop ===");\nfor (let i = 1; i <= 5; i++) {\n  console.log("Count:", i);\n}\n\n// while loop\nconsole.log("\\n=== while loop ===");\nlet n = 3;\nwhile (n > 0) {\n  console.log("Countdown:", n);\n  n--;\n}\nconsole.log("Go! 🚀");\n\n// break & continue\nconsole.log("\\n=== break & continue ===");\nfor (let i = 1; i <= 10; i++) {\n  if (i === 3) continue; // skip 3\n  if (i === 7) break;    // stop at 7\n  console.log(i);\n}`
      },
      {
        label: "for...of & for...in",
        code: `// for...of — iterates VALUES (arrays, strings)\nconst fruits = ["Apple", "Banana", "Cherry"];\nconsole.log("=== for...of (array) ===");\nfor (const fruit of fruits) {\n  console.log("🍎", fruit);\n}\n\n// for...of with strings\nconsole.log("\\n=== for...of (string) ===");\nfor (const char of "Hello") {\n  console.log(char);\n}\n\n// for...in — iterates KEYS (objects)\nconst person = { name: "Alice", age: 25, city: "NYC" };\nconsole.log("\\n=== for...in (object) ===");\nfor (const key in person) {\n  console.log(key + ": " + person[key]);\n}`
      }
    ],
    keyPoints: [
      "Use <code>for...of</code> for arrays and iterables (values)",
      "Use <code>for...in</code> for objects (keys) — avoid on arrays",
      "<code>break</code> exits the loop; <code>continue</code> skips to next iteration",
      "Avoid infinite loops — always ensure the condition eventually becomes false"
    ]
  },
  {
    id: 5,
    title: "Functions",
    icon: "fas fa-puzzle-piece",
    explanation: `
      <h3><i class="fas fa-info-circle"></i> Functions in JavaScript</h3>
      <p>Functions are reusable blocks of code. JavaScript supports multiple function styles:</p>
      <ul>
        <li><strong>Function Declaration</strong> — hoisted, available before definition</li>
        <li><strong>Function Expression</strong> — assigned to a variable, not hoisted</li>
        <li><strong>Arrow Function</strong> — concise syntax, lexical <code>this</code></li>
      </ul>
      <p>Functions can have <strong>default parameters</strong>, <strong>rest parameters</strong>, and can <strong>return values</strong>.</p>
    `,
    examples: [
      {
        label: "Declaration & Expression",
        code: `// Function Declaration (hoisted)\nfunction greet(name) {\n  return "Hello, " + name + "!";\n}\nconsole.log(greet("Alice"));\n\n// Function Expression (not hoisted)\nconst add = function(a, b) {\n  return a + b;\n};\nconsole.log("3 + 5 =", add(3, 5));\n\n// Default Parameters\nfunction welcome(name = "Guest", role = "User") {\n  console.log(name + " (" + role + ")");\n}\nwelcome("Bob", "Admin");\nwelcome("Carol");\nwelcome();`
      },
      {
        label: "Arrow Functions",
        code: `// Arrow function syntax\nconst multiply = (a, b) => a * b;\nconsole.log("3 × 4 =", multiply(3, 4));\n\n// Single param — no parens needed\nconst double = n => n * 2;\nconsole.log("double(7):", double(7));\n\n// Multi-line arrow\nconst describe = (name, age) => {\n  const msg = name + " is " + age;\n  return msg;\n};\nconsole.log(describe("Alice", 25));\n\n// Rest parameters\nconst sum = (...nums) => {\n  return nums.reduce((total, n) => total + n, 0);\n};\nconsole.log("sum(1,2,3,4):", sum(1, 2, 3, 4));`
      }
    ],
    keyPoints: [
      "Function declarations are hoisted; expressions and arrows are not",
      "Arrow functions don't have their own <code>this</code> context",
      "Use default parameters to handle missing arguments",
      "Rest parameters <code>(...args)</code> collect all remaining arguments into an array"
    ]
  },
  {
    id: 6,
    title: "Arrays",
    icon: "fas fa-list-ol",
    explanation: `
      <h3><i class="fas fa-info-circle"></i> Working with Arrays</h3>
      <p>Arrays store ordered collections. JavaScript arrays are powerful with built-in methods:</p>
      <ul>
        <li><strong>Mutating:</strong> <code>push</code>, <code>pop</code>, <code>shift</code>, <code>unshift</code>, <code>splice</code></li>
        <li><strong>Non-mutating:</strong> <code>map</code>, <code>filter</code>, <code>reduce</code>, <code>find</code>, <code>slice</code></li>
        <li><strong>Iterating:</strong> <code>forEach</code>, <code>some</code>, <code>every</code></li>
      </ul>
    `,
    examples: [
      {
        label: "Basics & Mutation",
        code: `const fruits = ["Apple", "Banana"];\n\n// Add/Remove\nfruits.push("Cherry");      // add to end\nfruits.unshift("Mango");    // add to start\nconsole.log("After push/unshift:", fruits);\n\nfruits.pop();               // remove from end\nfruits.shift();             // remove from start\nconsole.log("After pop/shift:", fruits);\n\n// Splice — remove/insert at position\nconst nums = [1, 2, 3, 4, 5];\nnums.splice(2, 1, 99);     // at index 2, remove 1, insert 99\nconsole.log("Spliced:", nums); // [1, 2, 99, 4, 5]\n\n// Includes & indexOf\nconsole.log("Has 99?", nums.includes(99)); // true\nconsole.log("Index of 4:", nums.indexOf(4)); // 3`
      },
      {
        label: "map, filter, reduce",
        code: `const numbers = [1, 2, 3, 4, 5, 6];\n\n// map — transform each element\nconst doubled = numbers.map(n => n * 2);\nconsole.log("map (x2):", doubled);\n\n// filter — keep elements that pass test\nconst evens = numbers.filter(n => n % 2 === 0);\nconsole.log("filter (even):", evens);\n\n// reduce — accumulate to single value\nconst sum = numbers.reduce((acc, n) => acc + n, 0);\nconsole.log("reduce (sum):", sum);\n\n// find — first matching element\nconst found = numbers.find(n => n > 3);\nconsole.log("find (>3):", found); // 4\n\n// Chaining methods\nconst result = numbers\n  .filter(n => n % 2 === 0)\n  .map(n => n ** 2);\nconsole.log("Chain filter+map:", result);`
      },
      {
        label: "sort & forEach",
        code: `// forEach — execute for each element\nconst colors = ["Red", "Green", "Blue"];\ncolors.forEach((color, index) => {\n  console.log(index + ": " + color);\n});\n\n// sort — sorts IN PLACE\nconst names = ["Charlie", "Alice", "Bob"];\nnames.sort();\nconsole.log("\\nSorted names:", names);\n\n// ⚠️ Numeric sort needs compare function!\nconst nums = [10, 1, 21, 2];\nconsole.log("Default sort:", [...nums].sort());\nconsole.log("Correct sort:", [...nums].sort((a, b) => a - b));\n\n// some & every\nconst ages = [15, 22, 18, 30];\nconsole.log("\\nsome > 21?", ages.some(a => a > 21));  // true\nconsole.log("every > 16?", ages.every(a => a > 16)); // false`
      }
    ],
    keyPoints: [
      "<code>map</code>, <code>filter</code>, <code>reduce</code> don't modify the original array",
      "<code>sort()</code> sorts strings by default — use a compare function for numbers",
      "Chain methods for elegant data transformations",
      "Use <code>find</code> to get the first match, <code>filter</code> to get all matches"
    ]
  },
  {
    id: 7,
    title: "Objects",
    icon: "fas fa-cube",
    explanation: `
      <h3><i class="fas fa-info-circle"></i> JavaScript Objects</h3>
      <p>Objects store data as key-value pairs and are the foundation of JavaScript:</p>
      <ul>
        <li>Access properties with dot notation or bracket notation</li>
        <li>Objects can contain nested objects, arrays, and functions (methods)</li>
        <li><strong>Destructuring</strong> lets you extract values concisely</li>
        <li>The <strong>spread operator</strong> copies/merges objects</li>
      </ul>
    `,
    examples: [
      {
        label: "Creating & Accessing",
        code: `const user = {\n  name: "Alice",\n  age: 25,\n  email: "alice@example.com",\n  skills: ["JavaScript", "React"],\n  address: {\n    city: "NYC",\n    country: "USA"\n  }\n};\n\n// Dot notation\nconsole.log("Name:", user.name);\n// Bracket notation (dynamic keys)\nconsole.log("Email:", user["email"]);\n// Nested access\nconsole.log("City:", user.address.city);\n\n// Add / modify properties\nuser.phone = "555-1234";\nuser.age = 26;\nconsole.log("Updated:", user.name, user.age, user.phone);\n\n// Object.keys, values, entries\nconsole.log("Keys:", Object.keys(user));\nconsole.log("Values:", Object.values(user.address));`
      },
      {
        label: "Destructuring & Spread",
        code: `const product = {\n  id: 1,\n  name: "Laptop",\n  price: 999,\n  brand: "TechCo"\n};\n\n// Destructuring\nconst { name, price, brand } = product;\nconsole.log(name, "$" + price, "by", brand);\n\n// Renaming\nconst { name: productName } = product;\nconsole.log("Renamed:", productName);\n\n// Default values\nconst { color = "Silver" } = product;\nconsole.log("Default:", color);\n\n// Spread — copy & merge\nconst copy = { ...product };\nconst updated = { ...product, price: 899, color: "Black" };\nconsole.log("\\nCopy:", copy);\nconsole.log("Updated:", updated);\n\n// Shorthand properties\nconst x = 10, y = 20;\nconst point = { x, y };\nconsole.log("Point:", point);`
      }
    ],
    keyPoints: [
      "Use dot notation for known keys, brackets for dynamic/computed keys",
      "Destructuring makes extracting properties clean and readable",
      "Spread <code>{...obj}</code> creates a shallow copy — nested objects are still referenced",
      "<code>Object.keys()</code>, <code>Object.values()</code>, <code>Object.entries()</code> convert objects to arrays"
    ]
  },
  {
    id: 8,
    title: "DOM Manipulation",
    icon: "fas fa-window-maximize",
    explanation: `
      <h3><i class="fas fa-info-circle"></i> The Document Object Model (DOM)</h3>
      <p>The DOM is a tree representation of your HTML. JavaScript can read and modify it:</p>
      <ul>
        <li><strong>Selecting:</strong> <code>querySelector</code>, <code>getElementById</code>, <code>querySelectorAll</code></li>
        <li><strong>Modifying:</strong> <code>textContent</code>, <code>innerHTML</code>, <code>style</code>, <code>classList</code></li>
        <li><strong>Creating:</strong> <code>createElement</code>, <code>appendChild</code>, <code>remove</code></li>
        <li><strong>Events:</strong> <code>addEventListener</code> to respond to user actions</li>
      </ul>
      <p>The live code editor below simulates DOM-like operations using console output.</p>
    `,
    examples: [
      {
        label: "Selectors",
        code: `// Selecting elements (simulated)\n// document.querySelector("#title")\n// document.querySelectorAll(".item")\n// document.getElementById("main")\n\n// In this sandbox, we simulate DOM concepts:\nconsole.log("=== DOM Selectors ===");\nconsole.log('querySelector("#id")  → single element');\nconsole.log('querySelectorAll(".class") → NodeList');\nconsole.log('getElementById("id")  → by ID');\nconsole.log('getElementsByClassName("cls") → HTMLCollection');\n\n// Traversal\nconsole.log("\\n=== DOM Traversal ===");\nconsole.log("element.parentElement");\nconsole.log("element.children");\nconsole.log("element.nextElementSibling");\nconsole.log("element.closest('.parent')");`
      },
      {
        label: "Modify & Events",
        code: `// Modifying elements\nconsole.log("=== Modifying DOM ===");\nconsole.log('el.textContent = "New text"');\nconsole.log('el.innerHTML = "<b>Bold</b>"');\nconsole.log('el.style.color = "red"');\nconsole.log('el.classList.add("active")');\nconsole.log('el.classList.toggle("visible")');\nconsole.log('el.setAttribute("data-id", "5")');\n\n// Creating elements\nconsole.log("\\n=== Creating Elements ===");\nconsole.log("const div = document.createElement('div')");\nconsole.log("div.textContent = 'Hello'");\nconsole.log("parent.appendChild(div)");\nconsole.log("element.remove()");\n\n// Event listeners\nconsole.log("\\n=== Event Listeners ===");\nconsole.log('btn.addEventListener("click", (e) => {');\nconsole.log('  console.log("Clicked!", e.target);');\nconsole.log('});');\nconsole.log("\\nCommon events: click, input, submit, keydown, mouseover");`
      }
    ],
    keyPoints: [
      "<code>querySelector</code> returns the first match; <code>querySelectorAll</code> returns all",
      "Use <code>textContent</code> for text, <code>innerHTML</code> only when you need HTML",
      "<code>addEventListener</code> is preferred over inline event handlers",
      "<code>classList</code> methods (<code>add</code>, <code>remove</code>, <code>toggle</code>) are the cleanest way to manage CSS classes"
    ]
  },
  {
    id: 9,
    title: "ES6+ Features",
    icon: "fas fa-star",
    explanation: `
      <h3><i class="fas fa-info-circle"></i> Modern JavaScript (ES6+)</h3>
      <p>ES6 (2015) and beyond introduced many powerful features:</p>
      <ul>
        <li><strong>Template Literals</strong> — backtick strings with <code>\${expression}</code></li>
        <li><strong>Destructuring</strong> — extract values from arrays/objects</li>
        <li><strong>Spread / Rest</strong> — <code>...</code> for expanding or collecting</li>
        <li><strong>Optional Chaining</strong> — <code>?.</code> for safe property access</li>
        <li><strong>Modules</strong> — <code>import</code> / <code>export</code></li>
      </ul>
    `,
    examples: [
      {
        label: "Template Literals",
        code: `const name = "Alice";\nconst age = 25;\n\n// Template literal — use backticks\nconst greeting = \`Hello, \${name}! You are \${age} years old.\`;\nconsole.log(greeting);\n\n// Multi-line strings\nconst html = \`\n  <div class="card">\n    <h2>\${name}</h2>\n    <p>Age: \${age}</p>\n  </div>\n\`;\nconsole.log(html);\n\n// Expression inside template\nconsole.log(\`Next year: \${age + 1}\`);\nconsole.log(\`Is adult: \${age >= 18 ? "Yes" : "No"}\`);`
      },
      {
        label: "Spread & Rest",
        code: `// Spread — expand arrays/objects\nconst arr1 = [1, 2, 3];\nconst arr2 = [4, 5, 6];\nconst merged = [...arr1, ...arr2];\nconsole.log("Merged:", merged);\n\n// Copy array\nconst copy = [...arr1];\ncopy.push(99);\nconsole.log("Original:", arr1); // unchanged\nconsole.log("Copy:", copy);\n\n// Rest — collect remaining\nconst [first, second, ...rest] = [10, 20, 30, 40, 50];\nconsole.log("\\nFirst:", first);\nconsole.log("Second:", second);\nconsole.log("Rest:", rest);\n\n// Object spread\nconst defaults = { theme: "dark", lang: "en" };\nconst custom = { ...defaults, lang: "es", fontSize: 16 };\nconsole.log("\\nMerged config:", custom);`
      },
      {
        label: "Optional Chaining & More",
        code: `// Optional chaining (?.) — safe access\nconst user = {\n  name: "Bob",\n  address: { city: "NYC" }\n};\n\nconsole.log("City:", user.address?.city);    // "NYC"\nconsole.log("Zip:", user.address?.zip);      // undefined\nconsole.log("Phone:", user.phone?.number);   // undefined (no error!)\n\n// Nullish coalescing\nconst config = { timeout: 0, debug: null };\nconsole.log("\\nTimeout:", config.timeout ?? 3000); // 0\nconsole.log("Debug:", config.debug ?? false);     // false\nconsole.log("Retries:", config.retries ?? 3);     // 3\n\n// Short properties & computed keys\nconst key = "score";\nconst x = 10, y = 20;\nconst obj = { x, y, [key]: 100 };\nconsole.log("\\nObject:", obj);`
      }
    ],
    keyPoints: [
      "Template literals use backticks and support <code>${expression}</code> interpolation",
      "Spread <code>...</code> expands; Rest <code>...</code> collects (same syntax, different context)",
      "Optional chaining <code>?.</code> prevents errors on null/undefined access",
      "<code>??</code> differs from <code>||</code>: it only checks for null/undefined, not all falsy values"
    ]
  },
  {
    id: 10,
    title: "Async JavaScript",
    icon: "fas fa-clock",
    explanation: `
      <h3><i class="fas fa-info-circle"></i> Asynchronous JavaScript</h3>
      <p>JavaScript is single-threaded but handles async operations via the <strong>event loop</strong>:</p>
      <ul>
        <li><strong>Callbacks</strong> — functions passed as arguments, called later</li>
        <li><strong>Promises</strong> — represent future values (<code>.then()</code>, <code>.catch()</code>)</li>
        <li><strong>async/await</strong> — modern syntax that makes async code look synchronous</li>
        <li><strong>fetch</strong> — built-in API for HTTP requests</li>
      </ul>
    `,
    examples: [
      {
        label: "Callbacks & Promises",
        code: `// Callback pattern\nfunction fetchData(callback) {\n  setTimeout(() => {\n    callback("Data loaded!");\n  }, 1000);\n}\n\nconsole.log("Starting callback...");\nfetchData((data) => console.log("Callback:", data));\n\n// Promise\nconst myPromise = new Promise((resolve, reject) => {\n  setTimeout(() => {\n    const success = true;\n    if (success) resolve("Promise resolved! ✅");\n    else reject("Promise rejected ❌");\n  }, 1500);\n});\n\nmyPromise\n  .then(result => console.log(result))\n  .catch(error => console.log(error));\n\nconsole.log("Promises are non-blocking!");`
      },
      {
        label: "async / await",
        code: `// async/await — cleaner async code\nasync function getUserData() {\n  console.log("Fetching user...");\n  \n  // Simulating API call\n  const user = await new Promise(resolve => {\n    setTimeout(() => resolve({ name: "Alice", id: 1 }), 1000);\n  });\n  \n  console.log("User:", user);\n  \n  // Simulating another API call\n  const posts = await new Promise(resolve => {\n    setTimeout(() => resolve(["Post 1", "Post 2"]), 500);\n  });\n  \n  console.log("Posts:", posts);\n  return { user, posts };\n}\n\ngetUserData()\n  .then(data => console.log("\\nAll done!", data))\n  .catch(err => console.error("Error:", err));`
      },
      {
        label: "Promise.all & fetch",
        code: `// Promise.all — run multiple promises in parallel\nconst p1 = new Promise(r => setTimeout(() => r("Task 1 ✅"), 1000));\nconst p2 = new Promise(r => setTimeout(() => r("Task 2 ✅"), 500));\nconst p3 = new Promise(r => setTimeout(() => r("Task 3 ✅"), 1500));\n\nPromise.all([p1, p2, p3])\n  .then(results => {\n    console.log("All completed:", results);\n  });\n\n// fetch API example (syntax reference)\nconsole.log("\\n=== fetch syntax ===");\nconsole.log('const res = await fetch("https://api.example.com/data");');\nconsole.log('const data = await res.json();');\nconsole.log('// Always handle errors with try/catch');`
      }
    ],
    keyPoints: [
      "<code>async/await</code> is syntactic sugar over Promises — same behavior, cleaner syntax",
      "Always wrap <code>await</code> in <code>try/catch</code> for error handling",
      "<code>Promise.all()</code> runs promises in parallel and waits for all to resolve",
      "The event loop handles async callbacks — synchronous code always runs first"
    ]
  },
  {
    id: 11,
    title: "Error Handling",
    icon: "fas fa-bug",
    explanation: `
      <h3><i class="fas fa-info-circle"></i> Error Handling</h3>
      <p>Robust code handles errors gracefully using <code>try/catch/finally</code>:</p>
      <ul>
        <li><code>try</code> — wraps code that might throw an error</li>
        <li><code>catch</code> — handles the error</li>
        <li><code>finally</code> — always runs, regardless of success or failure</li>
        <li><code>throw</code> — manually throw custom errors</li>
      </ul>
    `,
    examples: [
      {
        label: "try / catch / finally",
        code: `// Basic try/catch\ntry {\n  const data = JSON.parse('{"name": "Alice"}');\n  console.log("Parsed:", data.name);\n} catch (error) {\n  console.log("Error:", error.message);\n}\n\n// Catching a real error\ntry {\n  const bad = JSON.parse("not valid json");\n} catch (error) {\n  console.log("Caught:", error.message);\n}\n\n// finally — always executes\ntry {\n  console.log("\\nTrying...");\n  let x = 1 / 0; // Infinity, not an error\n  console.log("Result:", x);\n} catch (e) {\n  console.log("Error:", e.message);\n} finally {\n  console.log("Finally block always runs! ✅");\n}`
      },
      {
        label: "Custom Errors",
        code: `// throw — create custom errors\nfunction divide(a, b) {\n  if (typeof a !== "number" || typeof b !== "number") {\n    throw new TypeError("Arguments must be numbers");\n  }\n  if (b === 0) {\n    throw new Error("Cannot divide by zero!");\n  }\n  return a / b;\n}\n\n// Test valid call\ntry {\n  console.log("10 / 2 =", divide(10, 2));\n} catch (e) {\n  console.log("Error:", e.message);\n}\n\n// Test error cases\ntry {\n  divide(10, 0);\n} catch (e) {\n  console.log("Caught:", e.message);\n}\n\ntry {\n  divide("a", 5);\n} catch (e) {\n  console.log("Type Error:", e.message);\n  console.log("Error Type:", e.constructor.name);\n}`
      }
    ],
    keyPoints: [
      "Always wrap potentially failing code in <code>try/catch</code>",
      "<code>finally</code> runs whether or not an error occurred — great for cleanup",
      "Use <code>throw new Error(\"message\")</code> to create meaningful errors",
      "Different error types: <code>TypeError</code>, <code>RangeError</code>, <code>SyntaxError</code>, <code>ReferenceError</code>"
    ]
  },
  {
    id: 12,
    title: "Closures & Scope",
    icon: "fas fa-lock",
    explanation: `
      <h3><i class="fas fa-info-circle"></i> Closures & Scope</h3>
      <p>Understanding scope and closures is key to mastering JavaScript:</p>
      <ul>
        <li><strong>Global Scope</strong> — accessible everywhere</li>
        <li><strong>Function Scope</strong> — variables inside a function</li>
        <li><strong>Block Scope</strong> — <code>let</code>/<code>const</code> inside <code>{}</code></li>
        <li><strong>Closure</strong> — a function that "remembers" its outer variables</li>
      </ul>
      <p>A closure is created every time a function is defined inside another function.</p>
    `,
    examples: [
      {
        label: "Scope",
        code: `// Global scope\nconst globalVar = "I'm global";\n\nfunction testScope() {\n  // Function scope\n  const funcVar = "I'm function-scoped";\n  \n  if (true) {\n    // Block scope\n    let blockLet = "I'm block-scoped (let)";\n    var blockVar = "I'm function-scoped (var)";\n    console.log(blockLet); // ✅\n  }\n  \n  // console.log(blockLet); // ❌ ReferenceError\n  console.log(blockVar);   // ✅ var is NOT block-scoped!\n  console.log(funcVar);    // ✅\n  console.log(globalVar);  // ✅\n}\n\ntestScope();\nconsole.log(globalVar);    // ✅\n// console.log(funcVar);   // ❌ not accessible`
      },
      {
        label: "Closures",
        code: `// Closure — function remembers its outer scope\nfunction createCounter() {\n  let count = 0; // private variable\n  \n  return {\n    increment: () => ++count,\n    decrement: () => --count,\n    getCount: () => count\n  };\n}\n\nconst counter = createCounter();\nconsole.log(counter.increment()); // 1\nconsole.log(counter.increment()); // 2\nconsole.log(counter.increment()); // 3\nconsole.log(counter.decrement()); // 2\nconsole.log("Count:", counter.getCount());\n// count is private — can't be accessed directly!\n\n// Practical: Function factory\nfunction multiplier(factor) {\n  return (number) => number * factor;\n}\n\nconst triple = multiplier(3);\nconst tenX = multiplier(10);\nconsole.log("\\ntriple(5):", triple(5));   // 15\nconsole.log("tenX(5):", tenX(5));       // 50`
      }
    ],
    keyPoints: [
      "<code>let</code> and <code>const</code> are block-scoped; <code>var</code> is function-scoped",
      "A closure gives a function access to its outer scope even after the outer function returns",
      "Closures enable private variables and function factories",
      "Each closure maintains its own copy of the enclosed variables"
    ]
  },
  {
    id: 13,
    title: "Classes & OOP",
    icon: "fas fa-sitemap",
    explanation: `
      <h3><i class="fas fa-info-circle"></i> Classes & Object-Oriented Programming</h3>
      <p>ES6 classes provide a cleaner syntax for object-oriented patterns:</p>
      <ul>
        <li><code>class</code> — define a blueprint for objects</li>
        <li><code>constructor</code> — initialize instance properties</li>
        <li><code>extends</code> — inherit from a parent class</li>
        <li><code>super</code> — call the parent constructor/methods</li>
        <li>Getters/Setters — computed properties</li>
      </ul>
    `,
    examples: [
      {
        label: "Creating Classes",
        code: `class Animal {\n  constructor(name, sound) {\n    this.name = name;\n    this.sound = sound;\n  }\n  \n  speak() {\n    console.log(this.name + " says " + this.sound + "!");\n  }\n  \n  // Getter\n  get info() {\n    return this.name + " (" + this.sound + ")";\n  }\n}\n\nconst dog = new Animal("Rex", "Woof");\nconst cat = new Animal("Whiskers", "Meow");\n\ndog.speak();\ncat.speak();\n\nconsole.log("Info:", dog.info);\nconsole.log("Is Animal?", dog instanceof Animal); // true`
      },
      {
        label: "Inheritance",
        code: `class Vehicle {\n  constructor(brand, speed) {\n    this.brand = brand;\n    this.speed = speed;\n  }\n  \n  describe() {\n    console.log(this.brand + " — " + this.speed + " mph");\n  }\n}\n\nclass Car extends Vehicle {\n  constructor(brand, speed, doors) {\n    super(brand, speed); // call parent constructor\n    this.doors = doors;\n  }\n  \n  describe() {\n    super.describe(); // call parent method\n    console.log("  Doors: " + this.doors);\n  }\n}\n\nclass ElectricCar extends Car {\n  constructor(brand, speed, doors, range) {\n    super(brand, speed, doors);\n    this.range = range;\n  }\n  \n  describe() {\n    super.describe();\n    console.log("  Range: " + this.range + " miles ⚡");\n  }\n}\n\nconst tesla = new ElectricCar("Tesla", 155, 4, 350);\ntesla.describe();\n\nconsole.log("\\nIs Car?", tesla instanceof Car);       // true\nconsole.log("Is Vehicle?", tesla instanceof Vehicle); // true`
      }
    ],
    keyPoints: [
      "Classes are syntactic sugar over JavaScript's prototype-based inheritance",
      "<code>super()</code> must be called in child constructor before using <code>this</code>",
      "Use getters/setters for computed or validated properties",
      "<code>instanceof</code> checks the entire prototype chain"
    ]
  },
  {
    id: 14,
    title: "Local Storage",
    icon: "fas fa-database",
    explanation: `
      <h3><i class="fas fa-info-circle"></i> localStorage API</h3>
      <p>The <code>localStorage</code> API lets you persist data in the browser across page reloads:</p>
      <ul>
        <li><code>setItem(key, value)</code> — store a string value</li>
        <li><code>getItem(key)</code> — retrieve a value</li>
        <li><code>removeItem(key)</code> — delete a key</li>
        <li><code>clear()</code> — remove all stored data</li>
      </ul>
      <p>Since localStorage only stores strings, use <code>JSON.stringify()</code> and <code>JSON.parse()</code> for objects and arrays.</p>
    `,
    examples: [
      {
        label: "Basic Usage",
        code: `// Store values\nlocalStorage.setItem("username", "Alice");\nlocalStorage.setItem("theme", "dark");\n\n// Retrieve values\nconst username = localStorage.getItem("username");\nconsole.log("Username:", username);\n\n// Check if key exists\nconst lang = localStorage.getItem("language");\nconsole.log("Language:", lang); // null (not set)\n\n// Remove a single item\nlocalStorage.removeItem("theme");\nconsole.log("Theme:", localStorage.getItem("theme")); // null\n\n// Store and retrieve objects using JSON\nconst settings = {\n  fontSize: 16,\n  darkMode: true,\n  notifications: ["email", "sms"]\n};\n\nlocalStorage.setItem("settings", JSON.stringify(settings));\n\nconst loaded = JSON.parse(localStorage.getItem("settings"));\nconsole.log("\\nSettings:", loaded);\nconsole.log("Dark mode?", loaded.darkMode);`
      },
      {
        label: "Practical Example",
        code: `// Todo list with localStorage\nfunction getTodos() {\n  const data = localStorage.getItem("todos");\n  return data ? JSON.parse(data) : [];\n}\n\nfunction saveTodos(todos) {\n  localStorage.setItem("todos", JSON.stringify(todos));\n}\n\nfunction addTodo(text) {\n  const todos = getTodos();\n  todos.push({ id: Date.now(), text, done: false });\n  saveTodos(todos);\n  return todos;\n}\n\n// Add some todos\nlet todos = addTodo("Learn JavaScript");\ntodos = addTodo("Build a project");\ntodos = addTodo("Practice daily");\n\nconsole.log("Todos:", getTodos());\n\n// Mark one as done\ntodos[0].done = true;\nsaveTodos(todos);\n\nconsole.log("\\nUpdated:", getTodos());\nconsole.log("Total:", getTodos().length + " todos");\n\n// Clean up demo data\nlocalStorage.removeItem("todos");`
      }
    ],
    keyPoints: [
      "<code>localStorage</code> persists data even after browser is closed (no expiry)",
      "Always use <code>JSON.stringify()</code> to store objects/arrays",
      "Use <code>JSON.parse()</code> to retrieve objects/arrays",
      "<code>localStorage</code> has ~5MB limit per origin — use for small data only"
    ]
  }
];

// ========== APP STATE ==========
let currentTopicIndex = -1;
let currentExampleIndex = 0;
const STORAGE_KEY = 'js-mastery-progress';

// ========== DOM REFERENCES ==========
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const sidebar = $('#sidebar');
const sidebarOverlay = $('#sidebarOverlay');
const menuToggle = $('#menuToggle');
const topicNav = $('#topicNav');
const progressFill = $('#progressFill');
const progressPercent = $('#progressPercent');
const welcomeScreen = $('#welcomeScreen');
const topicScreen = $('#topicScreen');
const topicTitle = $('#topicTitle');
const topicNumber = $('#topicNumber');
const topicIcon = $('#topicIcon');
const explanationContent = $('#explanationContent');
const codeTabs = $('#codeTabs');
const codeEditor = $('#codeEditor');
const outputContent = $('#outputContent');
const keyPointsList = $('#keyPointsList');
const startBtn = $('#startLearning');
const prevBtn = $('#prevTopic');
const nextBtn = $('#nextTopic');
const runBtn = $('#runCode');
const copyBtn = $('#copyCode');
const clearBtn = $('#clearOutput');
const markCompleteBtn = $('#markComplete');
const resetBtn = $('#resetProgress');

// ========== PROGRESS MANAGEMENT ==========
function getProgress() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function isCompleted(topicId) {
  return getProgress()[topicId] === true;
}

function toggleComplete(topicId) {
  const progress = getProgress();
  progress[topicId] = !progress[topicId];
  saveProgress(progress);
  updateProgressUI();
  renderSidebar();
}

function updateProgressUI() {
  const progress = getProgress();
  const completed = topics.filter(t => progress[t.id]).length;
  const percent = Math.round((completed / topics.length) * 100);
  progressFill.style.width = percent + '%';
  progressPercent.textContent = percent + '%';
}

// ========== SIDEBAR RENDERING ==========
function renderSidebar() {
  const progress = getProgress();
  topicNav.innerHTML = topics.map((topic, i) => {
    const isActive = i === currentTopicIndex;
    const done = progress[topic.id];
    const classes = ['topic-item'];
    if (isActive) classes.push('active');
    if (done) classes.push('completed');
    return `
      <div class="${classes.join(' ')}" data-index="${i}" style="animation-delay: ${i * 0.04}s">
        <div class="topic-num"><span>${topic.id}</span></div>
        <span class="topic-label">${topic.title}</span>
      </div>
    `;
  }).join('');

  // Attach click handlers
  $$('.topic-item').forEach(item => {
    item.addEventListener('click', () => {
      const idx = parseInt(item.dataset.index);
      loadTopic(idx);
      closeSidebar();
    });
  });
}

// ========== TOPIC LOADING ==========
function loadTopic(index) {
  if (index < 0 || index >= topics.length) return;

  currentTopicIndex = index;
  currentExampleIndex = 0;
  const topic = topics[index];

  // Switch screens
  welcomeScreen.style.display = 'none';
  topicScreen.style.display = 'block';

  // Animate in
  topicScreen.style.animation = 'none';
  topicScreen.offsetHeight; // reflow
  topicScreen.style.animation = 'fadeInUp 0.5s ease-out';

  // Header
  topicTitle.textContent = topic.title;
  topicNumber.textContent = `Topic ${topic.id}`;
  topicIcon.className = topic.icon;

  // Explanation
  explanationContent.innerHTML = topic.explanation;

  // Code tabs
  renderCodeTabs(topic);
  loadExample(0);

  // Key points
  keyPointsList.innerHTML = topic.keyPoints
    .map(point => `<li>${point}</li>`)
    .join('');

  // Nav buttons
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === topics.length - 1;

  // Complete button state
  updateCompleteButton();

  // Update sidebar
  renderSidebar();

  // Clear output
  clearOutput();

  // Scroll to top
  $('#mainContent').scrollTo({ top: 0, behavior: 'smooth' });
}

function renderCodeTabs(topic) {
  codeTabs.innerHTML = topic.examples.map((ex, i) => `
    <button class="code-tab ${i === 0 ? 'active' : ''}" data-index="${i}">
      ${ex.label}
    </button>
  `).join('');

  $$('.code-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const idx = parseInt(tab.dataset.index);
      loadExample(idx);
    });
  });
}

function loadExample(index) {
  const topic = topics[currentTopicIndex];
  if (!topic || !topic.examples[index]) return;

  currentExampleIndex = index;
  const example = topic.examples[index];

  // Update editor
  codeEditor.textContent = example.code;

  // Update active tab
  $$('.code-tab').forEach((tab, i) => {
    tab.classList.toggle('active', i === index);
  });
}

// ========== CODE EXECUTION ==========
function runCode() {
  const code = codeEditor.textContent || codeEditor.innerText;
  const outputs = [];

  // Create sandboxed console
  const sandboxConsole = {
    log: (...args) => outputs.push({ type: 'log', text: formatArgs(args) }),
    error: (...args) => outputs.push({ type: 'error', text: formatArgs(args) }),
    warn: (...args) => outputs.push({ type: 'warn', text: formatArgs(args) }),
    info: (...args) => outputs.push({ type: 'log', text: formatArgs(args) }),
    table: (data) => outputs.push({ type: 'log', text: JSON.stringify(data, null, 2) }),
    clear: () => { outputs.length = 0; }
  };

  try {
    // Wrap in function to provide sandboxed console
    const wrappedCode = `
      (function(console) {
        ${code}
      })
    `;
    const fn = eval(wrappedCode);
    fn(sandboxConsole);
  } catch (error) {
    outputs.push({ type: 'error', text: `❌ ${error.name}: ${error.message}` });
  }

  // Render output
  if (outputs.length === 0) {
    outputContent.innerHTML = '<span class="output-placeholder">No output. Add console.log() to see results.</span>';
  } else {
    outputContent.innerHTML = outputs.map(o => {
      const cls = o.type === 'error' ? 'output-error' : o.type === 'warn' ? 'output-warn' : 'output-log';
      return `<div class="output-line ${cls}">${escapeHtml(o.text)}</div>`;
    }).join('');
  }

  // Run button animation
  runBtn.innerHTML = '<i class="fas fa-check"></i><span>Done!</span>';
  runBtn.style.background = 'rgba(16, 185, 129, 0.2)';
  setTimeout(() => {
    runBtn.innerHTML = '<i class="fas fa-play"></i><span>Run</span>';
    runBtn.style.background = '';
  }, 1500);
}

function formatArgs(args) {
  return args.map(arg => {
    if (arg === null) return 'null';
    if (arg === undefined) return 'undefined';
    if (typeof arg === 'object') {
      try {
        return JSON.stringify(arg);
      } catch {
        return String(arg);
      }
    }
    return String(arg);
  }).join(' ');
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function clearOutput() {
  outputContent.innerHTML = '<span class="output-placeholder">Click "Run" to see the output here...</span>';
}

// ========== COPY CODE ==========
function copyCode() {
  const code = codeEditor.textContent || codeEditor.innerText;
  navigator.clipboard.writeText(code).then(() => {
    copyBtn.innerHTML = '<i class="fas fa-check"></i><span>Copied!</span>';
    copyBtn.classList.add('copied');
    setTimeout(() => {
      copyBtn.innerHTML = '<i class="fas fa-copy"></i><span>Copy</span>';
      copyBtn.classList.remove('copied');
    }, 2000);
  }).catch(() => {
    // Fallback for older browsers
    const textarea = document.createElement('textarea');
    textarea.value = code;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    copyBtn.innerHTML = '<i class="fas fa-check"></i><span>Copied!</span>';
    copyBtn.classList.add('copied');
    setTimeout(() => {
      copyBtn.innerHTML = '<i class="fas fa-copy"></i><span>Copy</span>';
      copyBtn.classList.remove('copied');
    }, 2000);
  });
}

// ========== MARK COMPLETE ==========
function updateCompleteButton() {
  if (currentTopicIndex < 0) return;
  const topic = topics[currentTopicIndex];
  const done = isCompleted(topic.id);
  if (done) {
    markCompleteBtn.innerHTML = '<i class="fas fa-check-circle"></i><span>Completed ✅</span>';
    markCompleteBtn.classList.add('completed');
  } else {
    markCompleteBtn.innerHTML = '<i class="fas fa-check-circle"></i><span>Mark as Complete</span>';
    markCompleteBtn.classList.remove('completed');
  }
}

// ========== SIDEBAR TOGGLE (MOBILE) ==========
function openSidebar() {
  sidebar.classList.add('open');
  sidebarOverlay.classList.add('active');
  sidebarOverlay.style.display = 'block';
}

function closeSidebar() {
  sidebar.classList.remove('open');
  sidebarOverlay.classList.remove('active');
  setTimeout(() => {
    if (!sidebar.classList.contains('open')) {
      sidebarOverlay.style.display = 'none';
    }
  }, 300);
}

// ========== EVENT LISTENERS ==========
// Start learning
startBtn.addEventListener('click', () => loadTopic(0));

// Navigation
prevBtn.addEventListener('click', () => loadTopic(currentTopicIndex - 1));
nextBtn.addEventListener('click', () => loadTopic(currentTopicIndex + 1));

// Code actions
runBtn.addEventListener('click', runCode);
copyBtn.addEventListener('click', copyCode);
clearBtn.addEventListener('click', clearOutput);

// Mark complete
markCompleteBtn.addEventListener('click', () => {
  if (currentTopicIndex < 0) return;
  toggleComplete(topics[currentTopicIndex].id);
  updateCompleteButton();
});

// Reset progress
resetBtn.addEventListener('click', () => {
  if (confirm('Reset all progress? This cannot be undone.')) {
    localStorage.removeItem(STORAGE_KEY);
    updateProgressUI();
    renderSidebar();
    updateCompleteButton();
  }
});

// Mobile sidebar
menuToggle.addEventListener('click', () => {
  if (sidebar.classList.contains('open')) {
    closeSidebar();
  } else {
    openSidebar();
  }
});

sidebarOverlay.addEventListener('click', closeSidebar);

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  // Ctrl/Cmd + Enter to run code
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    runCode();
  }
  // Arrow keys for navigation (only when not editing)
  if (e.target === document.body || e.target.tagName === 'BUTTON') {
    if (e.key === 'ArrowLeft' && currentTopicIndex > 0) {
      loadTopic(currentTopicIndex - 1);
    }
    if (e.key === 'ArrowRight' && currentTopicIndex < topics.length - 1) {
      loadTopic(currentTopicIndex + 1);
    }
  }
});

// Handle Tab key in code editor for indentation
codeEditor.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    e.preventDefault();
    const selection = window.getSelection();
    const range = selection.getRangeAt(0);
    const tabNode = document.createTextNode('  ');
    range.insertNode(tabNode);
    range.setStartAfter(tabNode);
    range.setEndAfter(tabNode);
    selection.removeAllRanges();
    selection.addRange(range);
  }
});

// ========== INITIALIZATION ==========
function init() {
  renderSidebar();
  updateProgressUI();
}

// Start the app
init();
