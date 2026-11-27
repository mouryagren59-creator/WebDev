const http = require('http');
const server = http.createServer(async (req, res) => {
    console.log("Requested URL : ", req.url);
    console.log("Request Method : ", req.method);

    if (req.url.startsWith('/api/todos')) {
        if (req.method === 'GET') {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/todos/');
                const todos = await response.json();
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(todos, null, 2));
            } catch (error) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ message: 'Something went wrong', error: error.message }));
            }
        } else if (req.method === 'POST') {
            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Todo created successfully', method: req.method }));
        } else {
            res.writeHead(405, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: `Method ${req.method} not allowed for this resource` }));
        }

    } else if (req.url.startsWith('/api/users')) {
        if (req.method === 'GET') {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify([{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }], null, 2));
        } else {
            res.writeHead(405, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: `Method ${req.method} not allowed for this resource` }));
        }
        
    } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'API Not Found' }));
    }
});
    
server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});