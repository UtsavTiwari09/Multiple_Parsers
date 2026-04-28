// Example Test Cases for Parser Analyzer
// Copy and paste these into the web interface to test

// ============================================
// EXAMPLE 1: Simple Grammar (LL(1) compatible)
// ============================================
/*
Grammar:
S -> aB | b
B -> c | epsilon

Start Symbol: S

Test Strings:
- ac (should be accepted: S -> aB -> ac)
- b (should be accepted: S -> b)
- a (should be rejected)
- abc (should be rejected)
*/

// ============================================
// EXAMPLE 2: Expression Grammar
// ============================================
/*
Grammar:
E -> E + T | T
T -> T * F | F
F -> ( E ) | id

Start Symbol: E

Test Strings:
- id (should be accepted)
- id + id (should be accepted)
- id * id (should be accepted)
- id + id * id (should be accepted)
- ( id ) (should be accepted)
- id + ( id * id ) (should be accepted)

Note: This grammar is left-recursive, so LL(1) won't work, but LR(0) can handle it.
*/

// ============================================
// EXAMPLE 3: Balanced Parentheses
// ============================================
/*
Grammar:
S -> ( S ) S | epsilon

Start Symbol: S

Test Strings:
- () (should be accepted)
- ()() (should be accepted)
- (()) (should be accepted)
- ()()() (should be accepted)
- (()()) (should be accepted)
- ())(( (should be rejected)
*/

// ============================================
// EXAMPLE 4: Simple Assignment Statement
// ============================================
/*
Grammar:
S -> id = E
E -> E + E | E * E | ( E ) | id | num

Start Symbol: S

Test Strings:
- id = id (should be accepted)
- id = id + id (should be accepted)
- id = id * id + id (should be accepted)
- id = ( id + id ) (should be accepted)
*/

// ============================================
// EXAMPLE 5: Palindrome Grammar
// ============================================
/*
Grammar:
S -> a S a | b S b | a | b | epsilon

Start Symbol: S

Test Strings:
- a (should be accepted)
- b (should be accepted)
- aba (should be accepted)
- bab (should be accepted)
- aabaa (should be accepted)
- abba (should be rejected)

Note: This is context-free but testing string validity is easier to understand.
*/

// ============================================
// EXAMPLE 6: Simple Identifier List (LL(1) compatible)
// ============================================
/*
Grammar:
L -> id L'
L' -> , id L' | epsilon

Start Symbol: L

Test Strings:
- id (should be accepted)
- id , id (should be accepted)
- id , id , id (should be accepted)

Equivalent to: id (, id)*
*/

// ============================================
// EXAMPLE 7: If-Then-Else (LL(1) compatible)
// ============================================
/*
Grammar:
S -> if C then S else S | if C then S | id = num
C -> id

Start Symbol: S

Test Strings:
- id = num (should be accepted)
- if id then id = num (should be accepted)
- if id then id = num else id = num (should be accepted)
*/

// ============================================
// EXAMPLE 8: Simple Arithmetic (LL(1) compatible)
// ============================================
/*
Grammar:
E -> T E'
E' -> + T E' | epsilon
T -> F T'
T' -> * F T' | epsilon
F -> ( E ) | num

Start Symbol: E

Test Strings:
- num (should be accepted)
- num + num (should be accepted)
- num * num (should be accepted)
- num + num * num (should be accepted)
- ( num + num ) (should be accepted)
- ( num ) * num + num (should be accepted)

Note: This uses right-recursion and is LL(1) compatible!
*/

// ============================================
// EXAMPLE 9: While Loop (LL(1) compatible)
// ============================================
/*
Grammar:
S -> while ( C ) { S }
S -> id = num
C -> id < id

Start Symbol: S

Test Strings:
- id = num (should be accepted)
- while ( id < id ) { id = num } (should be accepted)
*/

// ============================================
// EXAMPLE 10: Simple XML-like Tags
// ============================================
/*
Grammar:
D -> < id > D < / id > | epsilon

Start Symbol: D

Test Strings:
- < id > < / id > (should be accepted)
- < id > < id > < / id > < / id > (should be accepted)

Note: Simpler version without checking matching tags
*/

// ============================================
// COPY-PASTE READY EXAMPLES
// ============================================

// Example 1 (Simplest - Start here!)
const example1 = {
  grammar: `S -> aB | b
B -> c | epsilon`,
  startSymbol: "S",
  testStrings: ["ac", "b", "a", "abc"]
};

// Example 2 (Expression Grammar - Left Recursive)
const example2 = {
  grammar: `E -> E + T | T
T -> T * F | F
F -> ( E ) | id`,
  startSymbol: "E",
  testStrings: ["id", "id + id", "id * id", "id + id * id", "( id )"]
};

// Example 3 (Balanced Parentheses)
const example3 = {
  grammar: `S -> ( S ) S | epsilon`,
  startSymbol: "S",
  testStrings: ["()", "()()", "(())", "()()()"]
};

// Example 4 (Arithmetic with Right Recursion - LL(1) compatible!)
const example4 = {
  grammar: `E -> T E'
E' -> + T E' | epsilon
T -> F T'
T' -> * F T' | epsilon
F -> ( E ) | num`,
  startSymbol: "E",
  testStrings: ["num", "num + num", "num * num", "num + num * num", "( num )"]
};

// Example 5 (Simple ID List)
const example5 = {
  grammar: `L -> id L'
L' -> , id L' | epsilon`,
  startSymbol: "L",
  testStrings: ["id", "id , id", "id , id , id"]
};
