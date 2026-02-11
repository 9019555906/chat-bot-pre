const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const orchestrator = require('./agents/orchestrator');

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.post('/api/chat', async (req, res) => {
    const { prompt, history, userProfile } = req.body;
    console.log("Incoming request:", { prompt, historyCount: history?.length, userProfile });
    try {
        const response = await orchestrator(prompt, history || [], userProfile || {});
        console.log("Sending response to client:", response);
        res.json({ response });
    } catch (error) {
        console.error('Chat Error:', error);
        res.status(500).json({ error: 'Failed to process chat request' });
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
