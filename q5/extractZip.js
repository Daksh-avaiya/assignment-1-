const fs = require("fs");
const unzipper = require("unzipper");

const zipFile = "myFolder.zip";

const outputFolder = "ExtractedFiles";

fs.createReadStream(zipFile)
    .pipe(unzipper.Extract({ path: outputFolder }))
    .on("close", () => {
        console.log("ZIP file extracted successfully!");
    })
    .on("error", (err) => {
        console.log("Error:", err);
    });