export const CURRICULUM = {
  languages: ['python', 'javascript'],
  stages: [
    {
      id: 'stage-1',
      title: 'Boot Camp: Variables & I/O',
      description: 'Your first drop into the code zone. Master variables, data types, and talking to the terminal.',
      difficulty: 'Recruit',
      level: 1,
      xpReward: 100,
      requiredLevel: 1,
      concepts: ['Variables', 'Data Types', 'Print/Input', 'Type Conversion'],
      lessons: [
        {
          id: 'l-1-0', title: 'Variables & Assignment', conceptTag: 'Variables',
          explanation: 'A variable is a named box that stores a value. In Python you create one simply by writing name = value — no type declarations needed. The value can be a number, text, or true/false, and you can reassign it at any time.',
          exampleCode: `name = "Corporal"
rank = 1
is_active = True
health = 98.6

print(f"Soldier: {name}")
print(f"Rank: {rank}")
print(f"Active: {is_active}")
print(f"Temperature: {health}°F")
print(f"Type of rank: {type(rank).__name__}")`,
          exampleInput: '',
          tryItPrompt: 'Create three variables — your callsign (string), your level (int), and your score (float). Print all three on one line.',
          tryItStarter: `# Create your soldier's stats\ncallsign = ""\nlevel = 0\nscore = 0.0\n\n# Print them all on one line\nprint(callsign, level, score)\n`,
          tryItInput: ''
        },
        {
          id: 'l-1-1', title: 'Data Types & Type Conversion', conceptTag: 'Data Types',
          explanation: 'Python has four core types: int (whole numbers), float (decimals), str (text in quotes), and bool (True/False). When you read user input it always arrives as a string — you must convert it with int() or float() before doing arithmetic.',
          exampleCode: `x = 42          # int
y = 3.14        # float
z = "Python"    # str
flag = False    # bool

print(type(x).__name__, type(y).__name__, type(z).__name__, type(flag).__name__)

# Type conversion
as_float = float(x)    # 42.0
as_str   = str(x)      # "42"
as_int   = int(y)      # 3  (truncates, does NOT round)

print(f"{x} -> float: {as_float}")
print(f"{x} -> string: '{as_str}'")
print(f"{y} -> int: {as_int}")

# Careful: int("3.14") FAILS — go via float first
safe = int(float("3.14"))
print(f"int(float('3.14')) = {safe}")`,
          exampleInput: '',
          tryItPrompt: 'Ask Python: what is type("42"), type(42), and type(42.0)? Also convert the string "007" to int and print it * 3.',
          tryItStarter: `print(type("42"))
print(type(42))
print(type(42.0))

# Convert string to int, multiply
num = int("")   # fill in the string
print(num * 3)
`,
          tryItInput: ''
        },
        {
          id: 'l-1-2', title: 'User Input', conceptTag: 'Print/Input',
          explanation: 'input() pauses the program and waits for the user to type something, then returns it as a string. Always store the result in a variable, and always convert to int/float before arithmetic. The string you pass to input() is shown as a prompt.',
          exampleCode: `# In this sandbox the "user input" comes from the lines below the code.
# input() reads them one by one — just like a real terminal.

name = input("Enter your name: ")
age  = int(input("Enter your age: "))

year_born = 2025 - age

print(f"Hello, {name}!")
print(f"You were born around {year_born}.")
print(f"In 5 years you will be {age + 5}.")`,
          exampleInput: 'Ghost\n22',
          tryItPrompt: 'Read two numbers from input and print their sum, difference, and product.',
          tryItStarter: `a = int(input("First number: "))
b = int(input("Second number: "))

# Print sum, difference, product
`,
          tryItInput: '8\n3'
        },
        {
          id: 'l-1-3', title: 'String Formatting', conceptTag: 'Print/Input',
          explanation: 'f-strings (f"...") are the modern way to embed variables inside text — just put curly braces {} around any expression. You can add format specs like {price:.2f} for 2 decimal places, or {n:,} for thousands separators.',
          exampleCode: `player = "Ghost"
score  = 9876543
level  = 7
hp     = 87.5

# Basic f-string
print(f"{player} — Level {level}")

# Number formatting
print(f"Score: {score:,}")          # comma thousands separator
print(f"HP: {hp:.1f}%")            # 1 decimal place
print(f"Hex score: {score:#x}")    # hex representation

# Useful string methods
tag = "call of coders"
print(tag.upper())
print(tag.title())
print(tag.replace("coders", "champions"))
print(f"Length: {len(tag)} chars, {len(tag.split())} words")`,
          exampleInput: '',
          tryItPrompt: 'Format a price tag: read an item name and price (float), print "Item: [name] — Price: ₹[price with 2 decimals]".',
          tryItStarter: `item  = input("Item name: ")
price = float(input("Price: "))

# Format and print the price tag
`,
          tryItInput: 'Coffee\n49.9'
        },
        {
          id: 'l-1-4', title: 'Arithmetic & Operators', conceptTag: 'Type Conversion',
          explanation: 'Python has seven arithmetic operators. // is integer (floor) division — it drops the decimal. % (modulo) gives the remainder. ** is power. These three trip up beginners the most, so practise them now.',
          exampleCode: `a, b = 17, 5

print(f"{a} + {b}  = {a + b}")
print(f"{a} - {b}  = {a - b}")
print(f"{a} * {b}  = {a * b}")
print(f"{a} / {b}  = {a / b}")    # float division: 3.4
print(f"{a} // {b} = {a // b}")   # floor division: 3
print(f"{a} % {b}  = {a % b}")    # remainder: 2
print(f"{a} ** {b} = {a ** b}")   # power: 1419857

# Compound assignment — shorthand for hp = hp - 35
hp = 100
hp -= 35
hp += 10
print(f"HP after combat: {hp}")

# Classic use of modulo: even/odd check
for n in [4, 7, 12, 9]:
    parity = "even" if n % 2 == 0 else "odd"
    print(f"{n} is {parity}")`,
          exampleInput: '',
          tryItPrompt: 'Read a number of seconds (int). Print how many full minutes and remaining seconds it contains (e.g., 137 → "2 min 17 sec").',
          tryItStarter: `total = int(input("Seconds: "))

minutes = 0   # replace with correct expression
seconds = 0   # replace with correct expression

print(f"{minutes} min {seconds} sec")
`,
          tryItInput: '137'
        },
        {
          id: 'l-1-5', title: 'String Methods Deep Dive', conceptTag: 'Data Types',
          explanation: 'Strings have dozens of built-in methods. The most useful: upper()/lower() for case, strip() to remove whitespace, split() to tokenize, join() to combine, replace() to substitute, find() to locate substrings, and startswith()/endswith() for prefix/suffix checks. They all return new strings — strings are immutable.',
          exampleCode: `msg = "  Hello, World!  "

print(msg.strip())              # remove leading/trailing spaces
print(msg.strip().lower())      # lowercase
print(msg.strip().upper())      # uppercase
print(msg.strip().title())      # Title Case

# split and join
csv = "alpha,bravo,charlie,delta"
words = csv.split(",")          # ['alpha', 'bravo', 'charlie', 'delta']
print(words)
print(" | ".join(words))        # rejoin with separator

# find, replace, check
sentence = "The quick brown fox"
print(sentence.find("brown"))   # 10 (index)
print(sentence.replace("fox", "wolf"))
print(sentence.startswith("The"))
print(sentence.endswith("fox"))
print("quick" in sentence)      # membership test`,
          exampleInput: '',
          tryItPrompt: 'Take the string "   python is awesome   ", strip it, title-case it, then split by spaces and print each word on its own line with its character count.',
          tryItStarter: `s = "   python is awesome   "
clean = s.strip().title()
words = clean.split()
for word in words:
    print(f"{word}: {len(word)} chars")
`,
          tryItInput: ''
        },
        {
          id: 'l-1-6', title: 'Multi-language: JS & TypeScript', conceptTag: 'Variables',
          explanation: 'JavaScript and TypeScript use let/const instead of just assignment. TypeScript adds type annotations (x: number) to catch mistakes at compile time. Both use console.log() instead of print(). The logic is the same — only the syntax changes.',
          exampleCode: `// JavaScript — run by selecting "JavaScript" above
const name = "Ghost";      // const = can't reassign
let hp = 100;              // let = can reassign
hp -= 35;

console.log(\`Soldier: \${name}\`);
console.log(\`HP: \${hp}\`);
console.log(typeof name);  // "string"
console.log(typeof hp);    // "number"

// Type conversion (same idea as Python)
const ageStr = "22";
const age = parseInt(ageStr);
console.log(age + 1);      // 23 (number math)
console.log(ageStr + 1);   // "221" (string concat — careful!)`,
          exampleInput: '',
          tryItPrompt: 'In JavaScript, create a const for your name and a let for your score. Add 100 to the score, then print both using template literals.',
          tryItStarter: `const name = "YourName";
let score = 0;
score += 100;
console.log(\`\${name} scored \${score} points\`);
`,
          tryItInput: ''
        },
      ],
      challenge: {
        id: 'ch-1-main',
        title: 'Operation: First Contact',
        description: 'Write a program that asks for the user\'s name and age, then prints: "Welcome, [name]! In 10 years you will be [age+10]."',
        difficulty: 'easy',
        points: 50,
        hints: [
          { text: 'Use input() to get user input', cost: 10 },
          { text: 'Store the result of input() in a variable: name = input("Enter name: ")', cost: 20 },
          { text: 'Convert age to integer using int(): age = int(input("Enter age: "))', cost: 30 },
        ],
        testCases: [
          { input: 'Alice\n25', expected: 'Welcome, Alice! In 10 years you will be 35.' },
          { input: 'Bob\n16', expected: 'Welcome, Bob! In 10 years you will be 26.' },
          { input: 'Raj\n30', expected: 'Welcome, Raj! In 10 years you will be 40.' },
        ],
        starterCode: { python: '# Begin your mission...\n', javascript: '// Begin your mission...\n' },
        solution: {
          python: 'name = input("Enter name: ")\nage = int(input("Enter age: "))\nprint(f"Welcome, {name}! In 10 years you will be {age + 10}.")',
          javascript: 'const readline = require("readline");\nconst rl = readline.createInterface({ input: process.stdin });\nconst lines = [];\nrl.on("line", l => lines.push(l.trim()));\nrl.on("close", () => {\n  const name = lines[0];\n  const age = parseInt(lines[1]);\n  console.log(`Welcome, ${name}! In 10 years you will be ${age + 10}.`);\n});'
        }
      },
      sideQuests: [
        {
          id: 'sq-1-1', title: 'Calculator Recruit',
          description: 'Build a calculator: input two numbers and an operator (+,-,*,/), output the result.',
          difficulty: 'easy', points: 30,
          hints: [{ text: 'Use if/elif to check the operator', cost: 10 }],
          testCases: [{ input: '5\n3\n+', expected: '8' }, { input: '10\n4\n-', expected: '6' }, { input: '6\n7\n*', expected: '42' }, { input: '15\n3\n/', expected: '5.0' }]
        },
        {
          id: 'sq-1-2', title: 'Celsius to Fahrenheit',
          description: 'Convert temperature: input Celsius, output Fahrenheit (F = C * 9/5 + 32). Round to 1 decimal.',
          difficulty: 'easy', points: 30,
          hints: [{ text: 'F = C * 9/5 + 32', cost: 10 }],
          testCases: [{ input: '0', expected: '32.0' }, { input: '100', expected: '212.0' }, { input: '-40', expected: '-40.0' }]
        },
        {
          id: 'sq-1-3', title: 'Swap Variables',
          description: 'Input two numbers a and b. Swap them WITHOUT using a third variable. Print them swapped.',
          difficulty: 'easy', points: 35,
          hints: [{ text: 'a, b = b, a is valid in Python', cost: 15 }],
          testCases: [{ input: '3\n7', expected: '7\n3' }, { input: '100\n200', expected: '200\n100' }]
        },
        {
          id: 'sq-1-4', title: 'String Repetition',
          description: 'Input a word and a number n. Print the word n times on one line separated by spaces.',
          difficulty: 'easy', points: 30,
          hints: [{ text: 'String multiplication: word * n or " ".join([word]*n)', cost: 10 }],
          testCases: [{ input: 'hello\n3', expected: 'hello hello hello' }, { input: 'go\n5', expected: 'go go go go go' }]
        },
        {
          id: 'sq-1-5', title: 'Modulo Master',
          description: 'Input a number. Print "even" if divisible by 2, "odd" otherwise, then print its remainder when divided by 7.',
          difficulty: 'easy', points: 35,
          hints: [{ text: 'Use the % operator to get remainder', cost: 10 }],
          testCases: [{ input: '14', expected: 'even\n0' }, { input: '9', expected: 'odd\n2' }, { input: '21', expected: 'odd\n0' }]
        },
        {
          id: 'sq-1-6', title: 'Area of Shapes',
          description: 'Input shape name (circle/square/rectangle) and dimensions. Output the area rounded to 2 decimals.',
          difficulty: 'medium', points: 40,
          hints: [{ text: 'Circle: π*r², Square: s², Rectangle: l*w. Use math.pi for π', cost: 20 }],
          testCases: [{ input: 'circle\n5', expected: '78.54' }, { input: 'square\n4', expected: '16.00' }, { input: 'rectangle\n3\n6', expected: '18.00' }]
        },
        {
          id: 'sq-1-7', title: 'String Inspector',
          description: 'Input a sentence. Print: its length, number of words, number of vowels (a,e,i,o,u), and it reversed.',
          difficulty: 'medium', points: 45,
          hints: [{ text: 'len(), split(), count vowels with a loop, reversed with [::-1]', cost: 20 }],
          testCases: [{ input: 'hello world', expected: '11\n2\n3\ndlrow olleh' }]
        },
        {
          id: 'sq-1-8', title: 'BMI Calculator',
          description: 'Input weight (kg) and height (m). Calculate BMI = weight/height². Print BMI and category (Underweight/Normal/Overweight/Obese).',
          difficulty: 'medium', points: 45,
          hints: [{ text: 'BMI < 18.5: Underweight, 18.5-24.9: Normal, 25-29.9: Overweight, >=30: Obese', cost: 20 }],
          testCases: [{ input: '70\n1.75', expected: '22.86\nNormal' }, { input: '50\n1.80', expected: '15.43\nUnderweight' }]
        },
        {
          id: 'sq-1-9', title: 'Number Base Converter',
          description: 'Input a decimal number. Print it in binary, octal, and hexadecimal (without prefixes like 0b, 0o, 0x).',
          difficulty: 'medium', points: 50,
          hints: [{ text: 'bin(), oct(), hex() return strings with prefixes. Use [2:] to strip them', cost: 25 }],
          testCases: [{ input: '255', expected: '11111111\n377\nff' }, { input: '42', expected: '101010\n52\n2a' }]
        },
        {
          id: 'sq-1-10', title: 'ASCII Art Name',
          description: 'Input your name. Print each character in title case on a separate line with its ASCII code beside it.',
          difficulty: 'medium', points: 50,
          hints: [{ text: 'ord(char) gives ASCII code. Iterate over the string with a for loop', cost: 20 }],
          testCases: [{ input: 'abc', expected: 'A 65\nB 66\nC 67' }, { input: 'hi', expected: 'H 72\nI 73' }]
        }
      ]
    },
    {
      id: 'stage-2',
      title: 'Control Fire: Conditionals & Loops',
      description: 'Take control of your code\'s destiny. Branch paths, repeat operations, defeat the loop boss.',
      difficulty: 'Corporal',
      level: 2,
      xpReward: 150,
      requiredLevel: 2,
      concepts: ['if/elif/else', 'for loops', 'while loops', 'break/continue', 'range()'],
      lessons: [
        {
          id: 'l-2-0', title: 'if / elif / else', conceptTag: 'if/elif/else',
          explanation: 'Conditionals let your program make decisions. Python uses indentation (4 spaces) to define which code belongs inside each branch. elif means "else if" — check it only when the previous condition was False.',
          exampleCode: `score = 73

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
elif score >= 60:
    grade = "D"
else:
    grade = "F"

print(f"Score {score} → Grade {grade}")

# One-liner (ternary expression)
status = "PASS" if score >= 60 else "FAIL"
print(f"Status: {status}")

# Multiple conditions with and / or
hp, ammo = 45, 0
if hp < 50 and ammo == 0:
    print("Critical: low HP and no ammo!")
elif hp < 50 or ammo == 0:
    print("Warning: resource low")
else:
    print("All good")`,
          exampleInput: '',
          tryItPrompt: 'Read a temperature (int). Print "Freezing" if below 0, "Cold" if 0-14, "Warm" if 15-29, "Hot" if 30 or above.',
          tryItStarter: `temp = int(input("Temperature: "))

# Add your if/elif/else here
`,
          tryItInput: '22'
        },
        {
          id: 'l-2-1', title: 'for loops & range()', conceptTag: 'for loops',
          explanation: 'A for loop repeats a block of code for each item in a sequence. range(n) produces numbers 0 to n-1. range(start, stop, step) gives you full control. Use enumerate() to get both index and value at once.',
          exampleCode: `# Basic range
for i in range(5):
    print(f"Round {i}")

print("---")

# Start, stop, step
for n in range(10, 0, -2):
    print(n, end=" ")
print()

# Loop over a string
for char in "SNIPER":
    print(char, end="-")
print()

# enumerate gives (index, value)
missions = ["Recon", "Assault", "Extract"]
for idx, m in enumerate(missions, start=1):
    print(f"  {idx}. {m}")`,
          exampleInput: '',
          tryItPrompt: 'Print a countdown from 10 to 1, then "Blast off!". Each number on its own line.',
          tryItStarter: `# Use range() with the right arguments
for n in range(0, 0):   # fix the range
    print(n)

print("Blast off!")
`,
          tryItInput: ''
        },
        {
          id: 'l-2-2', title: 'while loops', conceptTag: 'while loops',
          explanation: 'A while loop keeps running as long as its condition is True. It is ideal when you do not know in advance how many iterations you need. Always make sure something inside the loop will eventually make the condition False — otherwise you get an infinite loop.',
          exampleCode: `# Basic countdown
count = 5
while count > 0:
    print(f"T-minus {count}...")
    count -= 1          # MUST update, or infinite loop
print("Liftoff!")

print("---")

# Common pattern: keep asking until valid input
# (simulated with a list acting as a queue)
attempts = ["abc", "0", "42"]
i = 0
while True:
    guess = attempts[i]; i += 1
    if guess.isdigit() and int(guess) > 0:
        print(f"Valid number: {guess}")
        break
    print(f"'{guess}' is not a positive number, try again")`,
          exampleInput: '',
          tryItPrompt: 'Simulate summing numbers until the total exceeds 100. Print each running total and stop when it does.',
          tryItStarter: `numbers = [15, 22, 8, 37, 19, 11, 30]
total = 0
idx = 0

while total <= 100 and idx < len(numbers):
    total += numbers[idx]
    idx += 1
    print(f"Running total: {total}")

print(f"Stopped at: {total}")
`,
          tryItInput: ''
        },
        {
          id: 'l-2-3', title: 'break & continue', conceptTag: 'break/continue',
          explanation: 'break exits the loop immediately. continue skips the rest of the current iteration and jumps to the next one. Both work in for and while loops. Use them sparingly — a loop with too many breaks/continues is hard to read.',
          exampleCode: `print("--- break: stop when target found ---")
targets = [3, 7, 1, 9, 4, 6, 2, 8, 5]
target = 4
for i, t in enumerate(targets):
    if t == target:
        print(f"Target {target} found at index {i}!")
        break
    print(f"Checking index {i}: {t}")

print()
print("--- continue: skip negative numbers ---")
data = [5, -3, 8, -1, 2, -7, 4]
total = 0
for n in data:
    if n < 0:
        continue    # skip negatives
    total += n
    print(f"Added {n}, running total = {total}")`,
          exampleInput: '',
          tryItPrompt: 'Loop through 1 to 20. Skip multiples of 3 (continue). Stop entirely when you hit a multiple of 7 that is also even (break). Print each number you process.',
          tryItStarter: `for n in range(1, 21):
    if n % 3 == 0:
        pass   # change to continue
    if n % 7 == 0 and n % 2 == 0:
        pass   # change to break
    print(n)
`,
          tryItInput: ''
        },
        {
          id: 'l-2-4', title: 'Loop Patterns', conceptTag: 'range()',
          explanation: 'Three patterns appear in almost every loop you will ever write: the accumulator (build up a value), the search (find first match), and the count (tally occurrences). Recognise the pattern and the code writes itself.',
          exampleCode: `numbers = [4, 7, 2, 9, 1, 5, 8, 3, 6]

# Pattern 1: Accumulator
total = 0
for n in numbers:
    total += n
print(f"Sum: {total}, Average: {total/len(numbers):.2f}")

# Pattern 2: Search (find first)
target = 5
found_at = -1
for i, n in enumerate(numbers):
    if n == target:
        found_at = i
        break
print(f"{target} found at index {found_at}")

# Pattern 3: Count occurrences
even_count = 0
for n in numbers:
    if n % 2 == 0:
        even_count += 1
print(f"Even numbers: {even_count}")

# Pattern 4: Build new list
doubled = []
for n in numbers:
    doubled.append(n * 2)
print(f"Doubled: {doubled}")`,
          exampleInput: '',
          tryItPrompt: 'Read 5 integers. Print the largest, smallest, sum, and count of numbers greater than the average.',
          tryItStarter: `nums = []
for _ in range(5):
    nums.append(int(input()))

# Calculate and print largest, smallest, sum, count > average
`,
          tryItInput: '8\n3\n15\n6\n11'
        },
        {
          id: 'l-2-5', title: 'Comprehensions as Loop Shortcuts', conceptTag: 'for loops',
          explanation: 'List comprehensions condense a for-loop-plus-append into one readable line. The pattern is: [expression for item in iterable if condition]. They are not magic — they are just a for loop written inline. Master them and your code shrinks by half.',
          exampleCode: `# These two are equivalent:
# --- long form ---
squares_long = []
for n in range(1, 6):
    squares_long.append(n ** 2)

# --- comprehension ---
squares = [n ** 2 for n in range(1, 6)]
print(squares)          # [1, 4, 9, 16, 25]

# With filter condition
even_sq = [n**2 for n in range(1, 11) if n % 2 == 0]
print(even_sq)          # [4, 16, 36, 64, 100]

# String comprehension
words = ["hello", "world", "python"]
upper = [w.upper() for w in words if len(w) > 4]
print(upper)

# Nested: flatten a 2D list
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
flat = [x for row in matrix for x in row]
print(flat)`,
          exampleInput: '',
          tryItPrompt: 'Using a comprehension, create a list of all multiples of 3 between 1 and 50 that are also odd. Print the list and its sum.',
          tryItStarter: `# Your comprehension here
multiples = [n for n in range(1, 51) if n % 3 == 0 and n % 2 != 0]
print(multiples)
print(f"Sum: {sum(multiples)}")
`,
          tryItInput: ''
        },
        {
          id: 'l-2-6', title: 'Multi-language: JS Loops & Control', conceptTag: 'for loops',
          explanation: 'JavaScript has for...of (like Python for x in list) and traditional for (i=0; i<n; i++) loops. TypeScript is identical but lets you type your arrays. break and continue work exactly the same in all three languages.',
          exampleCode: `// JavaScript
const nums = [4, 7, 2, 9, 1, 5, 8];

// for...of — like Python's "for x in list"
let total = 0;
for (const n of nums) {
  total += n;
}
console.log("Sum:", total);

// Traditional for loop
for (let i = 0; i < nums.length; i++) {
  if (nums[i] % 2 === 0) process.stdout.write(nums[i] + " ");
}
console.log();  // newline

// Array methods (like comprehensions)
const doubled = nums.map(n => n * 2);
const evens   = nums.filter(n => n % 2 === 0);
console.log("Doubled:", doubled);
console.log("Evens:", evens);`,
          exampleInput: '',
          tryItPrompt: 'In JavaScript, use Array.map() to square each number in [1,2,3,4,5], then filter() to keep only those over 10. Print the result.',
          tryItStarter: `const nums = [1, 2, 3, 4, 5];
const result = nums.map(n => n * n).filter(n => n > 10);
console.log(result);
`,
          tryItInput: ''
        },
      ],
      challenge: {
        id: 'ch-2-main',
        title: 'Operation: Collatz Sequence',
        description: 'The Collatz Conjecture: if n is even, divide by 2. If n is odd, multiply by 3 and add 1. Repeat until n=1. Input a number, print each step and the total number of steps taken.',
        difficulty: 'medium',
        points: 75,
        hints: [
          { text: 'Use a while loop that runs while n != 1', cost: 15 },
          { text: 'Check n % 2 == 0 for even, use a counter variable', cost: 25 },
          { text: 'Print n at each step, increment counter each iteration', cost: 35 },
        ],
        testCases: [
          { input: '6', expected: '6\n3\n10\n5\n16\n8\n4\n2\n1\nSteps: 8' },
          { input: '1', expected: '1\nSteps: 0' },
        ],
        starterCode: { python: '# Crack the Collatz code...\n', javascript: '// Crack the Collatz code...\n' },
        solution: { python: 'n = int(input())\nsteps = 0\nprint(n)\nwhile n != 1:\n    if n % 2 == 0:\n        n = n // 2\n    else:\n        n = 3 * n + 1\n    print(n)\n    steps += 1\nprint(f"Steps: {steps}")' }
      },
      sideQuests: [
        { id: 'sq-2-1', title: 'FizzBuzz Commando', description: 'Print numbers 1 to n. "Fizz" for multiples of 3, "Buzz" for 5, "FizzBuzz" for both.', difficulty: 'easy', points: 30, hints: [{ text: 'Check for 15 first (FizzBuzz), then 3, then 5', cost: 15 }], testCases: [{ input: '15', expected: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz' }] },
        { id: 'sq-2-2', title: 'Star Pyramid', description: 'Input n. Print a pyramid of stars: row 1 has 1 star, row 2 has 3, row n has 2n-1, centered.', difficulty: 'medium', points: 40, hints: [{ text: 'Each row i has 2*i-1 stars and n-i spaces before it', cost: 20 }], testCases: [{ input: '4', expected: '   *\n  ***\n *****\n*******' }] },
        { id: 'sq-2-3', title: 'Number Guesser', description: 'Simulate guessing: you have a secret number 42. User guesses. Print "Too low!", "Too high!", or "Correct!" and "Guesses taken: n".', difficulty: 'easy', points: 35, hints: [{ text: 'Use while loop, read guesses until correct', cost: 15 }], testCases: [{ input: '30\n50\n42', expected: 'Too low!\nToo high!\nCorrect!\nGuesses taken: 3' }] },
        { id: 'sq-2-4', title: 'Prime Patrol', description: 'Input n. Print all prime numbers from 2 to n.', difficulty: 'medium', points: 45, hints: [{ text: 'A prime has no divisors from 2 to sqrt(n). Use nested loops.', cost: 20 }], testCases: [{ input: '20', expected: '2\n3\n5\n7\n11\n13\n17\n19' }] },
        { id: 'sq-2-5', title: 'Multiplication Table', description: 'Input n. Print n×n multiplication table, aligned in columns of width 4.', difficulty: 'medium', points: 40, hints: [{ text: 'Use nested for loops and string formatting: f"{val:4}"', cost: 20 }], testCases: [{ input: '3', expected: '   1   2   3\n   2   4   6\n   3   6   9' }] },
        { id: 'sq-2-6', title: 'Sum of Digits Bomb', description: 'Input a number. Keep summing its digits until you get a single digit. Print each intermediate sum.', difficulty: 'medium', points: 45, hints: [{ text: 'Convert to string to iterate digits, repeat until len==1', cost: 20 }], testCases: [{ input: '9999', expected: '36\n9' }, { input: '199', expected: '19\n10\n1' }] },
        { id: 'sq-2-7', title: 'Diamond Driller', description: 'Input n (odd). Print a diamond pattern of stars.', difficulty: 'hard', points: 60, hints: [{ text: 'Top half is like pyramid, bottom half is pyramid inverted', cost: 30 }], testCases: [{ input: '5', expected: '  *\n ***\n*****\n ***\n  *' }] },
        { id: 'sq-2-8', title: 'Fibonacci Sniper', description: 'Input n. Print the first n Fibonacci numbers and identify which are even.', difficulty: 'medium', points: 50, hints: [{ text: 'Start with a=0, b=1. Each next = a+b. Check even with % 2', cost: 20 }], testCases: [{ input: '8', expected: '0 1 1 2 3 5 8 13\nEven: 0 2 8' }] },
        { id: 'sq-2-9', title: 'Pascal\'s Triangle', description: 'Input n. Print first n rows of Pascal\'s triangle.', difficulty: 'hard', points: 65, hints: [{ text: 'Each row starts/ends with 1. Middle elements are sum of two above.', cost: 30 }], testCases: [{ input: '5', expected: '1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1' }] },
        { id: 'sq-2-10', title: 'Balanced Brackets', description: 'Input a string with brackets (),[],{}. Print "Balanced" or "Unbalanced".', difficulty: 'hard', points: 70, hints: [{ text: 'Use a stack (list). Push open brackets, pop on matching close.', cost: 35 }], testCases: [{ input: '({[]})', expected: 'Balanced' }, { input: '([)]', expected: 'Unbalanced' }, { input: '{[}', expected: 'Unbalanced' }] }
      ]
    },
    {
      id: 'stage-3',
      title: 'Data Arsenal: Lists, Dicts & Sets',
      description: 'Build your data arsenal. Master collections that power real programs.',
      difficulty: 'Sergeant',
      level: 3,
      xpReward: 200,
      requiredLevel: 4,
      concepts: ['Lists', 'Tuples', 'Dictionaries', 'Sets', 'List Comprehension'],
      lessons: [
        {
          id: 'l-3-0', title: 'Lists', conceptTag: 'Lists',
          explanation: 'A list is an ordered, mutable (changeable) collection. Items are accessed by zero-based index. Negative indices count from the end: list[-1] is always the last item. Use append() to add, remove() to delete by value, and pop() to delete by index.',
          exampleCode: `squad = ["Alpha", "Bravo", "Charlie"]

squad.append("Delta")           # add to end
squad.insert(1, "Echo")         # insert at index
squad.remove("Bravo")           # remove by value
popped = squad.pop()            # remove & return last

print("Squad:", squad)
print("First:", squad[0])
print("Last:", squad[-1])
print("Slice [1:3]:", squad[1:3])
print("Popped:", popped)

# Sorting
nums = [4, 2, 7, 1, 9, 3]
print("Sorted:", sorted(nums))         # returns new list
nums.sort(reverse=True)
print("Reversed in-place:", nums)

# Useful functions
print(f"Length: {len(nums)}, Sum: {sum(nums)}, Max: {max(nums)}")`,
          exampleInput: '',
          tryItPrompt: 'Create a list of 5 of your favourite games. Sort it alphabetically, print it, then remove the last one and print the new length.',
          tryItStarter: `games = ["Game1", "Game2", "Game3", "Game4", "Game5"]

# Sort, print, remove last, print length
`,
          tryItInput: ''
        },
        {
          id: 'l-3-1', title: 'Dictionaries', conceptTag: 'Dictionaries',
          explanation: 'A dictionary maps unique keys to values. Think of it as a lookup table: you give it a key and get back its value in O(1) time. Use .get(key, default) instead of square brackets when the key might not exist — it avoids a KeyError.',
          exampleCode: `soldier = {
    "name":   "Ghost",
    "rank":   "Sergeant",
    "kills":  47,
    "active": True,
}

# Access
print(soldier["name"])

# Safe access — returns None if key missing
print(soldier.get("team", "Unassigned"))

# Add / update
soldier["kills"] += 3
soldier["team"] = "Alpha"

# Iterate
print("\\nFull profile:")
for key, value in soldier.items():
    print(f"  {key}: {value}")

# Dict comprehension — filter high scores
scores = {"Alice": 85, "Bob": 92, "Eve": 78, "Dan": 95}
top    = {k: v for k, v in scores.items() if v >= 90}
print("\\nTop scorers:", top)`,
          exampleInput: '',
          tryItPrompt: 'Build a word-frequency counter: count how many times each letter appears in "programming" (ignore spaces).',
          tryItStarter: `word = "programming"
freq = {}

for char in word:
    # Add char to freq dict (hint: use .get())
    pass

for char, count in sorted(freq.items()):
    print(f"{char}: {count}")
`,
          tryItInput: ''
        },
        {
          id: 'l-3-2', title: 'Tuples & Unpacking', conceptTag: 'Tuples',
          explanation: 'A tuple is like a list but immutable — you cannot change it after creation. Use tuples for data that should not change: coordinates, RGB colours, database rows. Unpacking lets you assign multiple variables in one line.',
          exampleCode: `point = (3, 7)
x, y = point          # unpacking
print(f"x={x}, y={y}")

rgb = (255, 128, 0)
r, g, b = rgb
print(f"R={r} G={g} B={b}")

# Swap without a temp variable
a, b = 10, 20
a, b = b, a
print(f"After swap: a={a}, b={b}")

# Functions often return tuples
def minmax(nums):
    return min(nums), max(nums)   # implicitly a tuple

lo, hi = minmax([3, 1, 7, 2, 9])
print(f"Range: {lo} to {hi}")

# Tuple in a list — common for tabular data
leaderboard = [("Ghost", 950), ("Soap", 870), ("Price", 1200)]
for rank, (name, xp) in enumerate(leaderboard, 1):
    print(f"  #{rank}  {name}: {xp} XP")`,
          exampleInput: '',
          tryItPrompt: 'Write a function that returns the min, max, and average of a list as a tuple. Unpack and print all three.',
          tryItStarter: `def stats(nums):
    # return min, max, average as a tuple
    pass

lo, hi, avg = stats([5, 3, 8, 1, 9, 4])
print(f"Min: {lo}, Max: {hi}, Avg: {avg:.2f}")
`,
          tryItInput: ''
        },
        {
          id: 'l-3-3', title: 'Sets', conceptTag: 'Sets',
          explanation: 'A set is an unordered collection of unique values. It is perfect for deduplication and fast membership testing. The four set operations — union (|), intersection (&), difference (-), symmetric difference (^) — map directly to Venn diagram logic.',
          exampleCode: `team_a = {"Alice", "Bob", "Charlie", "Dave"}
team_b = {"Charlie", "Dave", "Eve", "Frank"}

print("Team A:", sorted(team_a))
print("Team B:", sorted(team_b))
print("Union  (A | B):", sorted(team_a | team_b))
print("Intersect (A & B):", sorted(team_a & team_b))
print("Only in A (A - B):", sorted(team_a - team_b))
print("Exactly one (A ^ B):", sorted(team_a ^ team_b))

# Fast membership test — O(1) vs list's O(n)
banned = {"cheater99", "bot42", "spammer"}
username = "bot42"
if username in banned:
    print(f"{username} is banned!")

# Deduplication
raw = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5]
print("Unique:", sorted(set(raw)))`,
          exampleInput: '',
          tryItPrompt: 'Read a sentence, split it into words, and print: total words, unique words, and words that appear more than once.',
          tryItStarter: `sentence = "the quick brown fox jumps over the lazy fox"
words = sentence.split()

unique = set(words)
duplicates = {w for w in unique if words.count(w) > 1}

print(f"Total words: {len(words)}")
print(f"Unique words: {len(unique)}")
print(f"Duplicates: {sorted(duplicates)}")
`,
          tryItInput: ''
        },
        {
          id: 'l-3-4', title: 'List Comprehensions', conceptTag: 'List Comprehension',
          explanation: 'A list comprehension creates a new list in one readable line: [expression for item in iterable if condition]. The if part is optional. Comprehensions are faster than equivalent for-loop + append patterns and are considered idiomatic Python.',
          exampleCode: `nums = list(range(1, 11))

# [expression for item in iterable]
squares    = [n**2 for n in nums]
doubled    = [n * 2 for n in nums]

# [expression for item in iterable if condition]
even_sq    = [n**2 for n in nums if n % 2 == 0]
long_words = [w.upper() for w in ["alpha", "bravo", "charlie", "delta", "x"] if len(w) > 4]

print("Squares:", squares)
print("Even squares:", even_sq)
print("Long words:", long_words)

# Nested comprehension — flatten a 2D grid
grid    = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
flat    = [cell for row in grid for cell in row]
print("Flattened:", flat)

# Dict comprehension
word    = "python"
char_pos = {ch: i for i, ch in enumerate(word)}
print("Char positions:", char_pos)`,
          exampleInput: '',
          tryItPrompt: 'In one comprehension, create a list of all three-digit numbers (100-999) that are divisible by both 7 and 11. Print the list and its length.',
          tryItStarter: `divisible = [n for n in range(100, 1000) if n % 7 == 0 and n % 11 == 0]
print(divisible)
print(f"Count: {len(divisible)}")
`,
          tryItInput: ''
        },
        {
          id: 'l-3-5', title: 'Sorting & Searching Collections', conceptTag: 'Lists',
          explanation: 'sorted() returns a new sorted list; list.sort() sorts in-place. The key= argument lets you sort by any property — pass a lambda. Use bisect for O(log n) binary search on sorted lists. Knowing which to use matters at scale.',
          exampleCode: `import bisect

soldiers = [
    {"name": "Ghost",   "xp": 950},
    {"name": "Soap",    "xp": 870},
    {"name": "Price",   "xp": 1200},
    {"name": "Roach",   "xp": 720},
    {"name": "Nikolai", "xp": 1050},
]

# Sort by XP descending
by_xp = sorted(soldiers, key=lambda s: s["xp"], reverse=True)
for i, s in enumerate(by_xp, 1):
    print(f"  #{i} {s['name']}: {s['xp']}")

# Sort by name
by_name = sorted(soldiers, key=lambda s: s["name"])
print([s["name"] for s in by_name])

# Binary search on a sorted list
scores = sorted([720, 870, 950, 1050, 1200])
target = 950
idx = bisect.bisect_left(scores, target)
found = scores[idx] == target if idx < len(scores) else False
print(f"{target} found: {found} at index {idx}")`,
          exampleInput: '',
          tryItPrompt: 'Sort the list of tuples (name, score) by score descending. Print rank, name and score for top 3.',
          tryItStarter: `players = [("Alice",1540),("Bob",2310),("Charlie",890),("Diana",1990),("Eve",2100)]
top3 = sorted(players, key=lambda p: p[1], reverse=True)[:3]
for i, (name, score) in enumerate(top3, 1):
    print(f"#{i} {name}: {score}")
`,
          tryItInput: ''
        },
        {
          id: 'l-3-6', title: 'Multi-language: JS Arrays & Objects', conceptTag: 'Dictionaries',
          explanation: 'JavaScript arrays are like Python lists; JS objects ({}) are like Python dicts. TypeScript adds type safety: type Player = { name: string; score: number }. The spread operator (...) copies and merges collections — very Pythonic but different syntax.',
          exampleCode: `// JavaScript
const squad = ["Alpha", "Bravo", "Charlie"];
squad.push("Delta");        // append
squad.splice(1, 1);         // remove index 1 (Bravo)
console.log(squad);

// Object (like Python dict)
const soldier = {
    name: "Ghost",
    rank: "Sgt",
    kills: 47,
};
soldier.kills += 3;         // update
soldier.team = "Alpha";     // add key
console.log(Object.keys(soldier));
console.log(Object.entries(soldier));

// Spread to copy and merge
const base = { hp: 100, ammo: 30 };
const upgraded = { ...base, hp: 150, shield: 50 };
console.log(upgraded);`,
          exampleInput: '',
          tryItPrompt: 'In JavaScript, create an array of objects {name, price}. Sort by price descending and print the top 2 using console.log.',
          tryItStarter: `const items = [
  {name:"Sword",price:150},
  {name:"Shield",price:200},
  {name:"Bow",price:80},
  {name:"Potion",price:30},
];
const top2 = items.sort((a,b) => b.price - a.price).slice(0,2);
top2.forEach(i => console.log(\`\${i.name}: \${i.price}\`));
`,
          tryItInput: ''
        },
      ],
      challenge: {
        id: 'ch-3-main',
        title: 'Operation: Inventory Manager',
        description: 'Build an inventory system. Accept commands: ADD item qty, REMOVE item, STOCK item, LIST (sorted), TOTAL. Process until QUIT. Handle missing items gracefully.',
        difficulty: 'medium',
        points: 100,
        hints: [
          { text: 'Use a dictionary: inventory = {}', cost: 20 },
          { text: 'Split each input line: cmd = line.split()', cost: 30 },
          { text: 'For LIST, use sorted(inventory.items())', cost: 40 },
        ],
        testCases: [
          { input: 'ADD apple 50\nADD banana 30\nSTOCK apple\nLIST\nREMOVE banana\nTOTAL\nQUIT', expected: 'Added apple: 50\nAdded banana: 30\napple: 50\napple: 50\nbanana: 30\nRemoved banana\nTotal items: 50' }
        ],
        starterCode: { python: '# Build your inventory...\n', javascript: '// Build your inventory...\n' },
        solution: { python: 'inventory = {}\nwhile True:\n    line = input().strip()\n    if line == "QUIT": break\n    parts = line.split()\n    cmd = parts[0]\n    if cmd == "ADD":\n        item, qty = parts[1], int(parts[2])\n        inventory[item] = inventory.get(item, 0) + qty\n        print(f"Added {item}: {inventory[item]}")\n    elif cmd == "REMOVE":\n        item = parts[1]\n        if item in inventory:\n            del inventory[item]\n            print(f"Removed {item}")\n        else:\n            print(f"{item} not found")\n    elif cmd == "STOCK":\n        item = parts[1]\n        print(f"{item}: {inventory.get(item, 0)}")\n    elif cmd == "LIST":\n        for k, v in sorted(inventory.items()):\n            print(f"{k}: {v}")\n    elif cmd == "TOTAL":\n        print(f"Total items: {sum(inventory.values())}")' }
      },
      sideQuests: [
        { id: 'sq-3-1', title: 'List Surgery', description: 'Input n numbers. Print: sorted ascending, sorted descending, unique values (no duplicates), and the median.', difficulty: 'easy', points: 35, hints: [{ text: 'Use sorted(), set(), and index middle element for median', cost: 15 }], testCases: [{ input: '5\n3 1 4 1 5', expected: '1 1 3 4 5\n5 4 3 1 1\n1 3 4 5\n3' }] },
        { id: 'sq-3-2', title: 'Word Frequency Counter', description: 'Input a sentence. Print each unique word and how many times it appears, sorted by frequency descending.', difficulty: 'medium', points: 45, hints: [{ text: 'Use a dict to count, then sort by value: sorted(d.items(), key=lambda x: -x[1])', cost: 25 }], testCases: [{ input: 'the cat sat on the mat the cat', expected: 'the: 3\ncat: 2\nsat: 1\non: 1\nmat: 1' }] },
        { id: 'sq-3-3', title: 'Matrix Transpose', description: 'Input an n×m matrix. Print its transpose (m×n).', difficulty: 'medium', points: 50, hints: [{ text: 'result[j][i] = matrix[i][j]. Or use zip(*matrix)', cost: 25 }], testCases: [{ input: '2 3\n1 2 3\n4 5 6', expected: '1 4\n2 5\n3 6' }] },
        { id: 'sq-3-4', title: 'Set Operations', description: 'Input two sets of numbers. Print their union, intersection, and symmetric difference.', difficulty: 'easy', points: 35, hints: [{ text: 'Use |, &, ^ operators on sets', cost: 15 }], testCases: [{ input: '1 2 3 4\n3 4 5 6', expected: '1 2 3 4 5 6\n3 4\n1 2 5 6' }] },
        { id: 'sq-3-5', title: 'Anagram Detector', description: 'Input two words. Print "Anagram" if they are anagrams, "Not anagram" otherwise.', difficulty: 'easy', points: 35, hints: [{ text: 'Sort both strings and compare: sorted(a) == sorted(b)', cost: 15 }], testCases: [{ input: 'listen\nsilent', expected: 'Anagram' }, { input: 'hello\nworld', expected: 'Not anagram' }] },
        { id: 'sq-3-6', title: 'Two Sum Problem', description: 'Input n numbers then a target. Print indices (0-based) of the two numbers that add up to target.', difficulty: 'medium', points: 55, hints: [{ text: 'Use a dict: for each number, check if target-num is in dict', cost: 30 }], testCases: [{ input: '4\n2 7 11 15\n9', expected: '0 1' }, { input: '3\n3 2 4\n6', expected: '1 2' }] },
        { id: 'sq-3-7', title: 'Shopping Cart', description: 'Input items as "name:price" pairs until DONE. Print sorted list, total, most expensive, and cheapest.', difficulty: 'medium', points: 50, hints: [{ text: 'Use split(":") to parse, store in dict', cost: 20 }], testCases: [{ input: 'apple:20\nbanana:15\ncherry:50\nDONE', expected: 'apple: 20\nbanana: 15\ncherry: 50\nTotal: 85\nMost expensive: cherry\nCheapest: banana' }] },
        { id: 'sq-3-8', title: 'Group By First Letter', description: 'Input n words. Group them by first letter and print each group (alphabetically sorted).', difficulty: 'medium', points: 55, hints: [{ text: 'Use defaultdict(list) or check-and-append pattern', cost: 25 }], testCases: [{ input: '6\napple ant bear cat cobra ant', expected: 'a: ant ant apple\nb: bear\nc: cat cobra' }] },
        { id: 'sq-3-9', title: 'Sliding Window Max', description: 'Input n numbers and window size k. Print the maximum of each sliding window of size k.', difficulty: 'hard', points: 70, hints: [{ text: 'Iterate i from 0 to n-k, find max of window[i:i+k]', cost: 35 }], testCases: [{ input: '8\n1 3 -1 -3 5 3 6 7\n3', expected: '3 3 5 5 6 7' }] },
        { id: 'sq-3-10', title: 'LRU Cache Sim', description: 'Simulate an LRU cache of size k. Commands: PUT key value, GET key. Print value or -1 for GET.', difficulty: 'hard', points: 80, hints: [{ text: 'Use OrderedDict. On GET: move to end. On PUT: if full, remove first.', cost: 40 }], testCases: [{ input: '2\nPUT 1 10\nPUT 2 20\nGET 1\nPUT 3 30\nGET 2\nGET 3', expected: '10\n-1\n30' }] }
      ]
    },
    {
      id: 'stage-4',
      title: 'Function Force: Modular Combat',
      description: 'Break your code into lethal strike units. Functions, recursion, and scope — tools of the elite.',
      difficulty: 'Lieutenant',
      level: 4,
      xpReward: 250,
      requiredLevel: 6,
      concepts: ['Functions', 'Parameters', 'Return Values', 'Recursion', 'Lambda', 'Higher-order Functions'],
      lessons: [
        {
          id: 'l-4-0', title: 'Defining Functions', conceptTag: 'Functions',
          explanation: 'A function is a reusable named block of code. def defines it, return sends a value back. Parameters are the "slots" the function expects; arguments are the actual values you pass in. Functions that do not return anything implicitly return None.',
          exampleCode: `def greet(name, rank="Recruit"):
    """Return a personalised greeting. rank defaults to Recruit."""
    return f"Welcome, {rank} {name}!"

def clamp(value, low, high):
    """Keep value within [low, high]."""
    return max(low, min(high, value))

def stats(nums):
    """Return (min, max, average) as a tuple."""
    return min(nums), max(nums), sum(nums) / len(nums)

# Calling functions
print(greet("Alice"))
print(greet("Bob", "Sergeant"))
print(clamp(150, 0, 100))   # 100 — capped at high
print(clamp(-5,  0, 100))   #   0 — capped at low
print(clamp(42,  0, 100))   #  42 — unchanged

lo, hi, avg = stats([3, 7, 2, 9, 5])
print(f"min={lo}, max={hi}, avg={avg:.1f}")`,
          exampleInput: '',
          tryItPrompt: 'Write a function is_palindrome(s) that returns True if s reads the same forwards and backwards. Test it on "racecar", "hello", "madam".',
          tryItStarter: `def is_palindrome(s):
    # hint: compare s to its reverse
    pass

for word in ["racecar", "hello", "madam"]:
    print(f"{word}: {is_palindrome(word)}")
`,
          tryItInput: ''
        },
        {
          id: 'l-4-1', title: '*args, **kwargs & Defaults', conceptTag: 'Parameters',
          explanation: '*args collects any extra positional arguments into a tuple. **kwargs collects extra keyword arguments into a dictionary. Default parameter values let callers omit arguments they do not need to customise.',
          exampleCode: `def add_all(*numbers):
    """Accept any number of arguments and sum them."""
    return sum(numbers)

def profile(**info):
    """Print any keyword arguments as key-value pairs."""
    for k, v in info.items():
        print(f"  {k}: {v}")

print(add_all(1, 2, 3))
print(add_all(10, 20, 30, 40, 50))

print("Soldier profile:")
profile(name="Ghost", rank="Sgt", kills=47, team="Alpha")

# Mixing everything
def mission_report(title, *objectives, classified=False):
    print(f"\\nMission: {title}")
    for i, obj in enumerate(objectives, 1):
        print(f"  {i}. {obj}")
    if classified:
        print("  [CLASSIFIED DETAILS REDACTED]")

mission_report("Op Eagle", "Recon north", "Neutralise target", "Extract", classified=True)`,
          exampleInput: '',
          tryItPrompt: 'Write a function describe(**kwargs) that prints each key-value pair in the format "key -> value". Call it with at least 4 keyword arguments.',
          tryItStarter: `def describe(**kwargs):
    for k, v in kwargs.items():
        print(f"{k} -> {v}")

describe(name="Soap", level=5, xp=870, squad="Bravo")
`,
          tryItInput: ''
        },
        {
          id: 'l-4-2', title: 'Return Values & Scope', conceptTag: 'Return Values',
          explanation: 'Variables created inside a function are local — they disappear when the function returns. Variables defined outside are global. A closure is a function that "remembers" a variable from its enclosing scope even after that scope has finished.',
          exampleCode: `# Local vs global
base_damage = 10    # global

def attack(multiplier):
    total = base_damage * multiplier    # reads global, creates local 'total'
    return total

print(attack(3))    # 30

# Closure — inner function captures outer variable
def make_multiplier(factor):
    def multiply(x):
        return x * factor   # 'factor' lives in enclosing scope
    return multiply

double = make_multiplier(2)
triple = make_multiplier(3)
print(double(7), triple(7))    # 14  21

# Practical closure: independent counters
def make_counter(start=0):
    count = [start]             # list allows mutation without nonlocal
    def inc():
        count[0] += 1
        return count[0]
    return inc

c1 = make_counter()
c2 = make_counter(10)
print(c1(), c1(), c1())   # 1 2 3
print(c2(), c2())         # 11 12`,
          exampleInput: '',
          tryItPrompt: 'Create make_adder(n) that returns a function which adds n to its argument. Test add5 = make_adder(5); print add5(3) and add5(10).',
          tryItStarter: `def make_adder(n):
    def adder(x):
        return x + n
    return adder

add5 = make_adder(5)
print(add5(3))   # expected 8
print(add5(10))  # expected 15
`,
          tryItInput: ''
        },
        {
          id: 'l-4-3', title: 'Recursion', conceptTag: 'Recursion',
          explanation: 'A recursive function calls itself with a simpler version of the problem. Every recursive function needs a base case that stops the recursion, and a recursive case that moves toward it. Without a base case you get infinite recursion and a stack overflow.',
          exampleCode: `def factorial(n):
    if n <= 1:              # base case
        return 1
    return n * factorial(n - 1)   # recursive case

def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

# Factorial table
for i in range(8):
    print(f"  {i}! = {factorial(i)}")

print()
# Fibonacci sequence
fib = [fibonacci(i) for i in range(10)]
print("Fibonacci:", fib)

# Recursion on nested data
def deep_sum(data):
    """Sum all numbers, even inside nested lists."""
    total = 0
    for item in data:
        if isinstance(item, list):
            total += deep_sum(item)
        else:
            total += item
    return total

nested = [1, [2, [3, 4]], [5, [6, [7]]]]
print(f"Deep sum: {deep_sum(nested)}")   # 28`,
          exampleInput: '',
          tryItPrompt: 'Write power(base, exp) recursively (no ** operator). power(2,10) should return 1024.',
          tryItStarter: `def power(base, exp):
    if exp == 0:
        return 1
    # recursive case: base * power(base, exp-1)
    pass

print(power(2, 10))   # 1024
print(power(3, 5))    # 243
`,
          tryItInput: ''
        },
        {
          id: 'l-4-4', title: 'Lambda, map & filter', conceptTag: 'Lambda',
          explanation: 'lambda creates a tiny anonymous function in one line. map() applies a function to every item in an iterable; filter() keeps only items where the function returns True. Both return lazy iterators — wrap them in list() to see the values.',
          exampleCode: `nums = [5, 3, 8, 1, 9, 2, 7, 4, 6]

# lambda: anonymous one-liner function
square = lambda x: x ** 2
print(square(7))   # 49

# map — apply to every element
doubled = list(map(lambda x: x * 2, nums))
print("Doubled:", doubled)

# filter — keep elements that pass the test
evens   = list(filter(lambda x: x % 2 == 0, nums))
print("Evens:", evens)

# sorted with key
soldiers = [
    {"name": "Soap",  "xp": 870},
    {"name": "Ghost", "xp": 950},
    {"name": "Price", "xp": 1200},
]
ranked = sorted(soldiers, key=lambda s: s["xp"], reverse=True)
for i, s in enumerate(ranked, 1):
    print(f"  #{i} {s['name']} — {s['xp']} XP")`,
          exampleInput: '',
          tryItPrompt: 'Use filter + lambda to keep only words longer than 4 characters from the list, then map + lambda to uppercase them. Print the result.',
          tryItStarter: `words = ["the", "quick", "brown", "fox", "jumps", "over", "lazy", "dog"]

long_upper = list(map(lambda w: w.upper(),
                  filter(lambda w: len(w) > 4, words)))
print(long_upper)
`,
          tryItInput: ''
        },
        {
          id: 'l-4-5', title: 'Decorators: Functions that Wrap Functions', conceptTag: 'Higher-order Functions',
          explanation: 'A decorator is a function that takes another function and returns an enhanced version of it. The @decorator syntax is sugar for func = decorator(func). They are used for timing, logging, caching, and access control — you will see them everywhere in real Python code.',
          exampleCode: `import time
from functools import wraps

def timer(func):
    """Decorator that prints how long func takes."""
    @wraps(func)          # preserve func's name and docstring
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed = time.perf_counter() - start
        print(f"{func.__name__} took {elapsed*1000:.2f}ms")
        return result
    return wrapper

def logger(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print(f"Calling {func.__name__}({args}, {kwargs})")
        return func(*args, **kwargs)
    return wrapper

@timer
@logger              # decorators stack — applied bottom-up
def compute(n):
    return sum(range(n))

result = compute(500_000)
print(f"Result: {result}")`,
          exampleInput: '',
          tryItPrompt: 'Write a retry(max_attempts) decorator. Decorate a function that raises ValueError 2 times then returns "success". The decorator should retry automatically.',
          tryItStarter: `from functools import wraps

def retry(max_attempts):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, max_attempts + 1):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    print(f"Attempt {attempt} failed: {e}")
            return "All attempts exhausted"
        return wrapper
    return decorator

count = [0]

@retry(max_attempts=3)
def flaky():
    count[0] += 1
    if count[0] < 3:
        raise ValueError("not ready")
    return "success"

print(flaky())
`,
          tryItInput: ''
        },
        {
          id: 'l-4-6', title: 'Multi-language: TS Functions & Types', conceptTag: 'Functions',
          explanation: 'TypeScript functions look exactly like JavaScript but you annotate parameter and return types. This lets the compiler catch "wrong argument type" bugs before you run anything. Generic functions (<T>) work like Python type hints — they describe shapes without locking to a specific type.',
          exampleCode: `// TypeScript — select "TypeScript" in the language switcher

function greet(name: string, rank: string = "Recruit"): string {
  return \`Welcome, \${rank} \${name}!\`;
}

function clamp(value: number, low: number, high: number): number {
  return Math.max(low, Math.min(high, value));
}

// Generic function — works with any type
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

console.log(greet("Ghost", "Sgt"));
console.log(clamp(150, 0, 100));
console.log(first([3, 1, 4, 1, 5]));
console.log(first(["alpha", "bravo"]));

// Arrow function (lambda equivalent)
const square = (n: number): number => n * n;
const evens = [1,2,3,4,5].filter((n: number) => n % 2 === 0);
console.log(evens.map(square));`,
          exampleInput: '',
          tryItPrompt: 'Write a TypeScript function minMax(nums: number[]): {min: number, max: number} that returns an object with min and max. Print them.',
          tryItStarter: `function minMax(nums: number[]): { min: number; max: number } {
  return {
    min: Math.min(...nums),
    max: Math.max(...nums),
  };
}

const result = minMax([3, 7, 1, 9, 4, 6]);
console.log(\`Min: \${result.min}, Max: \${result.max}\`);
`,
          tryItInput: ''
        },
      ],
      challenge: {
        id: 'ch-4-main',
        title: 'Operation: Memoization',
        description: 'Implement a memoized fibonacci function. Then use it to print fib(n) and report how many function calls were saved vs non-memoized for the same n.',
        difficulty: 'medium',
        points: 120,
        hints: [
          { text: 'Use a dictionary to cache already-computed results', cost: 25 },
          { text: 'Check if n is in cache before computing: if n in cache: return cache[n]', cost: 35 },
          { text: 'Count calls with a counter variable or list to track savings', cost: 45 },
        ],
        testCases: [
          { input: '10', expected: 'fib(10) = 55\nCalls without memo: 177\nCalls with memo: 19' },
          { input: '5', expected: 'fib(5) = 5\nCalls without memo: 15\nCalls with memo: 9' },
        ],
        starterCode: { python: '# Deploy your memoization weapon...\n', javascript: '// Deploy your memoization weapon...\n' },
        solution: { python: 'n = int(input())\ncache = {}\ncalls_memo = [0]\ncalls_naive = [0]\ndef fib_naive(x):\n    calls_naive[0] += 1\n    if x <= 1: return x\n    return fib_naive(x-1) + fib_naive(x-2)\ndef fib(x):\n    calls_memo[0] += 1\n    if x in cache: return cache[x]\n    if x <= 1: return x\n    cache[x] = fib(x-1) + fib(x-2)\n    return cache[x]\nresult = fib(n)\nfib_naive(n)\nprint(f"fib({n}) = {result}")\nprint(f"Calls without memo: {calls_naive[0]}")\nprint(f"Calls with memo: {calls_memo[0]}")' }
      },
      sideQuests: [
        { id: 'sq-4-1', title: 'Pure Functions Arsenal', description: 'Write: is_palindrome(s), count_vowels(s), flatten_list(nested), caesar_cipher(text, shift). Test with given inputs.', difficulty: 'medium', points: 50, hints: [{ text: 'Palindrome: s == s[::-1]. Flatten: recurse on lists', cost: 25 }], testCases: [{ input: 'racecar\nhello world\n[[1,[2,3]],[4]]\nhello\n3', expected: 'True\n3\n1 2 3 4\nkhoor' }] },
        { id: 'sq-4-2', title: 'Recursive Power', description: 'Implement pow(base, exp) recursively WITHOUT using ** or math.pow. Then compute base^exp mod m.', difficulty: 'medium', points: 55, hints: [{ text: 'pow(b, e) = b * pow(b, e-1). Base case: pow(b, 0) = 1', cost: 25 }], testCases: [{ input: '2\n10\n1000', expected: '1024\n24' }, { input: '3\n5\n100', expected: '243\n43' }] },
        { id: 'sq-4-3', title: 'Higher Order Ops', description: 'Use map, filter, reduce on a list of numbers: double all, keep only primes, compute product.', difficulty: 'medium', points: 50, hints: [{ text: 'from functools import reduce. reduce(lambda a,b: a*b, list)', cost: 25 }], testCases: [{ input: '5\n2 3 4 5 6', expected: '4 6 8 10 12\n2 3 5\n720' }] },
        { id: 'sq-4-4', title: 'Decorator Deployment', description: 'Write a timer decorator that prints execution time. Apply it to a function that computes sum of squares from 1 to n.', difficulty: 'hard', points: 65, hints: [{ text: 'Use functools.wraps and time.perf_counter inside the wrapper', cost: 35 }], testCases: [{ input: '1000', expected_pattern: 'Sum: 333833500\nTime:' }] },
        { id: 'sq-4-5', title: 'Binary Search Recursion', description: 'Implement recursive binary search. Return the index of target, or -1. Count comparisons made.', difficulty: 'medium', points: 55, hints: [{ text: 'mid = (lo + hi) // 2. Recurse left or right based on comparison.', cost: 25 }], testCases: [{ input: '7\n1 3 5 7 9 11 13\n7', expected: 'Index: 3\nComparisons: 2' }] },
        { id: 'sq-4-6', title: 'Closure Trap', description: 'Create a make_counter() function that returns a counter function. Each call to counter() increments and returns the count. Make two independent counters.', difficulty: 'hard', points: 60, hints: [{ text: 'Use a nonlocal variable inside the inner function', cost: 30 }], testCases: [{ input: '3\n2', expected: '1\n2\n3\n1\n2' }] },
        { id: 'sq-4-7', title: 'Merge Sort Soldier', description: 'Implement merge sort from scratch. Print each merge step.', difficulty: 'hard', points: 70, hints: [{ text: 'Split array in half, recursively sort each, merge by comparing front elements', cost: 35 }], testCases: [{ input: '6\n38 27 43 3 9 82', expected: 'Merging: [27] and [38] -> [27, 38]\nMerging: [3] and [43] -> [3, 43]\nMerging: [3, 43] and [9] -> [3, 9, 43]\nMerging: [27, 38] and [3, 9, 43] -> [3, 9, 27, 38, 43]\nMerging: [82] and [] -> [82]\nSorted: 3 9 27 38 43 82' }] },
        { id: 'sq-4-8', title: 'Tower of Hanoi', description: 'Solve Tower of Hanoi for n disks. Print each move and total moves.', difficulty: 'hard', points: 70, hints: [{ text: 'hanoi(n, src, dst, via): move n-1 from src to via, move 1 from src to dst, move n-1 from via to dst', cost: 35 }], testCases: [{ input: '3', expected: 'Move disk 1 from A to C\nMove disk 2 from A to B\nMove disk 1 from C to B\nMove disk 3 from A to C\nMove disk 1 from B to A\nMove disk 2 from B to C\nMove disk 1 from A to C\nTotal moves: 7' }] },
        { id: 'sq-4-9', title: 'Currying Attack', description: 'Implement a curry function that converts f(a,b,c) into f(a)(b)(c). Apply to add3(a,b,c)=a+b+c.', difficulty: 'hard', points: 75, hints: [{ text: 'Return a lambda that captures previous arguments', cost: 40 }], testCases: [{ input: '1\n2\n3', expected: '6' }] },
        { id: 'sq-4-10', title: 'Flatten & Sort Ops', description: 'Input deeply nested list as JSON string. Flatten it, remove duplicates, sort, and print stats: min, max, mean.', difficulty: 'hard', points: 75, hints: [{ text: 'Use json.loads() to parse, recursive flatten function', cost: 40 }], testCases: [{ input: '[[1, [2, 3]], [4, [5, [1, 2]]]]', expected: '1 2 3 4 5\nMin: 1\nMax: 5\nMean: 3.0' }] }
      ]
    },
    {
      id: 'stage-5',
      title: 'OOP: Object Oriented Power',
      description: 'Model the real world with classes. The elite coder\'s weapon of choice.',
      difficulty: 'Captain',
      level: 5,
      xpReward: 300,
      requiredLevel: 8,
      concepts: ['Classes', 'Objects', 'Inheritance', 'Encapsulation', 'Polymorphism', 'Dunder methods'],
      lessons: [
        {
          id: 'l-5-0', title: 'Classes & Objects', conceptTag: 'Classes',
          explanation: '__init__ is the constructor — it runs automatically when you create an object. self refers to the object being created. Instance attributes (self.x) belong to one object; class attributes are shared by all instances.',
          exampleCode: `class Soldier:
    species = "Human"           # class attribute — shared by all

    def __init__(self, name, rank, hp=100):
        self.name = name        # instance attributes
        self.rank = rank
        self.hp   = hp

    def take_damage(self, amount):
        self.hp = max(0, self.hp - amount)
        return f"{self.name} has {self.hp} HP remaining"

    def heal(self, amount):
        self.hp = min(100, self.hp + amount)

    def __str__(self):
        return f"{self.rank} {self.name} (HP: {self.hp})"

s1 = Soldier("Ghost", "Sergeant")
s2 = Soldier("Soap",  "Corporal", hp=120)

print(s1)
print(s2)
print(s1.take_damage(35))
s1.heal(10)
print(s1)
print(f"Species: {Soldier.species}")   # class attribute`,
          exampleInput: '',
          tryItPrompt: 'Create a Car class with make, model, and year. Add a describe() method that returns "2023 Toyota Camry". Create two cars and print them.',
          tryItStarter: `class Car:
    def __init__(self, make, model, year):
        self.make  = make
        self.model = model
        self.year  = year

    def describe(self):
        return f"{self.year} {self.make} {self.model}"

c1 = Car("Toyota", "Camry", 2023)
c2 = Car("Honda", "Civic", 2022)
print(c1.describe())
print(c2.describe())
`,
          tryItInput: ''
        },
        {
          id: 'l-5-1', title: 'Inheritance', conceptTag: 'Inheritance',
          explanation: 'Inheritance lets a child class reuse code from a parent class. Use super().__init__() to run the parent constructor first. Override a method by defining it again in the child class — Python always calls the most specific version.',
          exampleCode: `class Vehicle:
    def __init__(self, name, speed):
        self.name  = name
        self.speed = speed

    def describe(self):
        return f"{self.name} (top speed: {self.speed} km/h)"

class Tank(Vehicle):
    def __init__(self, name, speed, armor):
        super().__init__(name, speed)   # call parent __init__
        self.armor = armor

    def describe(self):                 # override
        base = super().describe()
        return f"{base}, armor: {self.armor}"

class Helicopter(Vehicle):
    def __init__(self, name, speed, altitude):
        super().__init__(name, speed)
        self.altitude = altitude

    def describe(self):
        base = super().describe()
        return f"{base}, ceiling: {self.altitude} m"

fleet = [
    Tank("Abrams", 68, "Composite"),
    Helicopter("Apache", 293, 6400),
    Vehicle("Supply Truck", 90),
]
for v in fleet:
    print(v.describe())`,
          exampleInput: '',
          tryItPrompt: 'Create Animal with speak(). Subclass Dog and Cat. Dog.speak() returns "Woof!", Cat.speak() returns "Meow!". Loop over a list of both and call speak().',
          tryItStarter: `class Animal:
    def speak(self):
        return "..."

class Dog(Animal):
    def speak(self):
        return "Woof!"

class Cat(Animal):
    def speak(self):
        return "Meow!"

animals = [Dog(), Cat(), Dog(), Cat()]
for a in animals:
    print(a.speak())
`,
          tryItInput: ''
        },
        {
          id: 'l-5-2', title: 'Encapsulation & Properties', conceptTag: 'Encapsulation',
          explanation: 'Encapsulation means hiding internal state and controlling access through methods. In Python the convention is to prefix "private" attributes with _ (one underscore). @property turns a method into a readable attribute, and @x.setter adds validation on writes.',
          exampleCode: `class Temperature:
    def __init__(self, celsius):
        self._celsius = celsius     # _ means "intended to be private"

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, value):
        if value < -273.15:
            raise ValueError("Below absolute zero!")
        self._celsius = value

    @property
    def fahrenheit(self):           # computed, read-only property
        return self._celsius * 9/5 + 32

t = Temperature(100)
print(f"{t.celsius}°C = {t.fahrenheit}°F")

t.celsius = 0
print(f"{t.celsius}°C = {t.fahrenheit}°F")

try:
    t.celsius = -300
except ValueError as e:
    print(f"Error: {e}")`,
          exampleInput: '',
          tryItPrompt: 'Create a Password class that stores a password. The getter should always return "****". Add a validate(attempt) method that returns True if attempt matches the real password.',
          tryItStarter: `class Password:
    def __init__(self, secret):
        self._secret = secret

    @property
    def value(self):
        return "****"

    def validate(self, attempt):
        return attempt == self._secret

pw = Password("hunter2")
print(pw.value)                    # ****
print(pw.validate("wrong"))        # False
print(pw.validate("hunter2"))      # True
`,
          tryItInput: ''
        },
        {
          id: 'l-5-3', title: 'Dunder (Magic) Methods', conceptTag: 'Dunder methods',
          explanation: 'Dunder (double-underscore) methods like __str__, __add__, __len__ let your objects work with Python\'s built-in syntax. Implement __str__ so print() shows something useful. Implement __add__ so + works. __repr__ is for developers — used in the REPL.',
          exampleCode: `class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __repr__(self):             # developer representation
        return f"Vector({self.x}, {self.y})"

    def __str__(self):              # user-friendly string
        return f"({self.x}, {self.y})"

    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

    def __mul__(self, scalar):
        return Vector(self.x * scalar, self.y * scalar)

    def __len__(self):
        return 2                    # dimension count

    def __eq__(self, other):
        return self.x == other.x and self.y == other.y

    def magnitude(self):
        return (self.x**2 + self.y**2) ** 0.5

v1, v2 = Vector(3, 4), Vector(1, 2)
print(repr(v1))         # Vector(3, 4)
print(str(v1))          # (3, 4)
print(v1 + v2)          # (4, 6)
print(v1 * 3)           # (9, 12)
print(len(v1))          # 2
print(v1 == Vector(3, 4))  # True
print(f"|v1| = {v1.magnitude():.2f}")`,
          exampleInput: '',
          tryItPrompt: 'Create a Fraction class (numerator, denominator) with __str__ ("3/4"), __add__ (add two fractions), and __eq__. Test 1/2 + 1/3 == 5/6.',
          tryItStarter: `class Fraction:
    def __init__(self, num, den):
        self.num = num
        self.den = den

    def __str__(self):
        return f"{self.num}/{self.den}"

    def __add__(self, other):
        new_num = self.num * other.den + other.num * self.den
        new_den = self.den * other.den
        return Fraction(new_num, new_den)

    def __eq__(self, other):
        return self.num * other.den == other.num * self.den

a = Fraction(1, 2)
b = Fraction(1, 3)
c = a + b
print(c)                        # 5/6 (before simplification)
print(c == Fraction(5, 6))      # True
`,
          tryItInput: ''
        },
        {
          id: 'l-5-4', title: 'Polymorphism', conceptTag: 'Polymorphism',
          explanation: 'Polymorphism means "many forms" — the same method name behaves differently depending on which object you call it on. In Python this works naturally: any object with an area() method can be treated as a Shape, whether or not it inherits from Shape.',
          exampleCode: `import math

class Shape:
    def area(self):
        raise NotImplementedError("Subclasses must implement area()")

    def describe(self):
        return f"{type(self).__name__}: area = {self.area():.2f}"

class Circle(Shape):
    def __init__(self, r): self.r = r
    def area(self): return math.pi * self.r ** 2

class Rectangle(Shape):
    def __init__(self, w, h): self.w, self.h = w, h
    def area(self): return self.w * self.h

class Triangle(Shape):
    def __init__(self, b, h): self.b, self.h = b, h
    def area(self): return 0.5 * self.b * self.h

shapes = [Circle(5), Rectangle(4, 6), Triangle(3, 8)]

# Polymorphism: same call, different behaviour
for s in shapes:
    print(s.describe())

# Works with built-in functions too
largest = max(shapes, key=lambda s: s.area())
print(f"Largest: {largest.describe()}")
total = sum(s.area() for s in shapes)
print(f"Total area: {total:.2f}")`,
          exampleInput: '',
          tryItPrompt: 'Add a Square class that inherits Rectangle. Square(5) should have area 25. Add it to the shapes list and see it work without changing the loop.',
          tryItStarter: `import math

class Shape:
    def area(self): raise NotImplementedError

class Rectangle(Shape):
    def __init__(self, w, h): self.w, self.h = w, h
    def area(self): return self.w * self.h
    def describe(self): return f"Rectangle: area = {self.area():.2f}"

class Square(Rectangle):
    def __init__(self, side):
        super().__init__(side, side)   # Square is just a Rectangle with equal sides
    def describe(self):
        return f"Square: area = {self.area():.2f}"

shapes = [Rectangle(4, 6), Square(5)]
for s in shapes:
    print(s.describe())
`,
          tryItInput: ''
        },
        {
          id: 'l-5-5', title: 'Abstract Classes & Interfaces', conceptTag: 'Polymorphism',
          explanation: 'Abstract classes (via the abc module) define a contract: subclasses MUST implement abstract methods or they cannot be instantiated. This enforces polymorphism at class-definition time rather than at runtime. In TypeScript this maps directly to interface.',
          exampleCode: `from abc import ABC, abstractmethod
import math

class Shape(ABC):           # ABC = Abstract Base Class
    @abstractmethod
    def area(self) -> float:
        ...                 # no body — subclasses must provide it

    @abstractmethod
    def perimeter(self) -> float:
        ...

    def describe(self) -> str:      # concrete method — shared
        return f"{type(self).__name__}: area={self.area():.2f}, perimeter={self.perimeter():.2f}"

class Circle(Shape):
    def __init__(self, r): self.r = r
    def area(self):      return math.pi * self.r ** 2
    def perimeter(self): return 2 * math.pi * self.r

class Rectangle(Shape):
    def __init__(self, w, h): self.w, self.h = w, h
    def area(self):      return self.w * self.h
    def perimeter(self): return 2 * (self.w + self.h)

shapes = [Circle(5), Rectangle(4, 6)]
for s in shapes:
    print(s.describe())

# This would raise TypeError:
# s = Shape()  # Can't instantiate abstract class`,
          exampleInput: '',
          tryItPrompt: 'Add a Triangle class to the code above. It takes base and height. area = 0.5*b*h. Perimeter needs all 3 sides — use sides (a, b, c) in __init__ and compute area with Heron\'s formula.',
          tryItStarter: `from abc import ABC, abstractmethod
import math

class Shape(ABC):
    @abstractmethod
    def area(self) -> float: ...
    @abstractmethod
    def perimeter(self) -> float: ...
    def describe(self): return f"{type(self).__name__}: area={self.area():.2f}, perim={self.perimeter():.2f}"

class Triangle(Shape):
    def __init__(self, a, b, c):
        self.a, self.b, self.c = a, b, c
    def perimeter(self): return self.a + self.b + self.c
    def area(self):
        s = self.perimeter() / 2
        return math.sqrt(s * (s-self.a) * (s-self.b) * (s-self.c))

t = Triangle(3, 4, 5)
print(t.describe())
`,
          tryItInput: ''
        },
        {
          id: 'l-5-6', title: 'Multi-language: TS Classes & Interfaces', conceptTag: 'Classes',
          explanation: 'TypeScript classes are JavaScript classes with type annotations and access modifiers: public (default), private, protected, readonly. An interface is a pure contract — like Python\'s ABC but zero runtime cost, erased at compile time.',
          exampleCode: `// TypeScript

interface Describable {
  describe(): string;
}

class Soldier implements Describable {
  readonly id: number;
  private _hp: number;

  constructor(
    public name: string,
    public rank: string,
    hp: number = 100
  ) {
    this.id   = Math.floor(Math.random() * 10000);
    this._hp  = hp;
  }

  get hp(): number { return this._hp; }

  takeDamage(amount: number): void {
    this._hp = Math.max(0, this._hp - amount);
  }

  describe(): string {
    return \`[\${this.id}] \${this.rank} \${this.name} (HP: \${this._hp})\`;
  }
}

const ghost = new Soldier("Ghost", "Sgt");
ghost.takeDamage(35);
console.log(ghost.describe());
console.log(ghost.hp);
// console.log(ghost._hp);  // Error: private!`,
          exampleInput: '',
          tryItPrompt: 'Add a Medic subclass that extends Soldier. Medic has a heal(amount) method and overrides describe() to show "(Medic)" at the end.',
          tryItStarter: `class Soldier {
  private _hp: number;
  constructor(public name: string, public rank: string, hp = 100) {
    this._hp = hp;
  }
  get hp() { return this._hp; }
  takeDamage(n: number) { this._hp = Math.max(0, this._hp - n); }
  describe() { return \`\${this.rank} \${this.name} HP:\${this._hp}\`; }
}

class Medic extends Soldier {
  heal(amount: number) {
    // add HP (hint: you need a protected setter or a method in parent)
    (this as any)._hp = Math.min(100, (this as any)._hp + amount);
  }
  describe() { return super.describe() + " (Medic)"; }
}

const doc = new Medic("Doc", "Cpl", 80);
doc.heal(15);
console.log(doc.describe());
`,
          tryItInput: ''
        },
      ],
      challenge: {
        id: 'ch-5-main',
        title: 'Operation: Bank Heist Defense',
        description: 'Build a BankAccount class with: deposit, withdraw (with overdraft protection), transfer, and transaction history. Support SavingsAccount (interest) and CheckingAccount (fee per withdrawal) subclasses.',
        difficulty: 'medium',
        points: 150,
        hints: [
          { text: 'class BankAccount: def __init__(self, owner, balance=0): self.transactions = []', cost: 30 },
          { text: 'Raise ValueError for invalid withdrawals', cost: 40 },
          { text: 'SavingsAccount.add_interest(rate): self.balance *= (1 + rate/100)', cost: 50 },
        ],
        testCases: [
          { input: 'savings Alice 1000\ndeposit 500\nwithdraw 200\ninterest 5\nhistory\nchecking Bob 500\nwithdraw 100\nbalance', expected: 'Alice: 1000\nDeposited 500. Balance: 1500\nWithdrew 200. Balance: 1300\nInterest added. Balance: 1365.0\ndeposit 500\nwithdraw 200\nadd_interest\nBob: 500\nWithdrew 100 (fee: 2). Balance: 398\n398' }
        ],
        starterCode: { python: '# Build the banking fortress...\n', javascript: '// Build the banking fortress...\n' },
        solution: { python: '# Full OOP solution\nclass BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n        self.transactions = []\n    def deposit(self, amount):\n        self.balance += amount\n        self.transactions.append(f"deposit {amount}")\n        print(f"Deposited {amount}. Balance: {self.balance}")\n    def withdraw(self, amount):\n        if amount > self.balance:\n            raise ValueError("Insufficient funds")\n        self.balance -= amount\n        self.transactions.append(f"withdraw {amount}")\n        print(f"Withdrew {amount}. Balance: {self.balance}")\n    def history(self):\n        for t in self.transactions:\n            print(t)\nclass SavingsAccount(BankAccount):\n    def add_interest(self, rate):\n        self.balance *= (1 + rate/100)\n        self.transactions.append("add_interest")\n        print(f"Interest added. Balance: {self.balance}")\nclass CheckingAccount(BankAccount):\n    FEE = 2\n    def withdraw(self, amount):\n        total = amount + self.FEE\n        if total > self.balance:\n            raise ValueError("Insufficient funds")\n        self.balance -= total\n        self.transactions.append(f"withdraw {amount}")\n        print(f"Withdrew {amount} (fee: {self.FEE}). Balance: {self.balance}")' }
      },
      sideQuests: [
        { id: 'sq-5-1', title: 'Shape Hierarchy', description: 'Create Shape base class with area() and perimeter(). Implement Circle, Rectangle, Triangle. Sort shapes by area.', difficulty: 'medium', points: 55, hints: [{ text: 'Use abstract methods or raise NotImplementedError in base class', cost: 25 }], testCases: [{ input: 'circle 5\nrectangle 4 6\ntriangle 3 4 5', expected: 'Circle: area=78.54, perimeter=31.42\nRectangle: area=24.00, perimeter=20.00\nTriangle: area=6.00, perimeter=12.00\nSorted by area: Triangle, Rectangle, Circle' }] },
        { id: 'sq-5-2', title: 'Stack & Queue Classes', description: 'Implement Stack and Queue classes with push/pop/peek for Stack, enqueue/dequeue/peek for Queue. Use __repr__.', difficulty: 'medium', points: 50, hints: [{ text: 'Stack is LIFO (last in first out), Queue is FIFO', cost: 20 }], testCases: [{ input: 'stack\npush 1\npush 2\npush 3\npeek\npop\nqueue\nenqueue 10\nenqueue 20\ndequeue', expected: 'Stack: [1, 2, 3]\n3\nPopped: 3\nQueue: [10, 20]\nDequeued: 10' }] },
        { id: 'sq-5-3', title: 'Linked List Warrior', description: 'Implement LinkedList with append, prepend, delete, reverse, and print. No built-in list.', difficulty: 'hard', points: 75, hints: [{ text: 'Node class: value, next=None. LinkedList: head=None', cost: 35 }], testCases: [{ input: 'append 1\nappend 2\nappend 3\nprepend 0\ndelete 2\nprint\nreverse\nprint', expected: '0 -> 1 -> 2 -> 3\n0 -> 1 -> 3\n3 -> 1 -> 0' }] },
        { id: 'sq-5-4', title: 'Observer Pattern', description: 'Implement EventSystem with subscribe(event, callback) and emit(event, data). Multiple subscribers per event.', difficulty: 'hard', points: 70, hints: [{ text: 'Use dict of lists: subscribers = defaultdict(list)', cost: 35 }], testCases: [{ input: 'subscribe login print_hello\nsubscribe login log_time\nemit login Alice', expected: 'Hello, Alice!\nLogged: Alice at login' }] },
        { id: 'sq-5-5', title: 'Matrix Class', description: 'Create Matrix class with +, *, transpose, determinant (2×2 and 3×3), and __str__.', difficulty: 'hard', points: 75, hints: [{ text: 'Overload __add__ and __mul__. det2x2 = ad-bc', cost: 35 }], testCases: [{ input: '2 3\n1 2\n3 4\n5 6\n2 2\n1 2\n3 4', expected: 'Add:\n6 8\n8 10\nMul (A×B):\n7 10\n15 22\nDet B: -2' }] },
        { id: 'sq-5-6', title: 'Student Gradebook', description: 'Student class with grades. Add grade, calculate GPA, letter grade, class ranking. Sort students by GPA.', difficulty: 'medium', points: 55, hints: [{ text: 'GPA = average of grades (0-100 scale). A:90+, B:80+, C:70+, D:60+, F:<60', cost: 25 }], testCases: [{ input: 'Alice 85 90 78\nBob 70 65 80\nCharlie 95 92 98', expected: 'Charlie: 95.0 (A)\nAlice: 84.33 (B)\nBob: 71.67 (C)' }] },
        { id: 'sq-5-7', title: 'Iterator Protocol', description: 'Create a Range class that mimics range() using __iter__ and __next__. Also create a Fibonacci iterator.', difficulty: 'hard', points: 70, hints: [{ text: 'Implement __iter__ returning self, __next__ raising StopIteration when done', cost: 35 }], testCases: [{ input: '1 10 2\n8', expected: '1 3 5 7 9\n0 1 1 2 3 5 8 13' }] },
        { id: 'sq-5-8', title: 'Context Manager', description: 'Implement a Timer context manager using __enter__ and __exit__. Print elapsed time on exit.', difficulty: 'hard', points: 65, hints: [{ text: 'Store start time in __enter__, compute elapsed in __exit__', cost: 35 }], testCases: [{ input: '100000', expected_pattern: 'Sum: 5000050000\nElapsed:' }] },
        { id: 'sq-5-9', title: 'Strategy Pattern', description: 'Implement a sorter with Strategy pattern: BubbleSort, QuickSort, MergeSort strategies. Choose at runtime.', difficulty: 'hard', points: 80, hints: [{ text: 'Each strategy class has a sort(arr) method. Sorter stores a strategy and delegates.', cost: 40 }], testCases: [{ input: 'bubble\n5 3 8 1 9 2', expected: 'Sorted: 1 2 3 5 8 9\nSteps: 10' }] },
        { id: 'sq-5-10', title: 'Mini ORM', description: 'Create a simple ORM: Model base class with save(), find_by(), all(). Use a dict as in-memory DB. Subclass User(name, email, age).', difficulty: 'expert', points: 90, hints: [{ text: 'Class-level dict to store records. Auto-increment ID.', cost: 45 }], testCases: [{ input: 'User Alice alice@test.com 25\nUser Bob bob@test.com 30\nfind_by name Alice\nall', expected: 'Saved: User(1, Alice)\nSaved: User(2, Bob)\nFound: User(1, Alice)\nAll: User(1, Alice), User(2, Bob)' }] }
      ]
    },
    {
      id: 'stage-6',
      title: 'File & Error Intel: I/O Mastery',
      description: 'Read from the field, write your reports. Master file I/O and bulletproof your code with exception handling.',
      difficulty: 'Major',
      level: 6,
      xpReward: 350,
      requiredLevel: 10,
      concepts: ['File Read/Write', 'CSV', 'JSON', 'Exception Handling', 'Context Managers', 'Logging'],
      lessons: [
        {
          id: 'l-6-0', title: 'Exception Handling', conceptTag: 'Exception Handling',
          explanation: 'Exceptions are errors that occur at runtime. try/except catches them so your program can recover gracefully instead of crashing. Use except ExceptionType as e to get the error message. The finally block runs whether or not an error occurred.',
          exampleCode: `def safe_divide(a, b):
    try:
        result = a / b
        return result
    except ZeroDivisionError:
        return "Error: cannot divide by zero"
    except TypeError as e:
        return f"Error: {e}"
    finally:
        print(f"  (attempted {a} / {b})")

print(safe_divide(10, 2))
print(safe_divide(10, 0))
print(safe_divide(10, "x"))

# Custom exceptions
class ValidationError(Exception):
    def __init__(self, field, msg):
        super().__init__(f"{field}: {msg}")
        self.field = field

def validate_age(age):
    if not isinstance(age, int):
        raise ValidationError("age", "must be an integer")
    if age < 0 or age > 150:
        raise ValidationError("age", f"{age} is out of range 0-150")
    return age

for val in [25, -1, "old", 200]:
    try:
        print(f"Valid age: {validate_age(val)}")
    except ValidationError as e:
        print(f"Invalid — {e}")`,
          exampleInput: '',
          tryItPrompt: 'Write a function safe_int(s) that tries to convert s to int and returns the int on success, or -1 on failure (no crash). Test with "42", "abc", "3.14".',
          tryItStarter: `def safe_int(s):
    try:
        return int(s)
    except ValueError:
        return -1

for s in ["42", "abc", "3.14", "007"]:
    print(f"safe_int({s!r}) = {safe_int(s)}")
`,
          tryItInput: ''
        },
        {
          id: 'l-6-1', title: 'File Read & Write', conceptTag: 'File Read/Write',
          explanation: 'open(path, mode) opens a file. mode "r" reads, "w" writes (overwrites), "a" appends. Always use the with statement — it automatically closes the file even if an error occurs. io.StringIO lets you practice the same API without creating real files.',
          exampleCode: `import io

# io.StringIO behaves exactly like a real file object
# Replace io.StringIO() with open("report.txt", "w") in real code

# Writing
buf = io.StringIO()
lines_to_write = ["Line 1: Recon complete", "Line 2: Target acquired", "Line 3: Mission success"]
for line in lines_to_write:
    buf.write(line + "\\n")

# Reading back
buf.seek(0)                     # rewind to start
content = buf.read()
print("=== Full file ===")
print(content)

# Read line by line
buf.seek(0)
print("=== Line by line ===")
for i, line in enumerate(buf, 1):
    print(f"  [{i}] {line.rstrip()}")

# readlines() → list of strings
buf.seek(0)
lines = buf.readlines()
print(f"Total lines: {len(lines)}")`,
          exampleInput: '',
          tryItPrompt: 'Simulate reading a CSV-style "file" (use io.StringIO). Read each line, split by comma, print the first and third column.',
          tryItStarter: `import io

data = """Alice,25,Engineer
Bob,30,Manager
Charlie,22,Intern"""

buf = io.StringIO(data)
for line in buf:
    parts = line.strip().split(",")
    print(f"Name: {parts[0]}, Role: {parts[2]}")
`,
          tryItInput: ''
        },
        {
          id: 'l-6-2', title: 'JSON', conceptTag: 'JSON',
          explanation: 'JSON (JavaScript Object Notation) is the web\'s data language. json.dumps() converts a Python object to a JSON string; json.loads() converts back. Python dicts become JSON objects, lists become arrays, True/False become true/false, None becomes null.',
          exampleCode: `import json

# Python → JSON
soldier = {
    "name": "Ghost",
    "rank": "Sergeant",
    "stats": {"kills": 47, "missions": 12},
    "active": True,
    "callsign": None
}

json_str = json.dumps(soldier, indent=2)
print("Serialized:")
print(json_str)

# JSON → Python
raw = '{"name": "Soap", "kills": 33, "tags": ["stealth", "cqc"]}'
loaded = json.loads(raw)
print("\\nDeserialized:")
print(f"  Name: {loaded['name']}")
print(f"  Tags: {', '.join(loaded['tags'])}")

# Modify and re-serialize
loaded["kills"] += 5
print("\\nModified:")
print(json.dumps(loaded, indent=2))`,
          exampleInput: '',
          tryItPrompt: 'Parse the given JSON string, find the player with the highest score, and print their name and score.',
          tryItStarter: `import json

data = \'\'\'[
  {"name": "Alice", "score": 1540},
  {"name": "Bob",   "score": 2310},
  {"name": "Eve",   "score": 1890}
]\'\'\

players = json.loads(data)
best = max(players, key=lambda p: p["score"])
print(f"Top player: {best['name']} with {best['score']} points")
`,
          tryItInput: ''
        },
        {
          id: 'l-6-3', title: 'CSV Processing', conceptTag: 'CSV',
          explanation: 'The csv module handles quoting, commas-in-values, and encodings automatically — never split CSV by hand with .split(","). csv.DictReader reads each row as a dictionary using the header row as keys, which is the most convenient form for data processing.',
          exampleCode: `import csv, io

csv_data = """name,score,grade
Alice,92,A
Bob,78,C
Charlie,85,B
Diana,95,A
"""

reader = csv.DictReader(io.StringIO(csv_data))
students = list(reader)

print("Students:")
for s in students:
    print(f"  {s['name']}: {s['score']} ({s['grade']})")

scores = [int(s['score']) for s in students]
avg    = sum(scores) / len(scores)
best   = max(students, key=lambda s: int(s['score']))

print(f"\\nAverage: {avg:.1f}")
print(f"Top scorer: {best['name']} ({best['score']})")

# Write modified CSV
out = io.StringIO()
writer = csv.DictWriter(out, fieldnames=["name", "score", "grade", "passed"])
writer.writeheader()
for s in students:
    s["passed"] = "yes" if int(s["score"]) >= 80 else "no"
    writer.writerow(s)
print("\\nWith 'passed' column:")
print(out.getvalue())`,
          exampleInput: '',
          tryItPrompt: 'Use csv.DictReader to parse the sample CSV. Print the name and score of every student who scored above 80.',
          tryItStarter: `import csv, io

data = """name,score,subject
Alice,88,Math
Bob,72,Math
Charlie,95,Science
Diana,61,Science"""

reader = csv.DictReader(io.StringIO(data))
for row in reader:
    if int(row["score"]) > 80:
        print(f"{row['name']}: {row['score']}")
`,
          tryItInput: ''
        },
        {
          id: 'l-6-4', title: 'Context Managers', conceptTag: 'Context Managers',
          explanation: 'The with statement calls __enter__ when the block starts and __exit__ when it ends — even if an error occurs. This guarantees cleanup. You can create your own context managers using a class with __enter__/__exit__, or using the @contextmanager decorator.',
          exampleCode: `import time
from contextlib import contextmanager

# Context manager via class
class Timer:
    def __enter__(self):
        self._start = time.perf_counter()
        print("⏱  Timer started")
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        elapsed = time.perf_counter() - self._start
        print(f"⏱  Elapsed: {elapsed*1000:.2f} ms")
        return False    # do not suppress exceptions

with Timer():
    total = sum(range(500_000))
    print(f"Sum: {total}")

# Context manager via decorator — simpler syntax
@contextmanager
def logged(name):
    print(f"[START] {name}")
    try:
        yield
    except Exception as e:
        print(f"[ERROR] {name}: {e}")
        raise
    finally:
        print(f"[END]   {name}")

with logged("Data processing"):
    result = [x**2 for x in range(1000)]
    print(f"Processed {len(result)} items")`,
          exampleInput: '',
          tryItPrompt: 'Write a context manager called Indent that increases an indentation counter on enter and decreases on exit. Print messages from inside showing the current indent level.',
          tryItStarter: `from contextlib import contextmanager

level = [0]

@contextmanager
def indent():
    level[0] += 1
    try:
        yield level[0]
    finally:
        level[0] -= 1

print("Level 0")
with indent() as n:
    print(f"  Level {n}")
    with indent() as n2:
        print(f"    Level {n2}")
    print(f"  Level {n}")
print("Level 0 again")
`,
          tryItInput: ''
        },
        {
          id: 'l-6-5', title: 'Generators & Lazy Evaluation', conceptTag: 'File Read/Write',
          explanation: 'A generator function uses yield instead of return. It produces values one at a time and pauses between yields — it never builds the whole list in memory. This is essential when processing large files or infinite sequences. (yield from) delegates to another iterable.',
          exampleCode: `import sys

def countdown(n):
    """A generator that counts down from n."""
    while n > 0:
        yield n
        n -= 1

# Iterate — values produced lazily
for tick in countdown(5):
    print(tick, end=" ")
print()

# Generator expression (like list comprehension but lazy)
big_squares = (n**2 for n in range(1, 1_000_001))
print(f"Sum of first million squares: {sum(big_squares)}")

# Real use case: read a large "file" line by line
def csv_rows(text):
    for line in text.strip().split("\\n")[1:]:   # skip header
        parts = line.split(",")
        yield {"name": parts[0], "score": int(parts[1])}

data = """name,score
Alice,88
Bob,72
Charlie,95"""

total = 0
count = 0
for row in csv_rows(data):         # only one row in memory at a time
    total += row["score"]
    count += 1
print(f"Average: {total/count:.1f}")`,
          exampleInput: '',
          tryItPrompt: 'Write a generator fibonacci() that yields Fibonacci numbers infinitely. Use itertools.islice to print the first 12.',
          tryItStarter: `from itertools import islice

def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

print(list(islice(fibonacci(), 12)))
`,
          tryItInput: ''
        },
        {
          id: 'l-6-6', title: 'Multi-language: TS Async & Promises', conceptTag: 'Exception Handling',
          explanation: 'async/await is how JavaScript and TypeScript handle operations that take time (file reads, network calls). An async function always returns a Promise. await pauses until the Promise resolves. try/catch works exactly the same inside async functions. Python has the same pattern (asyncio).',
          exampleCode: `// TypeScript — async/await simulation with delays

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchUser(id: number): Promise<{name: string; score: number}> {
  await delay(10);  // simulate network
  if (id <= 0) throw new Error("Invalid user ID");
  return { name: \`User_\${id}\`, score: id * 100 };
}

async function main() {
  // Sequential
  const u1 = await fetchUser(1);
  console.log(u1);

  // Parallel — run both at the same time
  const [u2, u3] = await Promise.all([fetchUser(2), fetchUser(3)]);
  console.log(u2, u3);

  // Error handling
  try {
    await fetchUser(-1);
  } catch (err) {
    console.log("Caught:", (err as Error).message);
  }
}

main();`,
          exampleInput: '',
          tryItPrompt: 'Write an async function delay(ms) and use it to print "Ready!" after a 50ms pause. Wrap in a main() and call it.',
          tryItStarter: `function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
  console.log("Waiting...");
  await delay(50);
  console.log("Ready!");
}

main();
`,
          tryItInput: ''
        },
      ],
      challenge: {
        id: 'ch-6-main',
        title: 'Operation: Data Extractor',
        description: 'Process a CSV-like input with student records (name,math,science,english). Calculate per-student average, grade, class stats (highest/lowest/mean), and output a formatted report. Handle malformed lines.',
        difficulty: 'medium',
        points: 175,
        hints: [
          { text: 'Split each line by comma, convert scores to float', cost: 30 },
          { text: 'Wrap parsing in try/except ValueError for bad data', cost: 40 },
          { text: 'Collect all averages first, then compute class stats', cost: 50 },
        ],
        testCases: [
          { input: 'Alice,85,90,88\nBob,70,75,80\nbadline\nCharlie,95,92,98', expected: 'Alice: 87.67 (B)\nBob: 75.00 (C)\nSkipped: badline\nCharlie: 95.00 (A)\n---\nClass Mean: 85.89\nHighest: Charlie (95.00)\nLowest: Bob (75.00)' }
        ],
        starterCode: { python: '# Extract the intel...\n', javascript: '// Extract the intel...\n' },
        solution: { python: 'import sys\nstudents = []\nlines = sys.stdin.read().strip().split("\\n")\nfor line in lines:\n    parts = line.split(",")\n    if len(parts) != 4:\n        print(f"Skipped: {line}")\n        continue\n    try:\n        name = parts[0]\n        scores = [float(p) for p in parts[1:]]\n        avg = sum(scores) / 3\n        grade = "A" if avg >= 90 else "B" if avg >= 80 else "C" if avg >= 70 else "D" if avg >= 60 else "F"\n        students.append((name, avg))\n        print(f"{name}: {avg:.2f} ({grade})")\n    except ValueError:\n        print(f"Skipped: {line}")\nmean = sum(s[1] for s in students) / len(students)\nbest = max(students, key=lambda x: x[1])\nworst = min(students, key=lambda x: x[1])\nprint("---")\nprint(f"Class Mean: {mean:.2f}")\nprint(f"Highest: {best[0]} ({best[1]:.2f})")\nprint(f"Lowest: {worst[0]} ({worst[1]:.2f})")' }
      },
      sideQuests: [
        { id: 'sq-6-1', title: 'JSON Parser Mission', description: 'Input a JSON string with a list of products {name, price, qty}. Print total inventory value, most/least stocked.', difficulty: 'medium', points: 50, hints: [{ text: 'import json; data = json.loads(input())', cost: 25 }], testCases: [{ input: '[{"name":"apple","price":1.5,"qty":100},{"name":"banana","price":0.8,"qty":200},{"name":"cherry","price":3.0,"qty":50}]', expected: 'Total value: 460.0\nMost stocked: banana (200)\nLeast stocked: cherry (50)' }] },
        { id: 'sq-6-2', title: 'Log Analyzer', description: 'Input log lines (LEVEL: message). Count by level, find most frequent error message, print summary.', difficulty: 'medium', points: 55, hints: [{ text: 'Split by ": " to get level and message. Use Counter for frequency', cost: 25 }], testCases: [{ input: 'ERROR: connection failed\nINFO: server started\nERROR: connection failed\nWARNING: high memory\nERROR: timeout', expected: 'ERROR: 3\nINFO: 1\nWARNING: 1\nMost common error: connection failed (2)' }] },
        { id: 'sq-6-3', title: 'Config Parser', description: 'Parse INI-style config (sections [name], key=value pairs). Output as JSON.', difficulty: 'medium', points: 55, hints: [{ text: 'Track current section. dict[section][key] = value', cost: 25 }], testCases: [{ input: '[database]\nhost=localhost\nport=5432\n[app]\nname=myapp\ndebug=true', expected: '{"database": {"host": "localhost", "port": "5432"}, "app": {"name": "myapp", "debug": "true"}}' }] },
        { id: 'sq-6-4', title: 'Exception Chain', description: 'Write a function that reads "numbers" from input, raises custom exceptions for empty input, non-numeric, and divide-by-zero. Chain them properly.', difficulty: 'hard', points: 65, hints: [{ text: 'class ValidationError(Exception). Use "raise X from Y" for chaining', cost: 35 }], testCases: [{ input: 'abc', expected: 'ValidationError: Not a number: abc' }, { input: '0', expected: 'ValidationError: Division by zero' }, { input: '10', expected: 'Result: 1.0' }] },
        { id: 'sq-6-5', title: 'CSV Transformer', description: 'Input CSV data (header row + data rows). Filter rows where salary > 50000, add "senior" column (True if exp>5), output modified CSV.', difficulty: 'hard', points: 70, hints: [{ text: 'Use csv.reader/writer on io.StringIO for in-memory CSV processing', cost: 35 }], testCases: [{ input: 'name,salary,experience\nAlice,60000,7\nBob,45000,3\nCharlie,75000,10', expected: 'name,salary,experience,senior\nAlice,60000,7,True\nCharlie,75000,10,True' }] },
        { id: 'sq-6-6', title: 'Retry Decorator', description: 'Write a retry(max_attempts, delay) decorator. Apply it to a function that randomly fails. Show attempts.', difficulty: 'hard', points: 70, hints: [{ text: 'Loop up to max_attempts. Catch exceptions, sleep delay, re-raise if exhausted.', cost: 35 }], testCases: [] },
        { id: 'sq-6-7', title: 'Diff Tool', description: 'Input two "file" contents (separated by ---). Output lines only in first (+), only in second (-), and common (=).', difficulty: 'medium', points: 55, hints: [{ text: 'Use sets for quick lookup. Iterate both files.', cost: 25 }], testCases: [{ input: 'line1\nline2\nline3\n---\nline2\nline3\nline4', expected: '+line1\n=line2\n=line3\n-line4' }] },
        { id: 'sq-6-8', title: 'Serialize & Deserialize', description: 'Implement your own JSON serializer and deserializer for dicts/lists/strings/numbers/booleans. No json module.', difficulty: 'expert', points: 90, hints: [{ text: 'Serialize: recurse on types. Deserialize: parse character by character.', cost: 45 }], testCases: [{ input: '{"name": "test", "values": [1, 2, true, null]}', expected: 'Deserialized: {\'name\': \'test\', \'values\': [1, 2, True, None]}\nRe-serialized: {"name": "test", "values": [1, 2, true, null]}' }] },
        { id: 'sq-6-9', title: 'Template Engine', description: 'Build a mini template engine. Replace {{variable}} with values from a dict. Support {{#if cond}}...{{/if}} blocks.', difficulty: 'expert', points: 90, hints: [{ text: 'Use regex re.sub() for variable replacement. Parse if blocks with string splitting.', cost: 45 }], testCases: [{ input: 'Hello, {{name}}!\n{{#if show_age}}Age: {{age}}{{/if}}\n---\nname=World\nshow_age=true\nage=25', expected: 'Hello, World!\nAge: 25' }] },
        { id: 'sq-6-10', title: 'Rate Limiter', description: 'Simulate a rate limiter: max N requests per second. Input timestamps and request IDs. Output ALLOWED or BLOCKED.', difficulty: 'expert', points: 85, hints: [{ text: 'Use a deque. Remove entries older than 1 second. If len >= N, block.', cost: 40 }], testCases: [{ input: '3\n0.0 req1\n0.2 req2\n0.4 req3\n0.6 req4\n1.5 req5', expected: 'req1: ALLOWED\nreq2: ALLOWED\nreq3: ALLOWED\nreq4: BLOCKED\nreq5: ALLOWED' }] }
      ]
    }
  ]
};
