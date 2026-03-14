const mongoose = require('mongoose')
const BlogSchema = mongoose.Schema({
    title : {
        type : String
    },
    
    description : {
        type : String
    },

    comment:{
        type : String
    },

});


const Blog = mongoose.model('Blog' , BlogSchema)
module.exports = Blog