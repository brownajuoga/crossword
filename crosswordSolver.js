// CROSSWORD SOLVER - Main Function and Helpers
// This solver uses backtracking algorithm to fill crossword grids with given words

function crosswordSolver(puzzle, words) {
    // Main solver function - orchestrates the entire solution
    
    // STEP 1: Input Validation & Parsing
    // TODO: Validate puzzle string format and dimensions
    // TODO: Convert puzzle to 2D grid
    // TODO: Validate words array
    
    // STEP 2: Preprocessing - Identify Word Slots
    // TODO: Scan grid to find all possible word placements
    // TODO: Build list of slots with positions and lengths
    
    // STEP 3: Build Constraint Mapping
    // TODO: Find intersections between slots
    // TODO: Create mapping of which cells are shared
    
    // STEP 4: Find Unique Solution via Backtracking
    // TODO: Initialize solution tracking
    // TODO: Run backtracking algorithm
    // TODO: Check for solution uniqueness
    
    // STEP 5: Generate Output
    // TODO: Convert solution to formatted string
    // TODO: Print result or 'Error'
}

// ==================== HELPER FUNCTIONS ====================

// Helper 1: Parse puzzle string into 2D grid
function parsePuzzle(puzzle) {
    // Parameters:
    //   puzzle: string with newlines and characters
    
    // Returns:
    //   { grid: 2D array, rows: number, cols: number }
    
    // TODO: Split by newline to get rows
    // TODO: Validate all rows have same length
    // TODO: Validate characters (digits 0-9, dots, newlines)
    // TODO: Convert to 2D array
}

// Helper 2: Validate words array
function validateWords(words, totalNumbers) {
    // Parameters:
    //   words: array of strings
    //   totalNumbers: sum of all digits in puzzle
    
    // Returns:
    //   boolean - true if valid
    
    // TODO: Check words is non-empty array
    // TODO: Check all elements are strings
    // TODO: Check no duplicates
    // TODO: Verify count matches totalNumbers
}

// Helper 3: Find all word slots in the grid
function findWordSlots(grid) {
    // Parameters:
    //   grid: 2D array of characters
    
    // Returns:
    //   array of slot objects: {row, col, direction, length, id}
    
    // TODO: Scan each cell for numbers
    // TODO: For each number, check right and down directions
    // TODO: Calculate slot length (until grid edge or '0')
    // TODO: Only create slot if length >= 2
}

// Helper 4: Build intersection mapping between slots
function buildIntersections(slots, grid) {
    // Parameters:
    //   slots: array of slot objects
    //   grid: 2D array for dimensions
    
    // Returns:
    //   array mapping each slot to its intersections
    
    // TODO: For each pair of slots (horizontal + vertical)
    // TODO: Check if they intersect at a cell
    // TODO: Record which slot positions intersect
}

// Helper 5: Check if word can be placed in slot given current assignments
function canPlaceWord(slot, word, assignments, intersections) {
    // Parameters:
    //   slot: slot object
    //   word: string to place
    //   assignments: current word assignments
    //   intersections: intersection mapping
    
    // Returns:
    //   boolean - true if word fits with existing letters
    
    // TODO: For each cell in slot
    // TODO: Check if intersecting slot has assigned word
    // TODO: Verify letters match at intersection points
    // TODO: Return false immediately on mismatch
}

// Helper 6: Backtracking algorithm to find solutions
function backtrack(slots, words, assignment, intersections, solutions) {
    // Parameters:
    //   slots: array of slots to fill
    //   words: array of available words
    //   assignment: object mapping slot id -> word
    //   intersections: intersection mapping
    //   solutions: array to collect found solutions
    
    // Returns:
    //   void (solutions array is modified)
    // If we already found 2 solutions, stop early (no need to find more)
    if (solutions.length >= 2) return;
    
    // Check if all slots are filled
    if (Object.keys(assignment).length === slots.length) {
        // Found a complete solution - store a copy
        solutions.push({ ...assignment });
        return;
    }
    
    // Select next unassigned slot (with fewest options)
    const usedWords = Object.values(assignment);
    const usedWordsSet = new Set(usedWords);
    const nextSlot = selectNextSlot(slots, assignment, words, usedWordsSet, intersections);
    
    // If no slot available (should not happen), return
    if (!nextSlot) return;
    
    // Get candidate words for this slot
    const candidates = getCandidates(nextSlot, words, usedWordsSet, assignment, intersections);
    
    // Try each candidate word
    for (const word of candidates) {
        // Assign word to slot
        assignment[nextSlot.id] = word;
        
        // Recurse
        backtrack(slots, words, assignment, intersections, solutions);
        
        // Backtrack - remove assignment
        delete assignment[nextSlot.id];
        
        // Early exit if we found multiple solutions
        if (solutions.length >= 2) return;
    }
}

// Helper 7: Get candidate words for a slot
function getCandidates(slot, words, usedWords, currentAssignment, intersections) {
    // Parameters:
    //   slot: slot object
    //   words: all available words
    //   usedWords: set of already used words
    //   currentAssignment: current partial assignment
    //   intersections: intersection mapping
    
    // Returns:
    //   array of words that fit length and constraints
    
    const candidates = [];
    
    // Filter words by length match
    const wordsOfCorrectLength = words.filter(word => word.length === slot.length);
    
    // For each word, check if it can be placed
    for (const word of wordsOfCorrectLength) {
        // Filter out already used words
        if (usedWords.has(word)) continue;
        
        // Check intersection constraints
        let fitsConstraints = true;
        
        // Check each intersection point
        for (const intersection of intersections[slot.id] || []) {
            const otherSlotId = intersection.slotId;
            const otherWord = currentAssignment[otherSlotId];
            
            // If the intersecting slot hasn't been filled yet, skip constraint check
            if (!otherWord) continue;
            
            // Get letter from current word at intersection position
            const currentLetter = word[intersection.position];
            
            // Get letter from other word at intersecting position
            const otherLetter = otherWord[intersection.intersectingPosition];
            
            // Letters must match
            if (currentLetter !== otherLetter) {
                fitsConstraints = false;
                break;
            }
        }
        
        // If word fits all constraints, add to candidates
        if (fitsConstraints) {
            candidates.push(word);
        }
    }
    
    // Return filtered list
    return candidates;
}

// Helper 8: Select next slot to fill (MRV heuristic)
function selectNextSlot(slots, assignment, words, usedWords, intersections) {
    // Parameters:
    //   slots: all slots
    //   assignment: current assignments
    //   words: available words
    //   usedWords: used words set
    //   intersections: intersection mapping
    
    // Returns:
    //   slot with minimum remaining values (fewest candidates)
    
    let bestSlot = null;
    let minCandidates = Infinity;
    
    // Find unassigned slots
    for (const slot of slots) {
        // Skip already assigned slots
        if (assignment[slot.id] !== undefined) continue;
        
        // Count candidate words for this slot
        const candidates = getCandidates(slot, words, usedWords, assignment, intersections);
        const candidateCount = candidates.length;
        
        // If any slot has zero candidates, this path is dead
        if (candidateCount === 0) {
            return null;
        }
        
        // Track slot with fewest candidates (MRV heuristic)
        if (candidateCount < minCandidates) {
            minCandidates = candidateCount;
            bestSlot = slot;
        }
    }
    
    // Return slot with fewest candidates
    return bestSlot;
}

// Helper 9: Apply word placement to grid
function applyPlacement(grid, slot, word) {
    // Parameters:
    //   grid: current grid state
    //   slot: slot object
    //   word: word to place
    
    // Returns:
    //   new grid with word placed
    
    // Create deep copy of grid
    const newGrid = grid.map(row => [...row]);
    
    // For each position in slot, place letter from word
    if (slot.direction === 'horizontal') {
        for (let i = 0; i < word.length; i++) {
            newGrid[slot.row][slot.col + i] = word[i];
        }
    } else { // vertical direction
        for (let i = 0; i < word.length; i++) {
            newGrid[slot.row + i][slot.col] = word[i];
        }
    }
    
    // Return updated grid
    return newGrid;
}

// Helper 10: Convert grid to formatted output string
function gridToString(grid) {
    // Parameters:
    //   grid: 2D array of characters
    
    // Returns:
    //   string with rows joined by newlines
    
    // Join each row into string
    const rowStrings = [];
    for (let i = 0; i < grid.length; i++) {
        rowStrings.push(grid[i].join(''));
    }
    
    // Join rows with newline character and return
    return rowStrings.join('\n');
}

// Helper 11: Validate final solution is complete
function validateSolution(grid, originalGrid) {
    // Parameters:
    //   grid: solved grid
    //   originalGrid: original puzzle grid
    
    // Returns:
    //   boolean - true if solution is valid
    
    // Check dimensions match
    if (grid.length !== originalGrid.length || grid[0].length !== originalGrid[0].length) {
        return false;
    }
    
    // Check all cells
    for (let i = 0; i < grid.length; i++) {
        for (let j = 0; j < grid[0].length; j++) {
            const originalCell = originalGrid[i][j];
            const solvedCell = grid[i][j];
            
            // Check dots remain dots
            if (originalCell === '.') {
                if (solvedCell !== '.') {
                    return false;
                }
            }
            // Check numbers are replaced with letters (a-z, A-Z)
            else if (originalCell >= '0' && originalCell <= '9') {
                // Should be a letter
                if (!(solvedCell >= 'a' && solvedCell <= 'z') && 
                    !(solvedCell >= 'A' && solvedCell <= 'Z')) {
                    return false;
                }
            }
            // Any other character is invalid
            else {
                return false;
            }
        }
    }
    
    // Check no empty/invalid cells (all good already checked above)
    return true;
}

// Helper 12: Count total numbers in grid (sum of all digits)
function countTotalNumbers(grid) {
    // Parameters:
    //   grid: 2D array
    
    // Returns:
    //   sum of all numeric values in grid
    
    let total = 0;
    
    // Iterate through grid
    for (let i = 0; i < grid.length; i++) {
        for (let j = 0; j < grid[0].length; j++) {
            const cell = grid[i][j];
            // If char is digit, add parseInt value
            if (cell >= '0' && cell <= '9') {
                total += parseInt(cell, 10);
            }
        }
    }
    
    // Return total sum
    return total;
}

// Export for testing (if using Node.js modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { crosswordSolver };
}                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        