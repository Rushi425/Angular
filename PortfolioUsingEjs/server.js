const express = require('express');

const app = express();
const port = 3000;

// Set view engine to EJS
app.set('view engine', 'ejs');

const data = {
    name : 'Rushi',
    bio : 'I am a web developer',
    skills : ['HTML', 'CSS', 'JavaScript', 'Node.js'],
    contact: {
    email: "rushikesh@example.com",
    github: "https://github.com/Rushi425",
    linkedin: "https://linkedin.com/in/your-profile"
    }
};


app.get('/', (req, res)=>{
    res.render('index', {data});
})

app.get('/about', (req, res)=>{
    res.render('about', {data});
})

app.get('/contact', (req, res)=>{
    res.render('contact', {data});
})

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});