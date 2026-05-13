# Crossword Puzzle Solver

[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-14.x+-green.svg)](https://nodejs.org/)

## Overview

A sophisticated crossword puzzle solver engine that automatically fills empty crossword templates with given word lists using constraint satisfaction and backtracking algorithms. The solver ensures unique solutions and handles ambiguous or unsolvable configurations with robust error handling.

This engine serves as the core component for crossword puzzle generators, game development, and word placement optimization systems.

## Features

- **Intelligent Word Placement** - Automatically determines optimal word positions
- **Constraint Satisfaction** - Handles crossing words and overlapping letters
- **Solution Uniqueness Guarantee** - Ensures exactly one valid solution exists
- **Comprehensive Validation** - Detects invalid puzzles, formatting errors, and unsolvable configurations
- **Backtracking Algorithm** - Efficiently explores solution space with pruning
- **Modular Architecture** - Clean separation of concerns with reusable helper functions

## Getting Started

### Prerequisites

- Node.js (v14.0 or higher)
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone https://learn.zone01kisumu.ke/git/mkangeth/crossword.git

# Navigate to project directory
cd crossword

# No additional dependencies required - pure JavaScript implementation
```

### Usage

```javascript
const { crosswordSolver } = require('./crosswordSolver');

// Define your puzzle grid
const emptyPuzzle = `2001
0..0
1000
0..0`;

// Define your word list
const words = ["casa", "alan", "ciao", "anta"];

// Solve the puzzle
crosswordSolver(emptyPuzzle, words);

/* Output:
casa
i..l
anta
o..n
*/
```

## Puzzle Format Specification

### Grid Representation

The puzzle grid is represented as a string with the following rules:

| Character | Meaning |
|-----------|---------|
| `0-9` | Number of words starting from this position |
| `.` | Empty space that remains unfilled |
| `\n` | Row delimiter |

### Rules

1. **Number Cells**: Each digit indicates how many words start from that cell (max 9)
2. **Word Directions**: Words can be placed horizontally (right) or vertically (down)
3. **Minimum Length**: All words must be at least 2 characters long
4. **No Gaps**: Words cannot have gaps and must extend to grid boundaries or '0' cells
5. **Overlaps**: Crossing words must share matching letters at intersection points

### Example Puzzle Structure

```
2 0 0 1
0 . . 0
1 0 0 0
0 . . 0
```

- `2` at (0,0): Two words start here (one right, one down)
- `1` at (0,3): One word starts here (right or down)
- `.`: Empty cells that remain as dots in solution

## API Reference

### `crosswordSolver(puzzle, words)`

Solves the crossword puzzle with given words.

**Parameters:**
- `puzzle` (string): The empty puzzle grid representation
- `words` (array): List of words to place in the grid

**Returns:** 
- `void` (prints result to console)

**Error Cases:**
- Prints 'Error' if puzzle has no solution
- Prints 'Error' if multiple solutions exist
- Prints 'Error' if input format is invalid
- Prints 'Error' if word list doesn't match puzzle requirements

## Architecture

```
crosswordSolver.js
└── crosswordSolver()        # Main entry point
    ├── Input Validation     # Basic checks for types, duplicates, and empty strings
    ├── Grid Parsing         # Converts puzzle string to 2D array and validates characters
    ├── Slot Identification  # Scans grid for horizontal and vertical word placements
    ├── Constraint Matching  # Verifies numeric hints match starting slots
    └── Backtracking Solver  # Recursive DFS to find unique solution
        ├── canPlace()       # Validates word fit and overlaps
        ├── place()          # Writes word to grid for exploration
        ├── unplace()        # Removes word for backtracking
        └── solve()          # Core recursion and uniqueness check
```

 ## Examples

### Basic 2x2 Grid
```javascript
const puzzle = `12
21`;
const words = ["ab", "cd", "ef", "gh"];
crosswordSolver(puzzle, words);
```

### Complex Intersections
```javascript
const puzzle = `2001
0..0
1000
0..0`;
const words = ["casa", "alan", "ciao", "anta"];
crosswordSolver(puzzle, words);
// Output:
// casa
// i..l
// anta
// o..n
```

### Invalid Input - Multiple Solutions
```javascript
const puzzle = `11
11`;
const words = ["ab", "cd", "ef", "gh"];
crosswordSolver(puzzle, words);
// Output: Error
```

## Testing

Run the test suite:

```bash
# Run all tests
node test/crossword.test.js

# Run specific test cases
node test/validation.test.js
node test/backtracking.test.js
```

### Test Coverage

- Input validation
- Grid parsing
- Word slot detection  
- Intersection mapping
- Constraint satisfaction
- Solution uniqueness
- Edge cases and error handling

 
## License

Distributed under the MIT License. See `LICENSE` for more information.

 
## Additional Resources

- [Backtracking Algorithms](https://en.wikipedia.org/wiki/Backtracking)
- [Constraint Satisfaction Problems](https://en.wikipedia.org/wiki/Constraint_satisfaction_problem)
- [JavaScript String Manipulation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String)

---

 