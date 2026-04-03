const express = require('express')
const morgan = require ('morgan')
const connectdb =  require('./config/database')

const app = express()
app.use(express.json())
app.use(morgan("dev"))

const port = 4000

app.listen(port, async()=>{
    try{
        await connectdb()
        console.log(`Server running on port,${port}`)
    }catch(error){
        console.log("Server failed to run",error)
    }
})