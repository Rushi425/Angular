const express = require('express');
const app = express();

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    const data = {
        name: 'Your Name',
        bio: 'I am a student developer passionate about web development.'
    };
    res.render('index', { data });
});

app.get('/about', (req, res) => {
    res.send('This is the about page of my student portfolio.');
});

app.get('/contact', (req, res) => {
    res.send('This is the contact page of my student portfolio.');
});

app.listen(3000, () => {
    console.log('Server started at http://localhost:3000');
});