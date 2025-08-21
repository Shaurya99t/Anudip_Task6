const fs = require('fs').promises;

const file1 = 'file1.txt';
const file2 = 'file2.txt';
const mergedFile = 'merged.txt';

async function merge() {
  try {
    const content1 = await fs.readFile(file1, 'utf-8');
    const content2 = await fs.readFile(file2, 'utf-8');

    const mergedContent = `${content1}\n${content2}`;

    await fs.writeFile(mergedFile, mergedContent);
    console.log(`Files "${file1}" and "${file2}" have been merged into "${mergedFile}".`);
  } catch (error) {
    console.error(`An error occurred: ${error.message}`);
  }
}

merge();