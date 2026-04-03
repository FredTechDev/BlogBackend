const user = require('../models/users')
const mongoose =  require('mongoose')

const register = async(res,req){
    try {
        const{username,email,password} = req.body

        //check if all fields are entered during signup
        if(!name || !email || !password){
            return res.status(400).json({
                message : "Please fill all the fields"
            })
        }

        //check if user already exists in the database
        
        
    } catch (error) {
        console.log("user registration failled")
    }
}

module.exports =  {register}