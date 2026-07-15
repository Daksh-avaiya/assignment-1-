const fs = require("fs");
const archiver = require("archiver");
const sourceFolder = "myFolder";

// Output ZIP file
const output = fs.createWriteStream("myFolder.zip");

// Create archive

const archive = archiver("zip", {
    zlib: { level: 9 } 
});

output.on("close", () => {
    console.log("ZIP file created successfully.");
    console.log("Total Size:", archive.pointer(), "bytes");
});

archive.on("error", (err) => {
    throw err;
});

archive.pipe(output);

archive.directory(sourceFolder, false);

archive.finalize();