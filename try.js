const http = require('http');
const server = http.createServer(async (req, res) => {
    console.log("Requested URL : ", req.url);
    console.log("Request Method : ", req.method);

    if (req.url.startsWith('/api/todos') && req.method === 'GET') {
        try {
            const response = await fetch('https://youtube.com');
            const todos = await response.json();
            res.writeHead(200, { 'Content-Type': 'application/json'});
            res.end(JSON.stringify(todos, null, 2));
        }
        catch (error) {
            res.writeHead(500, { 'Content-Type' : 'application/json'});
            res.end(JSON.stringify({ message : 'Something went wrong', error : error.message}));
        }
    }
    else {
        res.writeHead(404, { 'Content-Type' : 'application/json'});
        res.end(JSON.stringify({message : 'API Not Found'}));
    }
});

server.listen(3000, ()=> console.log('Server running at http://localhost:3000'));