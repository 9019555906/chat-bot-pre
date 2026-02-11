const fetch = require('node-fetch');

async function testChat() {
    const payload = {
        prompt: "How can I improve my resume?",
        history: [],
        userProfile: { name: "TestUser" }
    };

    try {
        const response = await fetch('http://localhost:5000/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await response.json();
        console.log('API Response:', JSON.stringify(data, null, 2));
    } catch (error) {
        console.error('Test Failed:', error);
    }
}

testChat();
