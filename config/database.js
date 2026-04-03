const mongoose = require ('mongoose')
const MONGOURI = 'mongodb://localhost:27017/blogdb'


const connectdb = async()=>{
    try{
    await mongoose.connect(MONGOURI)
    console.log("Database connected successfully")
    }catch(error){
        console.log("Failed to connect to database", error)
    }

}

module.exports =  connectdb 