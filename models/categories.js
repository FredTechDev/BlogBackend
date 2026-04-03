const mongoose = require ('mongoose')

const categoriesSchema =  new mongoose.Schema({
    name : {
        type: String,
        required : true
    },

    description : {
        type : String,
        required : true
    }
},{timestamps:true})

module.exports = mongoose.Schema('categories', categoriesSchema)