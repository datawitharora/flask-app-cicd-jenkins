const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send('Hello from the frontend server! with Jenkins pipeline addition');
});

app.post('/submit', async (req, res) => {
    try {
        const formData = req.body;

        const flaskResponse = await axios.post('http://localhost:5000/submit', formData);
        res.send(flaskResponse.data);
    } catch (error) {
        res.status(500).send('Error communicating with the Flask server');
    }
});

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Frontend server is running on http://localhost:${PORT}`);
});
