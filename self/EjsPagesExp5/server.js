const express = require('express');

const port = 3000;
const app = express(); 

const student = {
  name: "Rushikesh Gherade",
  bio: "3rd Year CS student | AI enthusiast | MERN learner",
  skills: ["C", "C++", "Python", "Java", "React", "Node.js"],
  projects: [
    { title: "Spotify Clone", description: "Music streaming frontend clone." },
    { title: "Amazon Clone", description: "E-commerce frontend project." },
    { title: "Book Recommender", description: "ML project using Python & scikit-learn." }
  ],
  contact: {
    email: "rushikesh@example.com",
    github: "https://github.com/Rushi425",
    linkedin: "https://linkedin.com/in/your-profile"
  }
};

app.set('view engine', 'ejs');

app.get("/", (req, res) => res.render("index", { data:  student }));
app.get("/about", (req, res) => res.render("about", { student }));
app.get("/projects", (req, res) => res.render("project", { student }));
app.get("/contact", (req, res) => res.render("contact", { student }));

app.listen(port, () => {
  console.log(`running at http://localhost:${port}`);
});
