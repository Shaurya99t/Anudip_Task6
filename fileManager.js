const { writeFile, readFile, appendFile } = require('fs/promises');

async function createNewFile(filename, content) {
  try {
    await writeFile(filename, content);
    console.log(`File "${filename}" created successfully.`);
  } catch (error) {
    console.error(`Error creating file: ${error.message}`);
  }
}

async function readExistingFile(filename) {
  try {
    const content = await readFile(filename, 'utf-8');
    console.log(`Content of "${filename}":`);
    console.log(content);
  } catch (error) {
    console.error(`Error reading file: ${error.message}`);
  }
}

async function appendToExistingFile(filename, content) {
  try {
    await appendFile(filename, content);
    console.log(`Content appended to "${filename}" successfully.`);
  } catch (error) {
    console.error(`Error appending to file: ${error.message}`);
  }
}

module.exports = {
  createFile: createNewFile,
  readFile: readExistingFile,
  appendFile: appendToExistingFile
};