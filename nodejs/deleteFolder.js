const { log } = require('console')
const fs = require('fs')

if(fs.existsSync('./book/textBook')){
    fs.rmdir('./book/textBook',(err)=>{
        if(err){
            console.log('There is a problem removing file');
            
        }else{
            console.log('File removed successfully');
            
        }
    })
}else{
    fs.mkdir('./book/textBook',(err)=>{
        if(err){
            console.log('File can not create');
            
        }else{
            console.log('file created successfully');
            
        }
    })
}
