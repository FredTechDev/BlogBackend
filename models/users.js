const mongoose =  require('mongoose')

const userSchema =  new mongoose.Schema({
    username:{
        type : String,
        required : true
    },

    email:{
        type : String,
        required : true,
        unique : true
    },

    password : {
        type : String,
        required : true
    },

    bio : {
        type : String,
        required : true
    },

    avater : {
        type : String,
        required : true
    }
},{ timestamps: true })

module.exports = mongoose.Schema('users', userSchema)