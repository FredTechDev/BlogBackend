const mongoose = require('mongoose')

const postSchema = new mongoose.Schema({
    title : {
        type : String,
        required : true
    },

    content : {
        type : String,
        required : true
    },

    author : {
        type : mongoose.Schema.Types.ObjectId, ref : 'users'
    },

    category : {
        type : mongoose.Schema.Types.ObjectId, ref : 'categories'
    },
    tags : {
        type : String,
        enum : [],
        required : true
    }
},{timestamp : true})