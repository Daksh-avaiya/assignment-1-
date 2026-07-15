const fs = require("fs");
const util = require("util");

const unlinkAsync = util.promisify(fs.unlink);

const fileName = "sample.txt";

unlinkAsync(fileName)
    .then(() => {
        console.log("File deleted successfully.");
    })
    .catch((err) => {
        console.log("Error:", err.message);
    });