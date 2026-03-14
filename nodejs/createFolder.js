const fs = require ('fs')
fs.mkdir('./book/textBook',(err)=>{
    if(err){
        console.log('There is a problem creating file');
        
    }else{
        console.log('File created Successfully');
        
    }
})

