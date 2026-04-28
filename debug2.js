const CFGParser = require('./parser/cfgParser');

const grammarText = `E -> E + T | T
T -> T * num | num`;

console.log('=== Grammar Parsing Debug ===');
const grammar = CFGParser.parse(grammarText);
console.log('\nTerminals:', Array.from(grammar.terminals).sort());
console.log('Non-terminals:', Array.from(grammar.nonTerminals).sort());
console.log('\nProductions:');
for (const [lhs, prods] of Object.entries(grammar.productions)) {
  console.log(`  ${lhs} -> ${prods.join(' | ')}`);
}

// Test FIRST/FOLLOW
const FirstFollowCalculator = require('./parser/firstFollowCalculator');
const calc = new FirstFollowCalculator(grammar, 'E');
const firstSets = calc.calculateFirst();
const followSets = calc.calculateFollow();

console.log('\nFIRST Sets:');
for (const [sym, set] of Object.entries(firstSets)) {
  console.log(`  FIRST(${sym}) = {${set.join(', ')}}`);
}

console.log('\nFOLLOW Sets:');
for (const [sym, set] of Object.entries(followSets)) {
  console.log(`  FOLLOW(${sym}) = {${set.join(', ')}}`);
}
