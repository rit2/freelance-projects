const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

// Store submissions in a JSON file (simple, no database needed)
const DATA_FILE = path.join(__dirname, 'submissions.json');

app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const entry = { name, email, subject, message, date: new Date().toISOString() };

  // Append to file
  const existing = fs.existsSync(DATA_FILE) ? JSON.parse(fs.readFileSync(DATA_FILE)) : [];
  existing.push(entry);
  fs.writeFileSync(DATA_FILE, JSON.stringify(existing, null, 2));

  console.log('New submission:', entry);
  res.json({ success: true });
});

app.listen(3000, () => console.log('Form server running on http://localhost:3000'));
