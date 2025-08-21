const fs = require('fs').promises;
const { constants } = require('fs');

const sourceFile = 'source.txt';
const destinationFile = 'destination.txt';

async function copy() {
  try {
    await fs.access(sourceFile, constants.F_OK);
    const content = await fs.readFile(sourceFile, 'utf-8');
    await fs.writeFile(destinationFile, content);
    console.log(`Contents of "${sourceFile}" were copied to "${destinationFile}".`);
  } catch (error) {
    if (error.code === 'ENOENT') {
      console.log('Source file does not exist.');
    } else {
      console.error(`An error occurred: ${error.message}`);
    }
  }
}

copy();