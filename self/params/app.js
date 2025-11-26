const express = require('express');
const app = express();

const users = [
    {
        id: 1,
        name: 'Rushi'
    },
    {
        id: 2,
        name: 'John'
    },
    {
        id: 3,
        name: 'Doe'
    }

]


app.get('/', (req, res)=>{
    res.send('<h1>Welcome to User Directory</h1>');
})

app.get('/user/:id',(req, res)=>{
    const id = parseInt(req.params.id);
    const result = users.find(user => user.id === id);
    console.log(result);

    if(!result){
        return res.send('<h1>User Not Found</h1>');
        alert('User Not Found');
    }
    res.send(`<h1>User Found</h1>
        <p>Name: ${result.name}</p>
    `);
})

app.listen(3000, ()=>{
    console.log('Server running on http://localhost:3000');
})