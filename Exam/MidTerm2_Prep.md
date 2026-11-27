# Mid-Term 2 Preparation — Server-Side Web Technology

## Source code retrieved from `/home/ybo/Sem3/WebDev`

| File | What it demonstrates |
|---|---|
| `Unit_4/server.js` | Raw Node `http` server, `GET /api/todos`, external `fetch`, JSON responses, 200/500/404 |
| `Class/Nodejs/server.js` | HTTP method handling (`GET`, `POST`, `405`), `/api/todos` and `/api/users`, 404 fallback |
| `Practice/express.js` | Minimal Express app on port 5000 |
| `Class/ExpressJS/express.js` | Express with ES modules (`import express from 'express'`) |
| `Middleware/middleware.js` | Custom logger middleware with `next()`, routes `/`, `/about`, `/contact` |
| `Class/Activity9/index.js` | REST-style Express routes, route params `:id`, external API calls, 404 vs 500 errors |
| `Class/Activity9/script.js` | Buggy draft of the same program (useful for "find the error" questions) |
| `Unit_4/app.js`, `Unit_4/math.js` | CommonJS `require/module.exports` vs ES `import/export`, callback/promise/async-await file reads |
| `Unit_4/MongoDB/app.js` | `MongoClient`, `connect`, `insertMany`, `find`, `close` |
| `package.json` files | `express@5.3.0`, `mongodb@7.9.0`, `type: commonjs` vs `type: module` |

---

## 1. HTTP Methods

### Explain in your own words
A method is the **verb** in an HTTP request. It tells the server what the client wants to do
with a resource (URL). `GET` retrieves, `POST` creates, `PUT` replaces completely, `PATCH`
updates partially, `DELETE` removes. `GET`, `PUT`, `PATCH`, `DELETE` are **idempotent**
(repeating them has the same effect); `POST` is not (repeating may create duplicates).

| Method | Meaning | Idempotent | Typical status |
|---|---|---|---|
| GET | Read a resource | Yes | 200 |
| POST | Create / submit | No | 201 |
| PUT | Replace whole resource | Yes | 200/204 |
| PATCH | Partial update | Yes | 200 |
| DELETE | Remove resource | Yes | 204/200 |

### Code from your repo (`Class/Nodejs/server.js`, simplified but complete)

```js
const http = require('http');

const server = http.createServer(async (req, res) => {
    console.log("Requested URL :", req.url);
    console.log("Request Method :", req.method);

    if (req.url.startsWith('/api/todos')) {
        if (req.method === 'GET') {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify([{ id: 1, title: 'Study for MT2' }]));
        } else if (req.method === 'POST') {
            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Todo created successfully', method: req.method }));
        } else {
            res.writeHead(405, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: `Method ${req.method} not allowed for this resource` }));
        }
    } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'API Not Found' }));
    }
});

server.listen(3000, () => console.log('Server running at http://localhost:3000'));
```

### Model answer: the same API in Express (all five methods)

```js
const express = require('express');
const app = express();
app.use(express.json());                 // parses JSON body into req.body

let todos = [{ id: 1, title: 'Study for MT2', done: false }];

app.route('/api/todos')
   .get((req, res) => res.json(todos))                                  // 200
   .post((req, res) => {                                                // 201
       const todo = { id: Date.now(), title: req.body.title, done: false };
       todos.push(todo);
       res.status(201).json(todo);
   });

app.route('/api/todos/:id')
   .get((req, res) => {
       const todo = todos.find(t => t.id === Number(req.params.id));
       todo ? res.json(todo) : res.status(404).json({ error: 'Not found' });
   })
   .put((req, res) => {                                                 // full replace
       const i = todos.findIndex(t => t.id === Number(req.params.id));
       if (i === -1) return res.status(404).json({ error: 'Not found' });
       todos[i] = { id: Number(req.params.id), title: req.body.title, done: !!req.body.done };
       res.json(todos[i]);
   })
   .patch((req, res) => {                                               // partial update
       const todo = todos.find(t => t.id === Number(req.params.id));
       if (!todo) return res.status(404).json({ error: 'Not found' });
       Object.assign(todo, req.body);
       res.json(todo);
   })
   .delete((req, res) => {                                              // 204 = no body
       todos = todos.filter(t => t.id !== Number(req.params.id));
       res.status(204).end();
   });

app.listen(3000, () => console.log('Running on 3000'));
```

**Test with:** `curl -X POST http://localhost:3000/api/todos -H "Content-Type: application/json" -d '{"title":"Exam"}'`

---

## 2. Server-Side Architecture

### Explain in your own words
The browser (client) sends an HTTP request over the network. The server receives it,
runs application code, may read/write a database, and returns an HTTP response.
In Node the server is a single process with an **event loop**: requests are handled
asynchronously with callbacks/promises, so slow I/O (DB, network) never blocks other
requests. Express adds layers on top of Node's `http` module.

```
Client -> [Node http server] -> [middleware chain] -> [router] -> [controller/handler]
       -> [database / external API] -> [JSON response] -> Client
```

Typical layers: **routes** (URL + method), **middleware** (cross-cutting work: logging,
parsing, auth), **controllers** (business logic), **models/DB** (persistence).

### Code from your repo (`Unit_4/server.js`)

```js
const http = require('http');
const server = http.createServer(async (req, res) => {
    console.log("Requested URL:", req.url);
    console.log("Request Method:", req.method);

    if (req.url.startsWith('/api/todos') && req.method === 'GET') {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/todos/');
            const todos = await response.json();
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(todos, null, 2));
        } catch (error) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Something went wrong', error: error.message }));
        }
    } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'API Not Found' }));
    }
});
server.listen(3000, () => console.log('Server running at http://localhost:3000'));
```

Key points to state in an exam: `req` = incoming request (url, method, headers, body),
`res` = outgoing response (`writeHead`, `end`, `json`, `status`), `listen(port)` starts
the TCP listener, `localhost` is the local machine, port `3000` is the endpoint.

---

## 3. Node.js and Express.js

### Node.js essentials
- JavaScript runtime built on Chrome's V8; lets JS run **outside the browser**.
- Event-driven, non-blocking I/O, single-threaded event loop with a worker pool.
- Modules: built-in (`http`, `fs`, `path`), local files, npm packages.
- Two module systems — **do not mix accidentally**:

```js
// CommonJS (package.json "type": "commonjs" or no type)
const fs = require('node:fs');
module.exports = add;                  // Unit_4/math.js
const add = require('./math');

// ES Modules (package.json "type": "module")
import fs from 'node:fs';
export function add(a, b) { return a + b; }
import { add } from './math.js';       // note the .js extension
```

### Minimal Express app (`Practice/express.js`)

```js
const express = require('express');
const app = express();
const PORT = 5000;

app.get('/', (req, res) => res.send('Hello V'));

app.listen(PORT, () => console.log(`Server is running on ${PORT}`));
```

### Why Express over raw `http`?
Raw `http` requires manual URL parsing, method checks, header writing and JSON
stringifying (see `Unit_4/server.js`). Express gives `app.get/post/...`, automatic
`res.json()`, route parameters, middleware chain, static files and error handling.

---

## 4. Routing

### Explain in your own words
A route = **HTTP method + URL pattern + handler function**. Express matches the
request against routes **in order**; the first matching handler runs. Dynamic segments
(`:id`) are captured in `req.params`; `?key=value` data is in `req.query`; JSON body
data is in `req.body` (needs `express.json()`).

### Code from your repo (`Class/Activity9/index.js`)

```js
const express = require('express');
const app = express();
const port = 3000;
const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function fetchData(url) {
    const response = await fetch(url);
    if (!response.ok) {
        if (response.status === 404) throw new Error('User not found');
        throw new Error(`External API Error: ${response.status} ${response.statusText}`);
    }
    return await response.json();
}

app.get('/users', async (req, res) => {
    try { res.json(await fetchData(`${BASE_URL}/users`)); }
    catch (error) { res.status(500).json({ error: 'Internal Server Error' }); }
});

app.get('/users/:id', async (req, res) => {          // route parameter
    const { id } = req.params;
    try {
        res.json(await fetchData(`${BASE_URL}/users/${id}`));
    } catch (error) {
        if (error.message === 'User not found')
            return res.status(404).json({ error: `User with ID ${id} not found.` });
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.get('/users/:id/posts', async (req, res) => {    // nested resource
    const { id } = req.params;
    try { res.json(await fetchData(`${BASE_URL}/users/${id}/posts`)); }
    catch (error) { res.status(500).json({ error: 'Internal Server Error' }); }
});

app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
```

### Modular routing with `express.Router()` (expected application question)

```js
// routes/users.js
const router = require('express').Router();

router.get('/', (req, res) => res.json([{ id: 1, name: 'Alice' }]));
router.get('/:id', (req, res) => {
    res.json({ id: req.params.id, name: 'Alice', query: req.query });
});
router.post('/', (req, res) => res.status(201).json(req.body));

module.exports = router;

// app.js
const express = require('express');
const app = express();
app.use(express.json());
app.use('/api/users', require('./routes/users'));   // mount prefix
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.listen(3000);
```

**Order warning:** `/users/:id` before `/users/:id/posts` is fine (different length), but
`/:id` before `/me` would swallow `/me`. Put specific routes first.

---

## 5. Middleware

### Explain in your own words
Middleware is a function that runs **between** receiving a request and sending the
response. Signature: `(req, res, next) => {...}`. It can inspect/modify `req` and `res`,
end the response, or call `next()` to pass control to the next function. Mounted with
`app.use()`. Order matters — the stack runs top to bottom. Forgetting `next()` makes
the request hang.

Types: built-in (`express.json`, `express.static`), custom (logger, auth), third-party
(`cors`, `morgan`), error-handling (`(err, req, res, next)` — four arguments).

### Code from your repo (`Middleware/middleware.js`)

```js
const express = require('express');
const app = express();

const loggerMiddleware = (req, res, next) => {
    console.log("Hello Middleware", `${req.method} ${req.url}`);
    next();                       // must call next() or the request never continues
};

app.use(loggerMiddleware);        // applies to every request

app.get('/', (req, res) => res.send('Hello World with Middleware'));
app.get('/about', (req, res) => res.send('About Page'));
app.get('/contact', (req, res) => res.send('Contact Page'));

app.listen(3000, () => console.log('Server is running on port 3000'));
```

### Complete middleware chain (logger + body parser + auth + 404 + error)

```js
const express = require('express');
const app = express();

// 1. built-in middleware
app.use(express.json());

// 2. custom logger
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} ${req.method} ${req.path}`);
    next();
});

// 3. route-specific middleware
function requireAuth(req, res, next) {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token provided' });
    next();
}

app.get('/public', (req, res) => res.send('Anyone can see this'));
app.get('/private', requireAuth, (req, res) => res.send('Secret data'));

// 4. 404 handler (after all routes)
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

// 5. error handler (four parameters!)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

app.listen(3000);
```

---

## 6. Authentication and Authorization

### Explain in your own words
- **Authentication** = *who are you?* Verify credentials (username/password), then issue
  a token. Never store plain passwords — hash them with `bcrypt`.
- **Authorization** = *what are you allowed to do?* Check roles/permissions after identity
  is known (e.g. only `admin` may DELETE).
- **JWT** (JSON Web Token) = `header.payload.signature`, signed with a server secret.
  Flow: login → server signs token → client sends `Authorization: Bearer <token>` →
  middleware verifies → attaches `req.user`. It is **stateless**: the server stores no session.
- Cookies store data in the browser and are sent automatically; tokens are sent explicitly
  in the header and work well for APIs/mobile apps.

### Complete register / login / protected-route example

Install: `npm install express jsonwebtoken bcryptjs`

```js
const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
app.use(express.json());

const SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';
const users = [];   // replace with a database in real projects

// ---- REGISTER ----
app.post('/api/register', async (req, res) => {
    const { username, password, role = 'user' } = req.body;
    if (!username || !password) return res.status(400).json({ error: 'Missing fields' });
    if (users.find(u => u.username === username))
        return res.status(409).json({ error: 'User already exists' });

    const hash = await bcrypt.hash(password, 10);
    users.push({ username, password: hash, role });
    res.status(201).json({ message: 'User registered' });
});

// ---- LOGIN ----
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username);
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign(
        { id: user.username, role: user.role },
        SECRET,
        { expiresIn: '1h' }
    );
    res.json({ token });
});

// ---- AUTHENTICATION MIDDLEWARE ----
function authenticate(req, res, next) {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.split(' ')[1] : null;
    if (!token) return res.status(401).json({ error: 'No token provided' });
    try {
        req.user = jwt.verify(token, SECRET);       // decoded payload
        next();
    } catch (err) {
        res.status(401).json({ error: 'Invalid or expired token' });
    }
}

// ---- AUTHORIZATION MIDDLEWARE ----
function authorize(...roles) {
    return (req, res, next) => {
        if (!roles.includes(req.user.role))
            return res.status(403).json({ error: 'Forbidden: insufficient rights' });
        next();
    };
}

app.get('/api/profile', authenticate, (req, res) => res.json({ user: req.user }));
app.delete('/api/users/:id', authenticate, authorize('admin'), (req, res) =>
    res.status(204).end()
);

app.listen(3000, () => console.log('Auth API on 3000'));
```

**Status rule to remember:** no/invalid token → **401 Unauthorized**; valid token but
wrong role → **403 Forbidden**; bad input → **400**; duplicate registration → **409**.

---

## 7. API

### Explain in your own words
An API is a contract between two programs. A REST API exposes **resources** as URLs and
uses HTTP methods as operations. It is **stateless** (each request carries everything
needed, e.g. a token), returns **JSON**, and uses standard status codes.

Conventions: `/api/students` (collection), `/api/students/:id` (single item),
`/api/students/:id/courses` (related resource). Versioning: `/api/v1/students`.

### Status codes you should quote
`200 OK`, `201 Created`, `204 No Content`, `400 Bad Request`, `401 Unauthorized`,
`403 Forbidden`, `404 Not Found`, `405 Method Not Allowed`, `409 Conflict`, `500 Server Error`.

### Consuming an external API (from `Class/Activity9/index.js`, above)
Use `fetch`, check `response.ok`, convert with `.json()`, distinguish 404 from 500,
and always `try/catch` async handlers.

### Persisting with MongoDB (from `Unit_4/MongoDB/app.js`)

```js
const { MongoClient } = require('mongodb');
const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function connectDB() {
    try {
        await client.connect();
        console.log('MongoDB Connected Successfully!');
        const db = client.db('collegeDB');
        const collection = db.collection('students');

        await collection.insertMany([
            { name: 'Rupam', age: 26, course: 'MTECH', city: 'Chennai' },
            { name: 'Anbuchelvan', age: 25, course: 'MTECH', city: 'Coimbatore' }
        ]);

        const students = await collection.find({}).toArray();
        console.log('All Student Records:', students);
    } catch (error) {
        console.log('Connection Error:', error);
    } finally {
        await client.close();              // always release the connection
        console.log('MongoDB Connection Closed');
    }
}
connectDB();
```

CRUD mapping: `insertOne/insertMany` → POST, `find/findOne` → GET,
`updateOne/updateMany` → PATCH/PUT, `deleteOne/deleteMany` → DELETE.

---

## 8. Real-world scenario questions (with fixes)

**Q1. A POST request returns 200 and the client cannot tell a resource was created.**
Return `res.status(201).json(newItem)` (see the Express CRUD code above).

**Q2. Your logger middleware logs but the route never responds.**
`next()` is missing. Add it, or send a response in the middleware itself.

**Q3. `DELETE /api/todos` on a GET-only route replies 404 instead of 405.**
Check `req.method` after the path matches and send `405` with an `Allow` header, as in
`Class/Nodejs/server.js`.

**Q4. `req.body` is `undefined` in a POST handler.**
You forgot `app.use(express.json())` before the routes, or the client omitted
`Content-Type: application/json`.

**Q5. `/api/users/:id` returns `undefined` id / route not reached.**
Use `req.params.id` (path), `req.query.id` (query string), `req.body.id` (body) correctly.

**Q6. An expired token still grants access / a non-admin deletes a user.**
Use `jwt.verify` (it throws on expiry → 401) and an `authorize('admin')` middleware → 403.

**Q7. The external API is down and your Express route crashes.**
Wrap `await fetch(...)` in `try/catch` and respond `502/500` JSON, like `fetchData` in Activity9.

**Q8. `app.get('/me')` is never reached.**
An earlier `app.get('/:id')` matched it. Put specific routes before parameterised ones.

---

## 9. Application-oriented mini project (write it yourself in the exam)

A JWT-protected Todo API with in-memory storage:

```js
// server.js
const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();
app.use(express.json());
const SECRET = 'exam-secret';

const todos = new Map();     // id -> { id, title, owner, done }

function auth(req, res, next) {
    const token = (req.headers.authorization || '').replace('Bearer ', '');
    try { req.user = jwt.verify(token, SECRET); next(); }
    catch { res.status(401).json({ error: 'Unauthorized' }); }
}

app.post('/login', (req, res) => {                 // demo: any username works
    res.json({ token: jwt.sign({ username: req.body.username }, SECRET, { expiresIn: '2h' }) });
});

app.route('/todos')
   .get(auth, (req, res) =>
       res.json([...todos.values()].filter(t => t.owner === req.user.username)))
   .post(auth, (req, res) => {
       if (!req.body.title) return res.status(400).json({ error: 'Title required' });
       const id = String(Date.now());
       const todo = { id, title: req.body.title, owner: req.user.username, done: false };
       todos.set(id, todo);
       res.status(201).json(todo);
   });

app.route('/todos/:id')
   .patch(auth, (req, res) => {
       const todo = todos.get(req.params.id);
       if (!todo) return res.status(404).json({ error: 'Not found' });
       if (todo.owner !== req.user.username) return res.status(403).json({ error: 'Forbidden' });
       Object.assign(todo, req.body);
       res.json(todo);
   })
   .delete(auth, (req, res) => {
       if (!todos.has(req.params.id)) return res.status(404).json({ error: 'Not found' });
       todos.delete(req.params.id);
       res.status(204).end();
   });

app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.listen(3000, () => console.log('Todo API on http://localhost:3000'));
```

---

## 10. Mistakes spotted in your own files (great "debug this code" practice)

1. `Class/Activity9/script.js`: template literals written with single quotes
   (`'${BASE_URL}/users'`) produce the literal text, not the URL — use backticks.
2. Same file uses `res.join(...)` — that is not an Express method; use `res.json(...)`.
3. Mixed naming `fetchdata` vs `fetchData` → `ReferenceError`.
4. `Unit_4/math.js` uses `module.exports = add` while `Unit_4/app.js` uses
   `import { add } from './math.js'` — keep one module system or export with
   `export function add(...)`.
5. `Unit_4/server.js` handles only GET; an unsupported method falls to 404 instead of
   the 405 used in `Class/Nodejs/server.js`.
6. Always place the 404 handler and the 4-argument error handler **after** all routes.
