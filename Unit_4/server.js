//nodejs http server program
//to run this program, use the command: node server.js
//then open your browser and go to http://localhost:3000/
//this is helps to create a simple http server using nodejs,receive request and send response to the client.

// const http =require('http');//before creating an http server, we need to import the http module using require() function.
// const server = http.createServer((req, res) => {
//     //this function is called whenever a request is received by the server. It takes two arguments: req (the request object) and res (the response object).
//     res.writeHead(200, {'Content-Type': 'text/plain'});
//     //this line sets the HTTP status code to 200 (OK) and the Content-Type header to 'text/plain', indicating that the response will be plain text.
//     res.end('Hello World\n');
// });
// //this line starts the server and listens for incoming requests on port 3000. 
// // When the server is ready, it logs a message to the console indicating that it is running and provides the URL to access it.
// server.listen(3000, () => {
//     console.log('Server running at http://localhost:3000/');
// });

// localhost refers to the computer on which the server is running.

// 3000 is the port number used by our server.

// req represents the incoming request.

// res represents the outgoing response.

// Node.js executes JavaScript on the server side.





const http = require('http');
const server = http.createServer(async (req, res) => {
    console.log("Requested URL:", req.url);
    console.log("Request Method:", req.method);
    if (req.url.startsWith('/api/todos') && req.method === 'GET') {
        try {
            const response = await fetch(
                'https://jsonplaceholder.typicode.com/todos/'
            );
            const todos = await response.json();
            res.writeHead(200, {
                'Content-Type': 'application/json'
            });

            res.end(JSON.stringify(todos, null, 2));
        } catch (error) {
            res.writeHead(500, {
                'Content-Type': 'application/json'
            });
            res.end(JSON.stringify({
                message: 'Something went wrong',
                error: error.message
            }));
        }
    } else {

        res.writeHead(404, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify({
            message: 'API Not Found'
        }));

    }
});
server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});

//http://localhost:3000/api/todos