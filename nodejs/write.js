const { log } = require('console');
const fs = require('fs');
let text = "This is the write file that I put from another"
if(fs.existsSync('./book/wrong.txt')){
    fs.writeFile('./book/write.txt',text,(err)=>{
    if(err){
        console.log(err);
        
    }
})
}else{
    console.log('file not found');
    
}