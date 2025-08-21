const { createFile, readFile, appendFile } = require('./fileManager.js');

async function main() {
  const filename = 'notes.txt';
  const initialContent = 'This is the first note.';
  const appendedContent = '\n - This is an appended note.';

  await createFile(filename, initialContent);
  await readFile(filename);
  await appendFile(filename, appendedContent);
  await readFile(filename);
}

main();