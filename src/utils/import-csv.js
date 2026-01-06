import fs from "node:fs/promises";

import {parse} from "../../node_modules/csv-parse/lib/sync.js"

const filePath = new URL("../new-tasks.csv", import.meta.url);

const content = fs.createReadStream(filePath)
    .on('data', (chunk) => {
  console.log('Received chunk of data:', chunk.length, 'bytes');
  // Process the chunk here (e.g., pipe to another stream or process line by line)
});

//const records = parse(content);
// console.log(records)
for await(const record of content){
    console.log(record)
}
console.log("fim")