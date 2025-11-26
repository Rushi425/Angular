const http = require('http');
const PORT = 3000;

const server = http.createServer((req, res) =>{
    const date = Date.now().toLocaleString('en-In', {timeZone: 'Asia/Kolkata'});
    res.end(date);
})

server.listen(PORT, ()=> {
    console.log('Started at http://localhost:3000');
    
})