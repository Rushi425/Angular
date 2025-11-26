const figlet = require('figlet');
const { word } = require('random-words')
const word = word();

figlet(word, (err, res) =>{
    if(err){
        console.log('Something wrong');
        console.log(err);        
        return;
    }
    console.log(res);
    
})