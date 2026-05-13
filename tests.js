import { crosswordSolver } from './crosswordSolver.js';

const tests = [
  {
    name: 'Standard puzzle',
    puzzle: '2001\n0..0\n1000\n0..0',
    words: ['casa', 'alan', 'ciao', 'anta'],
    expected: 'casa\ni..l\nanta\no..n'
  },
  {
    name: 'Sun/Beach puzzle',
    puzzle: `...1...........
..1000001000...
...0....0......
.1......0...1..
.0....100000000
100000..0...0..
.0.....1001000.
.0.1....0.0....
.10000000.0....
.0.0......0....
.0.0.....100...
...0......0....
..........0....`,
    words: ['sun', 'sunglasses', 'suncream', 'swimming', 'bikini', 'beach', 'icecream', 'tan', 'deckchair', 'sand', 'seaside', 'sandals'],
    expected: `...s...........
..sunglasses...
...n....u......
.s......n...s..
.w....deckchair
bikini..r...n..
.m.....seaside.
.m.b....a.a....
.icecream.n....
.n.a......d....
.g.c.....tan...
...h......l....
..........s....`
  },
  {
    name: 'Food puzzle',
    puzzle: `..1.1..1...
10000..1000
..0.0..0...
..1000000..
..0.0..0...
1000..10000
..0.1..0...
....0..0...
..100000...
....0..0...
....0......`,
    words: ['popcorn', 'fruit', 'flour', 'chicken', 'eggs', 'vegetables', 'pasta', 'pork', 'steak', 'cheese'],
    expected: `..p.f..v...
flour..eggs
..p.u..g...
..chicken..
..o.t..t...
pork..pasta
..n.s..b...
....t..l...
..cheese...
....a..s...
....k......`
  },
  {
    name: 'Words reversed',
    puzzle: `...1...........
..1000001000...
...0....0......
.1......0...1..
.0....100000000
100000..0...0..
.0.....1001000.
.0.1....0.0....
.10000000.0....
.0.0......0....
.0.0.....100...
...0......0....
..........0....`,
    words: ['sun', 'sunglasses', 'suncream', 'swimming', 'bikini', 'beach', 'icecream', 'tan', 'deckchair', 'sand', 'seaside', 'sandals'].reverse(),
    expected: `...s...........
..sunglasses...
...n....u......
.s......n...s..
.w....deckchair
bikini..r...n..
.m.....seaside.
.m.b....a.a....
.icecream.n....
.n.a......d....
.g.c.....tan...
...h......l....
..........s....`
  },
  {
    name: 'Mismatch word count',
    puzzle: '2001\n0..0\n2000\n0..0',
    words: ['casa', 'alan', 'ciao', 'anta'],
    expected: 'Error'
  },
  {
    name: 'Starting words higher than 2',
    puzzle: '0001\n0..0\n3000\n0..0',
    words: ['casa', 'alan', 'ciao', 'anta'],
    expected: 'Error'
  },
  {
    name: 'Words repetition',
    puzzle: '2001\n0..0\n1000\n0..0',
    words: ['casa', 'casa', 'ciao', 'anta'],
    expected: 'Error'
  },
  {
    name: 'Empty puzzle string',
    puzzle: '',
    words: ['casa', 'alan', 'ciao', 'anta'],
    expected: 'Error'
  },
  {
    name: 'Puzzle as number',
    puzzle: 123,
    words: ['casa', 'alan', 'ciao', 'anta'],
    expected: 'Error'
  },
  {
    name: 'Words as number',
    puzzle: '2001\n0..0\n1000\n0..0',
    words: 123,
    expected: 'Error'
  },
  {
    name: 'Multiple solutions',
    puzzle: '2000\n0...\n0...\n0...',
    words: ['abba', 'assa'],
    expected: 'Error'
  },
  {
    name: 'No solution',
    puzzle: '2001\n0..0\n1000\n0..0',
    words: ['aaab', 'aaac', 'aaad', 'aaae'],
    expected: 'Error'
  }
];

console.log('Running Crossword Solver Audit Tests...\n');
let passed = 0;

tests.forEach((test, index) => {
  let output = '';
  const originalLog = console.log;
  console.log = (msg) => { output += msg; };
  
  try {
    crosswordSolver(test.puzzle, test.words);
  } catch (e) {
    output = 'Error';
  }
  
  console.log = originalLog;
  
  const success = output.trim() === test.expected.trim();
  if (success) {
    console.log(`[PASS] Test ${index + 1}: ${test.name}`);
    passed++;
  } else {
    console.log(`[FAIL] Test ${index + 1}: ${test.name}`);
    console.log(`   Expected: ${test.expected.replace(/\n/g, '\\n')}`);
    console.log(`   Actual:   ${output.trim().replace(/\n/g, '\\n')}`);
  }
});

console.log(`\nResults: ${passed}/${tests.length} tests passed.`);
if (passed !== tests.length) {
  process.exit(1);
}
