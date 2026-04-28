const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const ParserAnalyzer = require('./parser/parserAnalyzer');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Route to serve the main HTML page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API endpoint to analyze CFG
app.post('/api/analyze', (req, res) => {
  try {
    const { grammar, startSymbol } = req.body;
    
    if (!grammar || !startSymbol) {
      return res.status(400).json({ error: 'Grammar and start symbol are required' });
    }

    const analyzer = new ParserAnalyzer(grammar, startSymbol);
    const result = analyzer.analyze();
    
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// API endpoint to check input string
app.post('/api/checkString', (req, res) => {
  try {
    const { grammar, startSymbol, inputString, parserType } = req.body;
    
    if (!grammar || !startSymbol || !inputString || !parserType) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const analyzer = new ParserAnalyzer(grammar, startSymbol);
    const result = analyzer.parseString(inputString, parserType);
    
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
