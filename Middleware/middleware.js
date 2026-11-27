const express = require('express');
const app = express();

// function checkMiddleware(req, res, next) {
//     console.log("Welcome to middleware");

//     next();
// }

// app.use(checkMiddleware);

// app.get('/', (req, res) => {
//     res.send("Welcome to Home Page");
// });

// PORT = 3000;

// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
// });

const loggerMiddleware = (req, res, next) => {
    console.log("Hello Middleware", `${req.method} ${req.url}`);
    next();
}

app.use(loggerMiddleware);

app.get('/', (req, res) => {
    res.send('Hello World with Middleware');
});

app.get('/about', (req, res) => {
    res.send('About Page');
});

app.get('/contact', (req, res) => {
    res.send('Contact Page');
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});