const fs = require("fs");
const util = require("util");

// Promisify fs.unlink
const unlinkAsync = util.promisify(fs.unlink);

// File to delete
const fileName = "sample.txt";

// Call the promisified function
unlinkAsync(fileName)
    .then(() => {
        console.log("File deleted successfully.");
    })
    .catch((err) => {
        console.log("Error:", err.message);
    });