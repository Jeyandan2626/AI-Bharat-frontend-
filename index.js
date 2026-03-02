const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const aiRoute = require('./routes/aiRoute');

app.get('/health', (req, res) => {
    res.json({ status: 'ok', service: 'Cognitive Programming Intelligence System Backend' });
});

app.use('/api/ai', aiRoute);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
