
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send("Welcome to Jira Integration Demo");
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));
app.get('/', (req, res) => {
  res.send('Welcome to the homepage!');
})
app.get('/', (req, res) => {
  res.send('Welcome to the homepage!'); // <-- This is what appears at your URL
});

// Example of another route (optional)
app.get('/about', (req, res) => {
  res.send('This is the about page.');
});

