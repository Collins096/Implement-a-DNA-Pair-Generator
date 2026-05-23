# DNA Pair Generator

A simple JavaScript project that generates the matching DNA base pairs for a given DNA strand.

In DNA structure, bases always pair in a specific way:

* **A** pairs with **T**
* **T** pairs with **A**
* **C** pairs with **G**
* **G** pairs with **C**

This project takes a DNA string and returns a 2D array showing each base and its matching pair.

---

# Features

* Accepts a DNA string of any length
* Generates correct DNA base pair matches
* Returns results as a 2D array
* Uses clean and beginner-friendly JavaScript
* Includes example test cases

---

# Technologies Used

* JavaScript (ES6)

---

# Project Structure

```plaintext
dna-pair-generator/
│
├── index.js
└── README.md
```

---

# Code

```javascript
function pairElement(str) {
  // Object containing DNA base pairs
  const pairs = {
    A: "T",
    T: "A",
    C: "G",
    G: "C"
  };

  // Convert each character into a pair
  return str.split("").map(base => [base, pairs[base]]);
}

// Example tests
console.log(pairElement("ATCGA"));
console.log(pairElement("TTGAG"));
console.log(pairElement("CTCTA"));
```

---

# How It Works

## Step 1: Create Base Pair Rules

A JavaScript object stores the DNA matching rules.

```javascript
const pairs = {
  A: "T",
  T: "A",
  C: "G",
  G: "C"
};
```

---

## Step 2: Split the String

The DNA string is converted into an array of characters.

```javascript
str.split("")
```

Example:

```javascript
"ATCG"
```

becomes:

```javascript
["A", "T", "C", "G"]
```

---

## Step 3: Generate Matching Pairs

The `map()` method loops through each base and creates a pair.

```javascript
map(base => [base, pairs[base]])
```

Example:

```javascript
["A", "T"]
["C", "G"]
```

---

# Example Outputs

## Example 1

### Input

```javascript
pairElement("ATCGA")
```

### Output

```javascript
[
  ["A", "T"],
  ["T", "A"],
  ["C", "G"],
  ["G", "C"],
  ["A", "T"]
]
```

---

## Example 2

### Input

```javascript
pairElement("TTGAG")
```

### Output

```javascript
[
  ["T", "A"],
  ["T", "A"],
  ["G", "C"],
  ["A", "T"],
  ["G", "C"]
]
```

---

## Example 3

### Input

```javascript
pairElement("CTCTA")
```

### Output

```javascript
[
  ["C", "G"],
  ["T", "A"],
  ["C", "G"],
  ["T", "A"],
  ["A", "T"]
]
```

---

# Concepts Practiced

This project helps practice:

* Functions
* Objects
* Arrays
* Array methods
* `split()`
* `map()`
* Returning 2D arrays
* JavaScript ES6 syntax

---

# User Stories Completed

* Created a function named `pairElement`
* Function accepts one argument
* Returns a 2D array
* Correctly pairs:

  * A → T
  * T → A
  * C → G
  * G → C

---

# How to Run

## Using Node.js

1. Save the file as `index.js`
2. Open terminal in the project folder
3. Run:

```bash
node index.js
```

---

# Expected Console Output

```javascript
[
  [ 'A', 'T' ],
  [ 'T', 'A' ],
  [ 'C', 'G' ],
  [ 'G', 'C' ],
  [ 'A', 'T' ]
]

[
  [ 'T', 'A' ],
  [ 'T', 'A' ],
  [ 'G', 'C' ],
  [ 'A', 'T' ],
  [ 'G', 'C' ]
]

[
  [ 'C', 'G' ],
  [ 'T', 'A' ],
  [ 'C', 'G' ],
  [ 'T', 'A' ],
  [ 'A', 'T' ]
]
```

---

# Learning Outcome

By building this project, you learn how to:

* Transform strings into arrays
* Use lookup objects for matching values
* Create nested arrays
* Use JavaScript array methods effectively
* Write cleaner and shorter code using ES6

---

# License

This project is open-source and free to use.
