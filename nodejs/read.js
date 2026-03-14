let fs = require('fs');
fs.readFile('./book/same.txt',(err,data)=>{
    if(err){
        console.log(err);
        
    }
    console.log(data.toString());
    
})