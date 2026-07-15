console.log("Current File:", __filename);
console.log("Current Directory:", __dirname);

console.log("Node Version:", process.version);

console.log("Platform:", process.platform);

console.log("Current Working Directory:", process.cwd());

console.log("\nCommand Line Arguments:");

const args = process.argv.slice(2);

if (args.length === 0) {
    console.log("No arguments provided.");
} else {
    args.forEach((arg, index) => {
        console.log(`Argument ${index + 1}: ${arg}`);
    });
}


setTimeout(() => {
    console.log("\nProgram finished after 2 seconds.");
}, 2000);