const fs = require("fs");

// Create a file
fs.writeFileSync("sample.txt", "Hello, Node.js!");

// Read the file
const data = fs.readFileSync("sample.txt", "utf8");
console.log("File Content:", data);

// Append data
fs.appendFileSync("sample.txt", "\nWelcome to File System Module.");
console.log("Data appended successfully.");

// Rename the file
fs.renameSync("sample.txt", "demo.txt");
console.log("File renamed successfully.");

// Copy the file
fs.copyFileSync("demo.txt", "copy.txt");
console.log("File copied successfully.");

// Get file information
const stats = fs.statSync("demo.txt");
console.log("File Size:", stats.size, "bytes");

// Delete the copied file
fs.unlinkSync("copy.txt");
console.log("Copied file deleted successfully.");