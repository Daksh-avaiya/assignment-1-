
const readline = require("readline");
const chatbot = require("./chatbot");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("=================================");
console.log(" College Information Chatbot");
console.log(" Type 'bye' to exit.");
console.log("=================================");

function chat() {
    rl.question("You: ", (input) => {

        const response = chatbot.getResponse(input);
        console.log("Bot:", response);

        if (input.toLowerCase() === "bye") {
            rl.close();
        } else {
            chat();
        }
    });
}

chat();