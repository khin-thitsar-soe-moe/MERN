const mongoose = require ('mongoose')
const PostSchema  = mongoose.Schema({
    title : {
        type : String ,
       
    },

    description : {
        type : String ,
    },

    message : {
        type : String,
         //required : true ,
    }
},{timestamps : true})

const Post = mongoose.model('Post', PostSchema)
module.exports = Post