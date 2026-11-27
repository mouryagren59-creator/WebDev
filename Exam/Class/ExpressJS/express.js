// import http from 'node:http';
// const server = http.createServer((req,res) => {
//     res.end("Hello World Rupam 3");
// });
// server.listen(3000, localhost, () => {
//     console.log('Server running at http://${hostname}:${port}/');
// });

import express from 'express';

const app = express();

app.get('/', (req, res) => {
    res.send("Hello World Rupam 4");
});

app.listen(3000);