// File required:-package.json


// {
//   "name": "task-6",
//   "version": "1.0.0",
//   "description": "",
//   "main": "index.js",
//   "scripts": {
//     "test": "echo \"Error: no test specified\" && exit 1"
//   },
//   "keywords": [],
//   "author": "",
//   "license": "ISC"
// }


// create file:- mathCommon.js

// function add(a, b) {
//   return a + b;
// }

// function multiply(a, b) {
//   return a * b;
// }

// module.exports = { add, multiply };

// create file:- appCommon.js

// const math = require('./mathCommon.js');

// const sum = math.add(5, 3);
// const product = math.multiply(5, 3);

// console.log(`The sum is: ${sum}`);
// console.log(`The product is: ${product}`);

// Run :- node appCommon.js

// create file:-mathES6.js

// export function subtract(a, b) {
//   return a - b;
// }

// export function divide(a, b) {
//   if (b === 0) {
//     return 'Cannot divide by zero';
//   }
//   return a / b;
// }

// create file:- appES6.js

// import { subtract, divide } from './mathES6.js';

// const difference = subtract(10, 4);
// const quotient = divide(10, 2);

// console.log(`The difference is: ${difference}`);
// console.log(`The quotient is: ${quotient}`);

// Run: node appES6.js

// create file:-fileManager.js

// const { writeFile, readFile, appendFile } = require('fs/promises');

// async function createNewFile(filename, content) {
//   try {
//     await writeFile(filename, content);
//     console.log(`File "${filename}" created successfully.`);
//   } catch (error) {
//     console.error(`Error creating file: ${error.message}`);
//   }
// }

// async function readExistingFile(filename) {
//   try {
//     const content = await readFile(filename, 'utf-8');
//     console.log(`Content of "${filename}":`);
//     console.log(content);
//   } catch (error) {
//     console.error(`Error reading file: ${error.message}`);
//   }
// }

// async function appendToExistingFile(filename, content) {
//   try {
//     await appendFile(filename, content);
//     console.log(`Content appended to "${filename}" successfully.`);
//   } catch (error) {
//     console.error(`Error appending to file: ${error.message}`);
//   }
// }

// module.exports = {
//   createFile: createNewFile,
//   readFile: readExistingFile,
//   appendFile: appendToExistingFile
// };

// create file:-appFile.js

// const { createFile, readFile, appendFile } = require('./fileManager.js');

// async function main() {
//   const filename = 'notes.txt';
//   const initialContent = 'This is the first note.';
//   const appendedContent = '\n - This is an appended note.';

//   await createFile(filename, initialContent);
//   await readFile(filename);
//   await appendFile(filename, appendedContent);
//   await readFile(filename);
// }

// main();

// Run: node appFile.js

// Create file:-source.txt

// This is the source file.
// It contains some text that needs to be copied.

// create file :-copyFile.js

// const fs = require('fs').promises;
// const { constants } = require('fs');

// const sourceFile = 'source.txt';
// const destinationFile = 'destination.txt';

// async function copy() {
//   try {
//     await fs.access(sourceFile, constants.F_OK);
//     const content = await fs.readFile(sourceFile, 'utf-8');
//     await fs.writeFile(destinationFile, content);
//     console.log(`Contents of "${sourceFile}" were copied to "${destinationFile}".`);
//   } catch (error) {
//     if (error.code === 'ENOENT') {
//       console.log('Source file does not exist.');
//     } else {
//       console.error(`An error occurred: ${error.message}`);
//     }
//   }
// }

// copy();

// Run: node copyFile.js

// Create file :-file1.txt

// This is the content from the first file.


// Create file :-file2.txt

// This is the content from the second file.


// Create file :-mergeFiles.js


// const fs = require('fs').promises;

// const file1 = 'file1.txt';
// const file2 = 'file2.txt';
// const mergedFile = 'merged.txt';

// async function merge() {
//   try {
//     const content1 = await fs.readFile(file1, 'utf-8');
//     const content2 = await fs.readFile(file2, 'utf-8');

//     const mergedContent = `${content1}\n${content2}`;

//     await fs.writeFile(mergedFile, mergedContent);
//     console.log(`Files "${file1}" and "${file2}" have been merged into "${mergedFile}".`);
//   } catch (error) {
//     console.error(`An error occurred: ${error.message}`);
//   }
// }

// merge();const fs = require('fs').promises;

// const file1 = 'file1.txt';
// const file2 = 'file2.txt';
// const mergedFile = 'merged.txt';

// async function merge() {
//   try {
//     const content1 = await fs.readFile(file1, 'utf-8');
//     const content2 = await fs.readFile(file2, 'utf-8');

//     const mergedContent = `${content1}\n${content2}`;

//     await fs.writeFile(mergedFile, mergedContent);
//     console.log(`Files "${file1}" and "${file2}" have been merged into "${mergedFile}".`);
//   } catch (error) {
//     console.error(`An error occurred: ${error.message}`);
//   }
// }

// merge();


// Run:-node mergeFiles.js