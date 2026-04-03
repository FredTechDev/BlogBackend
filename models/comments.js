const mongoose = require('mongoose')

const commentSchema = new mongoose.Schema({
    content : {
        type : String,
        required : true
    },
     author : {type : mongoose.Schema.Types.ObjectId, ref : 'users'},

     post : {type : mongoose.Schema.Types.ObjectId, ref: 'posts'}
},{timestamps : true})

module.exports = mongoose.Schema('comments', commentSchema)