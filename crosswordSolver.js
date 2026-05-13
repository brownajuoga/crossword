/**
 * crosswordSolver.js
 * 
 * This module implements a crossword puzzle solver using a backtracking algorithm.
 * It identifies potential word slots in a given grid and attempts to fill them
 * with a provided list of words while ensuring a unique solution exists.
 */

/**
 * Main function to solve the crossword puzzle.
 * 
 * @param {string} puzzle - A string representing the empty puzzle grid.
 *                          Numbers (0, 1, 2) indicate words starting at that cell.
 *                          Dots (.) indicate empty/blocked spaces.
 *                          Newlines (\n) separate rows.
 * @param {string[]} words - An array of words to fill the puzzle.
 */
function crosswordSolver(puzzle, words) {
    // ---------------------------------------------------------
    // 1. INITIAL INPUT VALIDATION
    // ---------------------------------------------------------

    // Ensure puzzle is a string and words is an array
    if (typeof puzzle !== 'string' || !Array.isArray(words)) {
        console.log('Error');
        return;
    }

    // Check for duplicate words in the input list (forbidden by rules)
    if (new Set(words).size !== words.length) {
        console.log('Error');
        return;
    }

    // Reject empty puzzle strings
    if (puzzle.trim() === '') {
        console.log('Error');
        return;
    }

    // ---------------------------------------------------------
    // 2. GRID PARSING AND FORMAT VALIDATION
    // ---------------------------------------------------------

    const rows = puzzle.split('\n');
    const height = rows.length;
    const width = rows[0].length;
    const grid = [];

    for (let r = 0; r < height; r++) {
        // Ensure all rows have the same width
        if (rows[r].length !== width) {
            console.log('Error');
            return;
        }
        
        const gridRow = [];
        for (let c = 0; c < width; c++) {
            const char = rows[r][c];
            
            // Validate character types (only '.', '0', '1', '2' allowed for valid starts)
            if (char !== '.' && (char < '0' || char > '2')) {
                // If the character is a digit > 2, it's an error based on standard H/V directions
                if (char >= '3' && char <= '9') {
                    console.log('Error');
                    return;
                }
                // Any other non-period, non-digit character is invalid
                console.log('Error');
                return;
            }
            gridRow.push(char);
        }
        grid.push(gridRow);
    }

    // ---------------------------------------------------------
    // 3. WORD SLOT IDENTIFICATION
    // ---------------------------------------------------------

    const slots = [];
    for (let r = 0; r < height; r++) {
        for (let c = 0; c < width; c++) {
            // Skip empty/blocked spaces
            if (grid[r][c] === '.') continue;

            // --- Horizontal Slot Check ---
            // A horizontal slot starts if:
            // - It's at the left edge OR the cell to its left is a '.'
            // - AND it can extend at least 2 cells to the right
            if (c === 0 || grid[r][c - 1] === '.') {
                let length = 0;
                while (c + length < width && grid[r][c + length] !== '.') {
                    length++;
                }
                if (length >= 2) {
                    slots.push({ r, c, len: length, dir: 'H' });
                }
            }

            // --- Vertical Slot Check ---
            // A vertical slot starts if:
            // - It's at the top edge OR the cell above it is a '.'
            // - AND it can extend at least 2 cells downwards
            if (r === 0 || grid[r - 1][c] === '.') {
                let length = 0;
                while (r + length < height && grid[r + length][c] !== '.') {
                    length++;
                }
                if (length >= 2) {
                    slots.push({ r, c, len: length, dir: 'V' });
                }
            }
        }
    }

    // ---------------------------------------------------------
    // 4. CONSTRAINT VALIDATION
    // ---------------------------------------------------------

    // Verify that the number of slots starting at each cell matches the numeric hint
    for (let r = 0; r < height; r++) {
        for (let c = 0; c < width; c++) {
            if (grid[r][c] === '.') continue;
            
            const expectedStarts = parseInt(grid[r][c]);
            const actualStarts = slots.filter(s => s.r === r && s.c === c).length;
            
            if (expectedStarts !== actualStarts) {
                console.log('Error');
                return;
            }
        }
    }

    // The number of identified slots must exactly match the number of provided words
    if (slots.length !== words.length) {
        console.log('Error');
        return;
    }

    // ---------------------------------------------------------
    // 5. BACKTRACKING SOLVER
    // ---------------------------------------------------------

    // workingGrid will store the characters as we place them
    const workingGrid = grid.map(row => row.map(cell => cell === '.' ? '.' : null));
    let solutions = [];

    // Helper to check if a word can fit in a slot without character conflicts
    function canPlace(slot, word) {
        for (let i = 0; i < word.length; i++) {
            const r = slot.dir === 'H' ? slot.r : slot.r + i;
            const c = slot.dir === 'H' ? slot.c + i : slot.c;
            const currentCell = workingGrid[r][c];
            
            // Conflict if cell already has a different letter
            if (currentCell !== null && currentCell !== word[i]) {
                return false;
            }
        }
        return true;
    }

    // Helper to write a word into the working grid and return previous values for backtracking
    function place(slot, word) {
        const originalChars = [];
        for (let i = 0; i < word.length; i++) {
            const r = slot.dir === 'H' ? slot.r : slot.r + i;
            const c = slot.dir === 'H' ? slot.c + i : slot.c;
            originalChars.push(workingGrid[r][c]);
            workingGrid[r][c] = word[i];
        }
        return originalChars;
    }

    // Helper to restore previous values (backtrack)
    function unplace(slot, originalChars) {
        for (let i = 0; i < originalChars.length; i++) {
            const r = slot.dir === 'H' ? slot.r : slot.r + i;
            const c = slot.dir === 'H' ? slot.c + i : slot.c;
            workingGrid[r][c] = originalChars[i];
        }
    }

    // Track usage of each word
    const wordsWithStatus = words.map(w => ({ word: w, used: false }));

    /**
     * Core recursive function to explore word placements.
     * @param {number} slotIdx - The index of the slot we are currently trying to fill.
     */
    function solve(slotIdx) {
        // Base case: successfully filled all slots
        if (slotIdx === slots.length) {
            // Record this solution as a formatted string
            solutions.push(workingGrid.map(row => row.join('')).join('\n'));
            return;
        }

        const slot = slots[slotIdx];
        
        // Try each word for the current slot
        for (let i = 0; i < wordsWithStatus.length; i++) {
            const wordObj = wordsWithStatus[i];
            
            // Word must be unused and match the slot's length
            if (wordObj.used || wordObj.word.length !== slot.len) continue;

            // Check if word fits with existing characters on the grid
            if (canPlace(slot, wordObj.word)) {
                // Place word and recurse
                const backtrackData = place(slot, wordObj.word);
                wordObj.used = true;
                
                solve(slotIdx + 1);
                
                // OPTIMIZATION/UNIQUENESS CHECK:
                // If we found more than one solution, we can stop immediately
                if (solutions.length > 1) return;

                // Restore state (Backtrack)
                wordObj.used = false;
                unplace(slot, backtrackData);
            }
        }
    }

    // Start solving from the first slot
    solve(0);

    // ---------------------------------------------------------
    // 6. OUTPUT GENERATION
    // ---------------------------------------------------------

    // Puzzle must have EXACTLY one unique solution
    if (solutions.length === 1) {
        console.log(solutions[0]);
    } else {
        console.log('Error');
    }
}

// Export the function for CommonJS environments (Node.js)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { crosswordSolver };
}

// Export for ES modules
export { crosswordSolver };