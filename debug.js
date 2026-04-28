// Debug: Check what the grammar parser produces
const CFGParser = require('./parser/cfgParser');

const grammarText = `S -> aB | b
B -> c | epsilon`;

try {
  const grammar = CFGParser.parse(grammarText);
  console.log('Grammar parsed:');
  console.log('Productions:', grammar.productions);
  console.log('Non-terminals:', Array.from(grammar.nonTerminals));
  console.log('Terminals:', Array.from(grammar.terminals));
} catch (e) {
  console.error('Parse error:', e.message);
}
