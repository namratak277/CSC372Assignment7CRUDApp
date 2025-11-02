const express = require('express');
require('dotenv').config();
const cors = require('cors');
const path = require('path');

const jokebookroutes = require('./routes/jokeRoutes.js');
const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the `public` folder (for frontend assets)
app.use(express.static(path.join(__dirname, 'public')));

app.use('/jokebook', jokebookroutes);

app.use('/jokebook/*', (req, res) => res.status(404).json({ error: 'Endpoint not found' }));

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
