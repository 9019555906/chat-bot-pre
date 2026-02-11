const fetch = require('node-fetch');

async function test() {
    console.log("Testing with Gemma model...");
    try {
        const response = await fetch('http://localhost:5000/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                prompt: "Can you explain how shipping rates are calculated for international delivery?",
                history: [],
                userProfile: { name: 'Valued Customer' }
            })
        });

        const data = await response.json();
        console.log("FINAL DATA:", JSON.stringify(data, null, 2));
    } catch (e) {
        console.error("Test Error:", e);
    }
}

test();
