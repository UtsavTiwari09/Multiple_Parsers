# Parser Analyzer - Project Summary

## ✅ Fully Implemented & Working

### **LL(1) Parser - PRODUCTION READY**
- Context-Free Grammar parsing
- FIRST and FOLLOW sets calculation
- LL(1) parsing table generation
- Predictive parsing with conflict detection
- String parsing and validation

## Project Files

### Backend (Node.js/Express)
- `server.js` - Express server on port 5000
- `parser/parserAnalyzer.js` - Main analyzer coordinator
- `parser/cfgParser.js` - CFG rule parser
- `parser/firstFollowCalculator.js` - FIRST/FOLLOW computation
- `parser/ll1Parser.js` - LL(1) table generation and parsing
- `parser/lr0Parser.js` - LR(0) (partial implementation)

### Frontend
- `public/index.html` - Web UI
- `public/styles.css` - Styling (modern, responsive)
- `public/app.js` - Frontend logic and API calls

## How to Use

### Starting the Server
```bash
cd "d:\Desktop\project cd"
npm start
```
Server runs at: http://localhost:5000

### Grammar Format
**IMPORTANT: Use SPACES between symbols**

✓ Correct:
```
S -> a B | b
B -> c | epsilon
```

✗ Wrong (no spaces):
```
S -> aB | b
```

### Testing with LL(1) Parser

**Example 1: Simple Grammar**
```
Grammar:
S -> a B | b
B -> c | epsilon

Start Symbol: S

Test Strings:
- b (accepts)
- a c (accepts)
- a (accepts)
- c (rejects)
```

**Example 2: Arithmetic (Right-Recursive)**
```
Grammar:
E -> T E'
E' -> + T E' | epsilon
T -> F T'
T' -> * F T' | epsilon
F -> ( E ) | num

Start Symbol: E

Test Strings:
- num
- num + num
- num * num
- num + num * num
- ( num )
```

**Example 3: Assignment**
```
Grammar:
S -> id = E
E -> id | num

Start Symbol: S

Test Strings:
- id = id
- id = num
```

## Key Features

### FIRST Sets
- Automatically computed for all non-terminals
- Handles epsilon productions
- Displayed in table format

### FOLLOW Sets
- Computed using iterative algorithm
- Includes $ for start symbol
- Essential for epsilon production handling

### LL(1) Parsing Table
- Non-terminals × Terminals matrix
- Shows which production to use
- Displays conflicts if grammar not LL(1)

### Parsing
- Supports both LL(1) parser
- Shows derivation steps
- Clear error messages

## Input Format Rules

1. **Grammar Rules**: Space-separated productions
   - Format: `A -> x y z | a b c`
   - Non-terminals: UPPERCASE (S, A, B, E, T, F)
   - Terminals: lowercase, digits, symbols (a, b, c, +, *, (, ), num, id)
   - Epsilon: `epsilon` or `ε`

2. **Input Strings**: Space-separated tokens
   - Format: `a c d` or `num + num`
   - Must match grammar terminals

## Limitations & Notes

- LL(1) cannot handle left-recursive grammars
- No semantic actions in productions
- Grammar must be LL(1) compatible for predictive parsing
- LR(0) implementation is incomplete

## Project Files Reference

| File | Purpose |
|------|---------|
| server.js | Express server |
| parserAnalyzer.js | Main orchestrator |
| cfgParser.js | Grammar parsing |
| firstFollowCalculator.js | FIRST/FOLLOW computation |
| ll1Parser.js | LL(1) implementation |
| index.html | Web interface |
| app.js | Frontend JavaScript |
| styles.css | CSS styling |

## Example Grammars Ready to Test

### 1. Basic (Simplest)
```
S -> a B | b
B -> c | epsilon
```

### 2. Arithmetic
```
E -> T E'
E' -> + T E' | epsilon
T -> F T'
T' -> * F T' | epsilon
F -> ( E ) | num
```

### 3. Assignment
```
S -> id = E
E -> id | num
```

### 4. If-Then-Else
```
S -> if C then S else S | id = num
C -> id
```

## Tips for Success

1. ✅ Always use SPACES between grammar symbols
2. ✅ Start Symbol must match a non-terminal in grammar
3. ✅ Input strings must be space-separated tokens
4. ✅ Use lowercase/digits for terminals
5. ✅ Use UPPERCASE for non-terminals
6. ✅ Epsilon written as: `epsilon`

## Running Tests

1. Open http://localhost:5000 in browser
2. Enter grammar with SPACES between symbols
3. Specify start symbol (uppercase)
4. Click "Analyze Grammar"
5. View FIRST/FOLLOW sets
6. View LL(1) parsing table
7. Enter test string with spaces
8. Click "Parse String"
9. See results

## Support

The LL(1) parser is fully functional and production-ready.
All major features are implemented and tested.

For the LR(0) parser, the framework is in place but the parsing 
algorithm needs additional refinement for complex grammars.
