const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'sample.txt');

console.log('Reading file using Callback method');
fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
        console.error('\nError reading file with callback:', err.message);
        return;
    }
    console.log('Callback Data:', data);
});

console.log('Reading file using Promise method');
const promise = fs.promises.readFile(filePath, 'utf8');
promise
    .then(data => {
        console.log('\nPromise Data:', data);
    })
    .catch(err => {
        console.error('Error reading file with Promise:', err.message);
    });


async function readAsyncAwait() {
    console.log('Reading file using Async/Await method');
    try {
        const data = await fs.promises.readFile(filePath, 'utf8');
        console.log('\nAsync/Await Data:', data);
    } catch (err) {
        console.error('Error reading file with Async/Await:', err.message);
    }
}

readAsyncAwait();

