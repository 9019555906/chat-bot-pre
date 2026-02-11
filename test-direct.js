const supportAgent = require("./agents/supportAgent");
require('dotenv').config();

async function test() {
    try {
        console.log("Calling supportAgent with 'hii'...");
        const response = await supportAgent("hii", []);
        console.log("FINAL response:", JSON.stringify(response));
    } catch (e) {
        console.error("TEST FAILED:", e);
    }
}

test();
