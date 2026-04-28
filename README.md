# Parser Analyzer - LL(1) and LR(0) Parser

A comprehensive web-based tool for analyzing Context-Free Grammars (CFGs) and generating LL(1) and LR(0) parsers with FIRST/FOLLOW sets and DFA generation.

## Features

### Grammar Analysis
- **FIRST Sets Calculation**: Automatically computes FIRST sets for all non-terminals
- **FOLLOW Sets Calculation**: Calculates FOLLOW sets for all non-terminals
- **Conflict Detection**: Identifies shift/reduce and reduce/reduce conflicts

### LL(1) Parser
- Generates LL(1) parsing table from CFG
- Detects grammar conflicts that prevent LL(1) parsing
- Shows predictive parsing table in matrix form
- Tests input strings using LL(1) parser

### LR(0) Parser
- Generates LR(0) items (kernel items)
- Constructs DFA with all states
- Creates LR(0) parsing action and goto tables
- Tests input strings using LR(0) parser

### String Parsing
- Tests whether a given string can be parsed by the grammar
- Shows derivation steps
- Supports both LL(1) and LR(0) parsers

## Project Structure

```
project cd/
├── server.js                    # Express server
├── package.json                 # Dependencies
├── parser/
│   ├── parserAnalyzer.js       # Main analyzer
│   ├── cfgParser.js            # CFG parsing
│   ├── firstFollowCalculator.js # FIRST/FOLLOW computation
│   ├── ll1Parser.js            # LL(1) implementation
│   └── lr0Parser.js            # LR(0) implementation
└── public/
    ├── index.html              # Web interface
    ├── styles.css              # Styling
    └── app.js                  # Frontend logic
```

## Installation

1. **Clone or extract the project**:
   ```bash
   cd "d:\Desktop\project cd"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

## Usage

### Starting the Server

```bash
npm start
```

The application will start on `http://localhost:3000`

### Parsing a Grammar

1. Open the web browser and navigate to `http://localhost:3000`
2. Enter your CFG in the format:
   ```
   S -> aB | b
   B -> c | epsilon
   ```
3. Specify the start symbol (default: S)
4. Click "Analyze Grammar"

### Understanding the Results

#### FIRST Sets
- Shows all terminal symbols that can appear at the beginning of strings derived from each non-terminal

#### FOLLOW Sets
- Shows all terminal symbols that can follow each non-terminal in any valid derivation

#### LL(1) Table
- A parsing table with non-terminals as rows and terminals as columns
- Each cell contains the production rule to use
- Indicates if the grammar is suitable for LL(1) parsing

#### LR(0) Table
- Shows DFA states with items
- Action table (shift/reduce/accept actions)
- Indicates conflicts if the grammar is not LR(0)

## Grammar Format

### Rules
- Each rule: `NonTerminal -> production1 | production2 | ...`
- Multiple productions separated by `|`
- Terminals in lowercase or digits
- Non-terminals in uppercase
- Epsilon production: `S -> epsilon` or `S -> ε`

### Example Grammar

```
E -> E + T | T
T -> T * F | F
F -> ( E ) | id
```

### Expression Grammar

```
S -> aB | b
B -> c | epsilon
```

## API Endpoints

### POST /api/analyze
Analyzes a grammar and returns FIRST/FOLLOW sets and parsing tables.

**Request**:
```json
{
  "grammar": "S -> aB | b\nB -> c | epsilon",
  "startSymbol": "S"
}
```

**Response**:
```json
{
  "grammar": { /* parsed grammar */ },
  "firstSets": { /* FIRST sets */ },
  "followSets": { /* FOLLOW sets */ },
  "ll1": { /* LL(1) table and conflicts */ },
  "lr0": { /* LR(0) DFA and table */ }
}
```

### POST /api/checkString
Parses a string using the specified parser.

**Request**:
```json
{
  "grammar": "S -> aB | b\nB -> c | epsilon",
  "startSymbol": "S",
  "inputString": "ac",
  "parserType": "ll1"
}
```

**Response**:
```json
{
  "accepted": true,
  "derivations": ["S -> aB", "B -> c"],
  "error": null
}
```

## Algorithms

### FIRST Set Calculation
1. For each terminal: FIRST(a) = {a}
2. For each production A -> ε: add ε to FIRST(A)
3. For each production A -> X₁X₂...Xₙ:
   - Add FIRST(X₁) - {ε} to FIRST(A)
   - If X₁ derives ε, add FIRST(X₂) - {ε}, etc.
   - If all Xᵢ derive ε, add ε to FIRST(A)
4. Repeat until no changes

### FOLLOW Set Calculation
1. Add $ to FOLLOW(start symbol)
2. For each production A -> αBβ:
   - Add FIRST(β) - {ε} to FOLLOW(B)
   - If β derives ε, add FOLLOW(A) to FOLLOW(B)
3. Repeat until no changes

### LR(0) DFA Construction
1. Create augmented grammar: S' -> S
2. Initial state: closure of {S' -> •S}
3. For each state, compute goto for each symbol
4. Add new states and transitions until saturation

## Limitations

- Current implementation handles basic grammars
- Limited error recovery in parsing
- No support for semantic actions
- LR(0) table may have shift/reduce or reduce/reduce conflicts for some grammars

## Future Enhancements

- SLR(1) and LALR(1) parsers
- Semantic action support
- Grammar visualization
- Parse tree display
- Error recovery mechanisms
- Input validation and suggestions

## Dependencies

- **Express**: Web framework
- **Body-parser**: Request parsing
- **CORS**: Cross-origin requests

## Development

To run in development mode with auto-reload:

```bash
npm install --save-dev nodemon
npm run dev
```

## License

This project is for educational purposes.

## Author

Created for compiler construction learning.
