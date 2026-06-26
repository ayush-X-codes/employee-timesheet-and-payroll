import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import csv from "csv-parser"

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const timestamp = new Date().toISOString().split("T")[0];
console.log("today timestamp is: ", timestamp);
const attendFilePath = path.join(__dirname, "..", `data/attendence/${timestamp}.csv`);
console.log("attendence file path is: ",  attendFilePath)

let results = [];

async function attendence() {
    fs.createReadStream(attendFilePath)
        .pipe(csv())
        .on("data", (data) => results.push(data))
        .on("end", () => {
            // console.log(results);
        });
}

console.log("data is: ", results)
attendence()