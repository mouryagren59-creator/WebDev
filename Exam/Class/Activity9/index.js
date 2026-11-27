const express = require('express');
const app = express();
const port = 3000;
const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function fetchData(url) {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('User not found');
            }
            throw new Error(`External API Error: ${response.status} ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        throw error;
    }
}

app.get('/users', async (req, res) => {
    try {
        const users = await fetchData(`${BASE_URL}/users`);
        res.json(users);
    } catch (error) {
        console.error('Error fetching users:', error.message);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.get('/posts', async (req, res) => {
    try {
        const posts = await fetchData(`${BASE_URL}/posts`);
        res.json(posts);
    } catch (error) {
        console.error('Error fetching posts:', error.message);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.get('/comments', async (req, res) => {
    try {
        const comments = await fetchData(`${BASE_URL}/comments`);
        res.json(comments);
    } catch (error) {
        console.error('Error fetching comments:', error.message);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.get('/users/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const user = await fetchData(`${BASE_URL}/users/${id}`);
        res.json(user);
    } catch (error) {
        if (error.message === 'User not found') {
            return res.status(404).json({ error: `User with ID ${id} not found.` });
        }
        console.error(`Error fetching user ${id}:`, error.message);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.get('/users/:id/posts', async (req, res) => {
    const { id } = req.params;
    try {
        const userPosts = await fetchData(`${BASE_URL}/users/${id}/posts`);
        res.json(userPosts);
    } catch (error) {
        if (error.message === 'User not found') {
            return res.status(404).json({ error: `User with ID ${id} not found.` });
        }
        console.error(`Error fetching posts for user ${id}:`, error.message);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});